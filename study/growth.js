// Supplemental calendar. Keep original DAYS, PLAN_ID and reward history stable.
const SPECIAL_START='2027-04-19';
const SPECIAL_WEEKS=[
  {
    "title": "C++ 与 KV 容量工具",
    "why": "把已经会用 Python 算的 KV 公式写成独立的 C++17 命令行程序。编译器先检查类型，链接器再把实现组合为可执行文件。容量乘法要在乘之前转换为足够宽的整数，最后才换算 MiB。单独核算理论值和引擎预留池。",
    "steps": [
      "先写最小程序。用 g++ --version 和 cmake --version 记录工具版本，编译并执行 lab/operators/check.cpp，解释编译和运行的区别。",
      "认识 vector、size_t 和 const 引用。手画一个含两个 token、每行三列的平坦数组，写出索引 row × width + col。用 at 观察越界异常。",
      "把 D25 的公式改写成 kv_bytes 函数。参数包含层数、KV 头、头维、每元素字节和位置总数。先用固定小数值核对每一项。",
      "增加命令行参数解析。拒绝负数、非数字和过大输入。每次相乘前用最大值除以乘数检查溢出，用退出码区分错误与正常结果。",
      "用 CMake 定义一个可执行目标和一个测试。关闭示例，自己说清头文件、实现、编译参数和测试入口。留 30 分钟跟进岗位。",
      "写 Python 对照，逐个核对 0、1、1024、4096 个位置和两条不等长序列。以 36 层、8 KV 头、头维 128、每元素 2 字节验证单位置 144 KiB。",
      "从新构建目录重新编译，故意给出非法输入。写出 C++ 与 Python 结果不一致时首先检查的单位和类型。"
    ],
    "output": "lab/kv_cli.cpp · CMakeLists.txt · KV 边界测试",
    "pass": "从空目录构建，能解释引用、所有权和整数溢出，4096 个位置应为 576 MiB。独立处理一个未见过的错误输入。",
    "ref": "M2-3",
    "machine": "CPU"
  },
  {
    "title": "C++ 数值基线与调试",
    "why": "RMSNorm 按行缩放隐藏向量。每个元素除以这一行平方均值加 ε 后的平方根，再乘各自权重。它保留均值偏移，与先减均值的 LayerNorm 有区别。先做可信的 CPU 对照，后续 GPU 优化才有判据。",
    "steps": [
      "手算 [3,4] 的平方均值 12.5。设权重为 [1,2]，先忽略很小的 ε，再写出输出表达式。解释全零行需要 ε 的原因。",
      "读 lab/operators/rmsnorm.hpp。定位输入向量、权重和输出。说明为什么行宽取权重长度，为什么引用避免复制。",
      "在独立文件闭卷重写参考实现。分开累加和写回两次循环，先用 double 累加，再比较 float 的偏差。",
      "构造全零、负数、单列、513 列和形状错误。观察非有限结果，规定出错时返回什么。不要只比较第一个元素。",
      "用 -g -O0 编译测试版，调试器停在内层循环。查看 base、j、sum，记录一次越界定位过程。留 30 分钟跟进岗位。",
      "比较 -O0 和 -O2 构建，预热后重复计时。排除打印和数据生成，确保结果真正被使用。结论限定为 CPU。",
      "将独立实现与示例逐行对照，整理误差、失败输入与复现命令。解释为什么换求和顺序会改变浮点末位。"
    ],
    "output": "lab/operators/ · experiments/rms-cpu.md",
    "pass": "能闭卷实现，给出正确性测试、误差定义和一次调试记录。仅运行附带测试不能代表已经能独立开发。",
    "ref": "M2-1",
    "machine": "CPU"
  },
  {
    "title": "CUDA 线程映射与结果验证",
    "why": "GPU 内核由一批线程执行。线程块内的线程可协作，块之间通常独立。第一版用一个线程处理一整行，映射直观但并行度不足。先让 GPU 输出与 CPU 一致，再考虑速度。",
    "steps": [
      "用 5 行和每块 4 个线程手画两块的索引。计算 blockIdx.x × blockDim.x + threadIdx.x，标出哪些线程必须跳过。",
      "读 rmsnorm.cu 的 serial_row。画出行号、起始地址、列号和输入下标。解释为什么越界条件使用大于等于。",
      "画主机到设备复制、启动内核、同步、回传、释放的顺序。写清每个指针指向哪里，字节数怎样得到。",
      "手写一份最小向量加法内核，加入不能整除线程块的长度。预期每个输出位置只被写一次。",
      "核对 CUDA 工具链、驱动和设备要求。列出编译错误、内核启动错误、数值错误各自的第一条检查命令。留 30 分钟跟进岗位。",
      "家用机先查 nvidia-smi、nvcc --version。在 WSL 工具链可用时编译两个示例，先核对 CPU 对照与单线程版。若缺工具链，保留错误并转 CPU 索引模拟。",
      "选一个新宽度，解释保护条件和非有限值检查。保存真实设备名、编译器、形状和最大误差。未运行则注明缺口。"
    ],
    "output": "lab/operators/vector_add.cu · experiments/rms-gpu.md",
    "pass": "能从空文件写线程索引、内存复制和错误检查。必须有实际 GPU 结果才能写成 CUDA 实操。",
    "ref": "M4-5",
    "machine": "3060"
  },
  {
    "title": "算子优化与性能分析",
    "why": "让同一行分给一个线程块。相邻线程读相邻元素，各自求部分平方和，用共享内存做树形归约，再一起缩放。减少串行工作需要付出同步和共享存储成本，短行可能更慢。",
    "steps": [
      "跟着 shared_row 走一遍。用 4 个线程处理 9 个元素，列每个线程读到的列号和局部和。",
      "画归约从 4 个值变成 2 个再到 1 个的过程。说明为什么没有分到数据的线程也必须参加块级同步。",
      "读计时代码，解释预热、事件记录、等待结束和每次平均耗时。区分内核时间与端到端时间。",
      "写结果表，按宽度、实现和轮次分组。速度比使用同一形状下基线耗时除以候选耗时。误差不合格的点不得参与对比。",
      "给 3、513、2048 三种宽度各写性能预期和推翻条件。准备 Nsight Systems 或 Nsight Compute，若无权限则只报告事件计时。留 30 分钟跟进。",
      "在家用机运行两个实现。保存三轮结果，再额外尝试 64 或 256 线程。共享归约示例只接受二次幂线程数，改后先验正确性。",
      "交一张表和一份定位报告。若能采样，指出一次瓶颈相关证据。没有分析器结果时，将访存或同步原因明确列为假设。"
    ],
    "output": "experiments/operator-profile.md · 原始 CSV",
    "pass": "能讲清哪一处改动为何可能更快、哪组反而变慢及下一步怎么证伪。这个练习的基线很简单，不能直接宣称超过框架内核。",
    "ref": "M4-5",
    "machine": "3060"
  },
  {
    "title": "Llama、Qwen 与 DeepSeek 模型适配",
    "why": "同一个接口不保证模型行为相同。架构、分词器、聊天模板、特殊 token 和停止条件都会影响输入和输出。按具体模型修订比较，避免把单个版本的特征推给整个系列。",
    "steps": [
      "选三个有可查配置的模型，例如 Llama 3.2 1B Instruct、Qwen3 4B 和 DeepSeek V3。记录修订、许可与能否访问。大模型只读配置，不下载权重。",
      "逐项比较层数、查询头、KV 头和头维。缺字段时查对应实现，标记无法直接套用通用公式的结构。",
      "区分稠密模型和专家混合。画出路由选择与专家执行，解释激活参数规模和全部权重存储的区别。",
      "对照标准注意力和 MLA。说明压缩潜在表示会改变缓存布局。只对确认结构的模型做 KV 估算。",
      "用同一段系统消息与两轮问答检查聊天模板、终止 token 和模型 ID。保留不支持字段的处理方式。留 30 分钟跟进岗位。",
      "在家用机选一份已可用的小模型验证单轮、多轮和停止条件。第二个小模型仅在许可、存储和显存足够时实跑。",
      "提交三列兼容性表，把读过配置、成功加载和真实生成分开。给出一个模板错误导致的失败与修正办法。"
    ],
    "output": "experiments/model-contract.md · 三模型对照",
    "pass": "能依据配置判断架构与风险。至少一份真实请求和一份跨系列输入差异说明。未实跑的模型只写配置分析。",
    "ref": "M2-7",
    "machine": "3060"
  },
  {
    "title": "第二引擎与跨硬件迁移",
    "why": "先把 vLLM 的请求和验证标准固定，再选择 SGLang 或 TensorRT-LLM 中的一种作为对照。保留量化格式、设备能力和模板的检查流程，可以把相同方法用于其他厂商的后端。",
    "steps": [
      "整理 vLLM 基线的模型版本、模板、请求、停止条件、错误码和显存。复用 D35 与 D37 的流式样例。",
      "查候选引擎对现有模型、量化格式、GPU 和驱动的支持。优先选择实际能复测的组合，只深入一款第二引擎。",
      "把后端地址、模型 ID 和可选请求字段移出业务逻辑。统一记录首内容、结束、错误和统计，保留原始响应样例。",
      "给空 choices、中文分片、无 usage 和中途断开各写一个测试。明确字段缺失时哪些指标不能计算。",
      "读当前引擎的一处算子选择或设备分发路径。固定提交并写出不支持时的回退位置。留 30 分钟跟进岗位。",
      "使用独立环境在家用机或已备好的云环境串行运行两端。若后端无法加载，记录最小失败和版本矩阵，继续做 mock 契约测试。",
      "给出迁移检查表，逐项覆盖驱动、运行库、算子、接口、数值和性能。说明同名参数是否有不同语义。"
    ],
    "output": "experiments/engine-port.md · 客户端兼容测试",
    "pass": "能独立完成一次后端接入与故障隔离。只有两端均完成真实生成才能报告跨引擎实测，特定厂商经验需额外上机。",
    "ref": "M3-6",
    "machine": "3060 或云卡"
  },
  {
    "title": "INT4、INT8 与 FP8 的验证边界",
    "why": "先区分权重精度、激活精度和 KV 精度。W4A16 是 4 位权重与 16 位激活，FP8 描述一种浮点表示。仅凭文件大小不能判断实际执行了哪种内核。",
    "steps": [
      "用一小组浮点数做对称整数模拟。选择尺度，完成除尺度、舍入、截断和还原。给全零向量单独处理。",
      "对比 INT4 和 INT8 的可表示范围及误差。加入一个离群值，再比较整张量一个尺度与按组使用尺度。",
      "区分 INT8 的整数缩放和 FP8 的指数与尾数。列出目标引擎的权重、激活、KV 支持和内核条件，记录文档版本。",
      "复用 E2 输入。先规定格式、准确性和性能目标。决定哪些比较只换位宽，哪些必须标为整套方案差异。",
      "查当前引擎版本及实际硬件支持。3060 不作为 FP8 W8A8 验收设备，兼容云卡也要核实模型和后端。留 30 分钟跟进。",
      "家用机验证可加载的量化模型。若有已授权且兼容的云卡，可另测 INT8 或 FP8，保留真实执行路径与准确性。没有设备就保留待测列。",
      "写一份选型结论。把误差模拟、模型质量和端到端性能分开，交代缺失点与回退精度。"
    ],
    "output": "experiments/precision.md · 质量样例和显存记录",
    "pass": "可以解释一次数值误差和一次部署取舍。没有证据时，不把 Q8 文件、FP8 权重加载或 CPU 模拟写成 FP8 加速。",
    "ref": "M3-5",
    "machine": "3060 或云卡"
  },
  {
    "title": "长文本、多轮对话与缓存增长",
    "why": "长输入主要增加预填充和缓存压力，多轮会把历史再次带入请求。先用固定历史复现，再让模型真的连续回答。两者分别验证可重复的服务表现与真实会话行为。",
    "steps": [
      "运行 python3 bench/dialog_cases.py --check，读一条输出。id 对应样本，expected 只在本地判分，服务只接收 messages 等请求参数。",
      "按目标模型实际聊天模板分词。计算输入加预留输出是否超过上限，超长单列。行数只是生成规则，不能当成 token 数。",
      "固定输入内容，改变历史轮数。验证模型是否只返回六位工单号，记录精确匹配、截断和空输出。",
      "另写真实四轮客户端，把上一次实际回答追加到历史。记录每一轮的实际长度、首内容和终止原因，不能复用虚构回答冒充连续会话。",
      "准备短、中、接近上限三档。对超过窗口的输入设计缩短、摘要或拒绝策略。标出可能损失的关键信息。留 30 分钟跟进。",
      "3060 从一条短输入开始，逐步增加到实测可行的窗口。扩大上下文或测试更长输入时换合适云卡，单独报告设备和设置。",
      "对照固定历史与真实四轮结果。找一个明显的失败边界，重放原请求验证恢复。能跑 2K 不能推算 32K 的速度。"
    ],
    "output": "experiments/dialog.md · 逐轮 JSONL 与错误样例",
    "pass": "能解释模板开销、轮次增长、正确率、首字和失败原因。至少保存一段真实连续会话或明确写为未验证。",
    "ref": "M2-5",
    "machine": "3060 或云卡"
  },
  {
    "title": "混合负载、稳定性与恢复",
    "why": "同一批请求里有短问答和长文。只看平均吞吐可能掩盖短请求饥饿。测试需要按类型分别统计，明确到达方式、超时和观察窗口。",
    "steps": [
      "定义短问答与长文的服务目标，写明首字上限、最长等待和错误率。目标是实验假设，不能当作生产承诺。",
      "用 mock 验证固定并发和固定到达速率。先限制运行总时长、请求总量和最大在途，避免排队无限增长。",
      "混合两类请求并设置稳定种子。分别保存提交、拿到许可、首内容、结束和取消时间。对齐 D71 指标。",
      "在自己的模拟环境中复现读取超时、主动断开和队列满。核对资源归还和下一条健康请求。",
      "设计恢复条件和停止线，检查失败行会进入分母。压力只发往自己的本地或授权测试实例。留 30 分钟跟进。",
      "在家用机先做小规模阶梯压力。稳定后做一次有明确上限的持续运行，例如 15 分钟。记录样本量和温度，异常就停。",
      "按短和长两类分别汇总，给出一个准入上限、一个必须拒绝的条件和一次故障恢复耗时。小样本高分位只作观察。"
    ],
    "output": "experiments/stability.md · 延迟、错误与恢复图",
    "pass": "能复现过载，解释瓶颈依据，证明取消后服务还能接单。单机短时试验不能外推生产并发规模或长期可用性。",
    "ref": "M4-4",
    "machine": "3060"
  },
  {
    "title": "云 GPU 双卡推理与通信",
    "why": "张量并行把同一层切给不同设备，计算过程需要通信。与两份独立副本解决的问题不同。比较同一台双卡实例上的单卡和 TP2，避免把不同硬件的性能差异写成并行收益。",
    "steps": [
      "查看 experiments/advanced.md 的上机前检查项。选择单卡也放得下、结构满足 TP2 的同一模型，记录版本和预算上限。",
      "在 CPU 纸面演算一轮切分与归约。区分 all-reduce 与 all-gather。预测小模型低并发时通信可能抵消收益。",
      "准备两组启动参数，除可见设备与 TP 数外保持一致。锁定输入、精度、输出、预热和采样轮数。",
      "在无卡机器演练客户端和报告生成。列出模型拉取、初始化超时和磁盘不足的停止条件。准备本机保存结果的路径。",
      "按实际提供商价格确认实例、存储与传输预算。没拿到双卡或未决定支付时，只做配置审查和本地预演。留 30 分钟跟进。",
      "有预算且已有授权实例时再做同机 TP1 与 TP2。单卡跑完停服务释放显存，再上双卡。确认两卡都参与，保留通信拓扑、日志和实际输出。",
      "收回数据后立即核对实例及独立计费资源状态。报告延迟、吞吐、卡时与限制。无法做公平单卡基线时，只报告双卡容量验证。"
    ],
    "output": "experiments/tp.md · 启动日志、拓扑和逐请求原始行",
    "pass": "只有真实多卡运行并能解释通信与资源变化才能写双卡实验。无卡时提交运行单并标待上机，不计为实测。",
    "ref": "M6-3",
    "machine": "按需双卡云环境"
  },
  {
    "title": "推理工具链与源码改进",
    "why": "框架实战有多个层次。接入接口、读懂调度代码和修改算子是不同能力。选一处可验证的小问题，从复现、修正到回归完整走一遍。",
    "steps": [
      "回看 D92 的固定版本和依赖。选择一个真实观察到的问题，例如客户端漏记中断或计时排除排队。没有复现之前不动引擎。",
      "写最小失败样例和明确期望。保存修复前的行为，隔离网络、引擎和客户端中真正出现偏差的一层。",
      "沿请求路径定位一个函数，记录输入输出和调用者。对比一条版本变更或技术报告，写下适用条件。",
      "做一处最小改动。可以在自己的客户端增加统计修正或格式兼容。没有必要为了展示而修改框架核心。",
      "跑正常、空输出、取消和异常回归。说明修正统计口径后历史结果能否直接比较。留 30 分钟跟进岗位。",
      "用已知输入做小规模对照。检查正确性、有无新增开销与版本限制，整理本地补丁和复现步骤。",
      "完成一份变更说明，包含问题、根因、修改、测试、风险和回退。上游提交或对外发布另行决定。"
    ],
    "output": "experiments/change.md · 可复现补丁与回归测试",
    "pass": "能现场重现失败并解释改动为何有效。明确写成客户端、工具链或引擎层的实际贡献，注明尚未解决的部分。",
    "ref": "M3-1",
    "machine": "CPU 为主"
  },
  {
    "title": "客户方案、技术答辩与岗位决策",
    "why": "把算法、硬件和业务团队的要求翻译成可验证的约束。方案必须同时交代质量、延迟、并发、成本和超出能力时如何处理。",
    "steps": [
      "写一个模拟需求单，给出场景、输入分布、并发、质量、体验目标、数据限制和预算，逐项标注假设或已确认。",
      "给出两套候选方案，用原始数据说明取舍。至少列出一个不能同时满足的目标和一个待验证风险。",
      "准备面向算法同学的精度与错例说明、面向硬件同学的显存与算子记录、面向客户的容量与回退说明。",
      "只按文档从新环境重走服务与最小请求。写出一处隐藏依赖，修正后再次验证。",
      "挑三份真实职位描述，将每一条要求标记为独立完成、协助完成、仅推演或未接触。核实学历、年限与投递条件。",
      "做一次 10 分钟演示和 15 分钟追问。现场解释一条异常请求、一次性能取舍和一个无法证明的结论。",
      "依据证据分别更新部署版和推理优化版简历。设下一轮回访和补测日期，个人信息留在仓库外。"
    ],
    "output": "experiments/solution.md · 私有简历和模拟问答",
    "pass": "同伴按文档能复现一条核心结论，自己能说明验收、风险、恢复和未验证范围。专项完成不替代正式工作经历。",
    "ref": "M7-3",
    "machine": "CPU"
  }
];
const CORE_BRIDGES={
  D25:'把 KV 公式中每个变量写上单位，保留三个测试值，供 W17 的 C++ 实现核对。',
  D38:'在申请并发许可前和获得许可后各记一次时间，区分客户端排队和服务耗时。',
  D50:'选三份不同公司的职位，把每条要求对应到现有项目证据，学历和相关年限单独核对。',
  D57:'用 python3 bench/dialog_cases.py --check 核对输入结构，比较固定历史重放与真实多轮的差别。',
  D67:'用同一请求 ID 串起取消、上游结束和许可释放，保留下一条请求成功的证据。',
  D85:'把瓶颈假设分成排队、计算、内存和客户端四类，为最可能的一类写一条能推翻它的证据。',
  D97:'手画同一模型的两份副本与 TP2 的区别。没有多卡实测时明确标记为推演。',
  D112:'按岗位验收检查部署复现、推理接入和性能对照。先补缺失的主线证据，再进入 12 周专项。'
};

const SPECIAL_COMMANDS=[
  'g++ --version\ncmake --version\ng++ -std=c++17 -O2 -Wall -Wextra lab/operators/check.cpp -o /tmp/rms_check\n/tmp/rms_check',
  'g++ -std=c++17 -g -O0 lab/operators/check.cpp -o /tmp/rms_debug\n/tmp/rms_debug',
  'nvidia-smi\nnvcc --version\nnvcc -O2 -std=c++17 lab/operators/rmsnorm.cu -o /tmp/rms_gpu\n/tmp/rms_gpu',
  'nvcc -O2 -lineinfo -std=c++17 lab/operators/rmsnorm.cu -o /tmp/rms_gpu\n/tmp/rms_gpu',
  '模型修订 | 层数 | KV 结构 | 模板 | 停止条件 | 仅配置 / 已生成',
  '模型 ID → 最小请求 → 首段 → 结束标记 → 取消回收 → 数值检查',
  'python3 lab/operators/quant_error.py\n# 对照位宽、分组大小、尺度数、最大绝对误差和均方根误差',
  'python3 bench/dialog_cases.py --check\npython3 bench/dialog_cases.py | head -n 1',
  'run_id | 场景 | 提交 | 获准 | 首内容 | 末内容 | 结束 | 状态',
  'nvidia-smi -L\nnvidia-smi topo -m\nvllm serve --help',
  'git rev-parse HEAD\ngit status -sb\ngit diff --check',
  '需求 → 约束 → 候选与实测 → 验收条件 → 风险 → 回退 → 待验证'
];
const SPECIAL_LEVELS=['未验收','已预演，待实测','已独立完成','卡住，待补测'];
let selectedSpecial=null;
function specialIndex(){
  if(selectedSpecial!==null)return selectedSpecial;
  const today=dayKey();
  const idx=SPECIAL_WEEKS.findIndex((_,i)=>today<=shiftKey(SPECIAL_START,7*i+6));
  return idx<0?SPECIAL_WEEKS.length-1:idx;
}
function specialRange(i){
  return fmtMD(shiftKey(SPECIAL_START,i*7))+' – '+fmtMD(shiftKey(SPECIAL_START,i*7+6));
}
function specialCount(i){
  return SPECIAL_WEEKS[i].steps.filter((_,j)=>state.special['day'+(7*i+j)]).length;
}
function specialLink(){
  return btn('specialOpen','岗位进阶 · 12 周 '+icon('arrow'),'','readingLink');
}
function renderSpecial(){
  const idx=specialIndex(), w=SPECIAL_WEEKS[idx], n=idx+17;
  const level=state.special['level'+idx]||0;
  const topic=ARTICLES[w.ref];
  const count=SPECIAL_WEEKS.reduce((a,_,i)=>a+specialCount(i),0);
  const accepted=SPECIAL_WEEKS.filter((_,i)=>state.special['level'+i]===2).length;
  const reader=$('#view-special');
  const old=reader.querySelector('#specialNote');
  const focus=old&&document.activeElement===old;
  const pos=focus?[old.selectionStart,old.selectionEnd]:null;
  reader.innerHTML=`<div class="intro">
    <div class="eyebrow">第二阶段　·　2027 年 4 月 19 日至 7 月 11 日</div>
    <h1>推理工程与性能优化</h1>
    <p>原 112 天主线和面试缓冲保留。这里用 12 周补 C++、GPU 算子与分布式实测，求职同步进行。</p>
    <div class="specialTools"><span>练习 ${count} / 84　·　独立验收 ${accepted} / 12</span>
    ${btn('shelf','对照三类岗位要求 '+icon('right'),'jobs','readingLink')}</div>
    <details class="readingNotes"><summary>怎么安排时间和设备？</summary>
      <p>工作日每天 90 分钟。周六 3 小时、周日 2.5 小时，每周 13 小时，另留 2 小时机动。4 月 15–18 日休整或复盘。卡住 30 分钟就记下证据，先做能验证的部分。</p>
      <p>工作机练 CPU 和脚本，家用 3060 跑单卡。云 GPU 只按需使用，先定预算、截止时间和回收方式。没设备就做预演，保留待实测项。所有路径相对 WSL 实验仓库 ~/ai-infra-lab。</p>
      <p>勾选表示做过当日练习。周验收请按能否脱稿重做和证据选择，不累计基础课程经验值。示例代码在实验仓库，先尝试再对照。</p>
    </details>
  </div>
  <div class="specialLayout">
    <aside><label for="specialWeek">选择周次</label>
      <select id="specialWeek">${SPECIAL_WEEKS.map((x,i)=>'<option value="'+i+'" '+(idx===i?'selected':'')+'>W'+(i+17)+' · '+esc(x.title)+'</option>').join('')}</select>
      <div class="specialList">${SPECIAL_WEEKS.map((x,i)=>btn('specialOpen','<span>W'+(17+i)+'</span><b>'+esc(x.title)+'</b><small>'+specialCount(i)+'/7</small>',i,'specialPick',idx===i?'aria-current="step"':'')).join('')}</div>
    </aside>
    <article class="sheet" id="specialSheet">
      <div class="stepCount">W${n}　/　${specialRange(idx)}　·　${esc(w.machine)}</div>
      <h2>${esc(w.title)}</h2><p>${esc(w.why)}</p>
      ${btn('knowDetail','先修 · '+esc(topic.title)+icon('right'),'','readingLink','data-from="lesson" data-kid="'+w.ref+'"')}
      <details class="readingNotes"><summary>参考命令或记录格式</summary><pre class="cmd">${esc(SPECIAL_COMMANDS[idx])}</pre>
      <p class="detail">实验仓库的 experiments/advanced.md 说明文件位置、运行条件、结果判读与云卡回收。表头和箭头用于记录，无需在终端执行。</p></details>
      <h3 class="specialHeading">每天一件事</h3>
      ${w.steps.map((s,j)=>{
        const k='day'+(idx*7+j), date=shiftKey(SPECIAL_START,idx*7+j);
        return '<label class="specialDay'+(date===dayKey()?' isToday':'')+'"><input type="checkbox" data-day="'+k+'" '+(state.special[k]?'checked':'')+'><span><small>'+fmtMD(date)+'　周'+'一二三四五六日'[j]+' · '+(j<5?'90 分钟':j===5?'3 小时':'2.5 小时')+(date===dayKey()?' · 今天':'')+'</small>'+esc(s)+'</span></label>';
      }).join('')}
      <div class="independent"><h3>验收与交付</h3><p>${esc(w.pass)}</p><p class="detail">${esc(w.output)}</p></div>
      <label for="specialNote">证据与卡点　<small id="specialSaved">随进度保存，勿填私密信息</small></label>
      <textarea id="specialNote" rows="3" placeholder="证据路径、实际设备、可复现结果、仍待验证的部分">${esc(state.special['note'+idx]||'')}</textarea>
      <label for="specialLevel">本周状态</label>
      <select id="specialLevel">${SPECIAL_LEVELS.map((x,i)=>'<option value="'+i+'" '+(level===i?'selected':'')+'>'+esc(x)+'</option>').join('')}</select>
      <div class="stepFoot">${idx?btn('specialOpen','上一周',idx-1,'quiet'):btn('readDay','回到 D112','D112','quiet')}
      ${idx<11?btn('specialOpen','下一周 '+icon('arrow'),idx+1,'btn primary'):btn('shelf','岗位验收','jobs','btn primary')}</div>
    </article>
  </div>`;
  if(focus){$('#specialNote').focus({preventScroll:true});$('#specialNote').setSelectionRange(...pos)}
}
function openSpecial(value){
  selectedSpecial=value===''?null:Number(value);
  switchTab('special');
}
document.addEventListener('input',e=>{
  if(e.target.id!=='specialNote')return;
  state.special['note'+specialIndex()]=e.target.value;
  $('#specialSaved').textContent=save()?'本机已保存':'未保存，请导出备份';
});
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.id==='specialWeek'){openSpecial(el.value);return}
  if(el.id==='specialLevel')state.special['level'+specialIndex()]=Number(el.value);
  else if(el.matches('#view-special input[data-day]'))state.special[el.dataset.day]=el.checked;
  else return;
  const prev=el.getBoundingClientRect().top;
  save();renderSpecial();
  const next=el.id?$('#specialLevel'):$('#view-special input[data-day="'+el.dataset.day+'"]');
  next.focus({preventScroll:true});
  window.scrollBy(0,next.getBoundingClientRect().top-prev);
});
