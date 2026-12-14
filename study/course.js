// 2026-12-14 至 2027-04-04。日期使用本地日历。
const PLAN_ID='2026-12-14';
const BUFFER={from:'2027-04-05',to:'2027-04-14'};
const DAYS = [
  {"id":"D1","n":1,"week":1,"date":"2026-12-14","wd":"周一","machine":"work","hours":1.5,"theme":"环境盘点","goal":"本周验收 · 两台机器的环境报告可读，无卡返回 0，有卡记录型号与空闲显存","deliver":"notes/linux.md","tasks":[{"id":"D1t1","title":"P0 · 环境盘点","lite":"核对 WSL 主副本，运行自检，写下发行版、内核、可用内存和 GPU 状态","pro":"本周 P1 · 用自己的测试服务复现一次端口冲突。P2 · 文件权限练习。可选，不影响推进。"}]},
  {"id":"D2","n":2,"week":1,"date":"2026-12-15","wd":"周二","machine":"work","hours":1.5,"theme":"文件与权限","goal":"本周验收 · 两台机器的环境报告可读，无卡返回 0，有卡记录型号与空闲显存","deliver":"notes/linux.md","tasks":[{"id":"D2t1","title":"P0 · 文件与权限","lite":"在自建练习目录查找最大文件，对比 600 和 644 的读取权限","pro":"本周 P1 · 用自己的测试服务复现一次端口冲突。P2 · 文件权限练习。可选，不影响推进。"}]},
  {"id":"D3","n":3,"week":1,"date":"2026-12-16","wd":"周三","machine":"work","hours":1.5,"theme":"服务起停","goal":"本周验收 · 两台机器的环境报告可读，无卡返回 0，有卡记录型号与空闲显存","deliver":"notes/linux.md","tasks":[{"id":"D3t1","title":"P0 · 服务起停","lite":"用临时目录在回环地址启动 HTTP 服务，查监听、请求、停止并复查","pro":"本周 P1 · 用自己的测试服务复现一次端口冲突。P2 · 文件权限练习。可选，不影响推进。"}]},
  {"id":"D4","n":4,"week":1,"date":"2026-12-17","wd":"周四","machine":"work","hours":1.5,"theme":"网络定位","goal":"本周验收 · 两台机器的环境报告可读，无卡返回 0，有卡记录型号与空闲显存","deliver":"notes/network.md","tasks":[{"id":"D4t1","title":"P0 · 网络定位","lite":"将一次本地请求拆成地址、端口、HTTP 响应三步，记录各自检查手段","pro":"本周 P1 · 用自己的测试服务复现一次端口冲突。P2 · 文件权限练习。可选，不影响推进。"}]},
  {"id":"D5","n":5,"week":1,"date":"2026-12-18","wd":"周五","machine":"work","hours":1.5,"theme":"端口冲突","goal":"本周验收 · 两台机器的环境报告可读，无卡返回 0，有卡记录型号与空闲显存","deliver":"troubleshooting/001-port-conflict.md","tasks":[{"id":"D5t1","title":"P0 · 端口冲突","lite":"让自己的第二个服务尝试占用同一端口，记录 PID、根因和恢复验证","pro":"本周 P1 · 用自己的测试服务复现一次端口冲突。P2 · 文件权限练习。可选，不影响推进。"}]},
  {"id":"D6","n":6,"week":1,"date":"2026-12-19","wd":"周六","machine":"home","hours":3.5,"theme":"家用 GPU 验证","goal":"本周验收 · 两台机器的环境报告可读，无卡返回 0，有卡记录型号与空闲显存","deliver":"notes/linux.md","tasks":[{"id":"D6t1","title":"P0 · 家用 GPU 验证","lite":"在 Windows 和 WSL 各运行 nvidia-smi，记录驱动、总显存与空闲值","pro":"本周 P1 · 用自己的测试服务复现一次端口冲突。P2 · 文件权限练习。可选，不影响推进。"}]},
  {"id":"D7","n":7,"week":1,"date":"2026-12-20","wd":"周日","machine":"home","hours":2,"theme":"跨机自检","goal":"本周验收 · 两台机器的环境报告可读，无卡返回 0，有卡记录型号与空闲显存","deliver":"notes/weekly/W01.md","tasks":[{"id":"D7t1","title":"P0 · 跨机自检","lite":"对比两份 env-check 输出和退出码，把差异与下周第一步写入周复盘","pro":"本周 P1 · 用自己的测试服务复现一次端口冲突。P2 · 文件权限练习。可选，不影响推进。"}]},
  {"id":"D8","n":8,"week":2,"date":"2026-12-21","wd":"周一","machine":"work","hours":1.5,"theme":"Python 环境","goal":"本周验收 · 用 curl 看见流式输出，保存一次真实模型请求和显存记录","deliver":"requirements-base.lock.txt","tasks":[{"id":"D8t1","title":"P0 · Python 环境","lite":"创建独立虚拟环境，安装基础依赖并记录 Python 和包版本","pro":"本周 P1 · 让 mock 支持模拟延迟。P2 · 比较阻塞与异步请求。可选，不影响推进。"}]},
  {"id":"D9","n":9,"week":2,"date":"2026-12-22","wd":"周二","machine":"work","hours":1.5,"theme":"并发控制","goal":"本周验收 · 用 curl 看见流式输出，保存一次真实模型请求和显存记录","deliver":"lab/asyncio_demo.py","tasks":[{"id":"D9t1","title":"P0 · 并发控制","lite":"让 20 个协程分别在无限制与并发 5 下休眠，对比墙钟时间","pro":"本周 P1 · 让 mock 支持模拟延迟。P2 · 比较阻塞与异步请求。可选，不影响推进。"}]},
  {"id":"D10","n":10,"week":2,"date":"2026-12-23","wd":"周三","machine":"work","hours":1.5,"theme":"最小服务","goal":"本周验收 · 用 curl 看见流式输出，保存一次真实模型请求和显存记录","deliver":"lab/app.py","tasks":[{"id":"D10t1","title":"P0 · 最小服务","lite":"实现 /health 和 /metrics，调用两次验证计数增长","pro":"本周 P1 · 让 mock 支持模拟延迟。P2 · 比较阻塞与异步请求。可选，不影响推进。"}]},
  {"id":"D11","n":11,"week":2,"date":"2026-12-24","wd":"周四","machine":"work","hours":1.5,"theme":"流式接口","goal":"本周验收 · 用 curl 看见流式输出，保存一次真实模型请求和显存记录","deliver":"lab/app.py","tasks":[{"id":"D11t1","title":"P0 · 流式接口","lite":"实现 /v1/chat/completions 的 SSE mock，用 curl -N 验证分块返回","pro":"本周 P1 · 让 mock 支持模拟延迟。P2 · 比较阻塞与异步请求。可选，不影响推进。"}]},
  {"id":"D12","n":12,"week":2,"date":"2026-12-25","wd":"周五","machine":"work","hours":1.5,"theme":"准备模型基线","goal":"本周验收 · 用 curl 看见流式输出，保存一次真实模型请求和显存记录","deliver":"data/prompts.jsonl","tasks":[{"id":"D12t1","title":"P0 · 准备模型基线","lite":"定好五条不含隐私的提示词，写明输出上限、思考模式和记录字段","pro":"本周 P1 · 让 mock 支持模拟延迟。P2 · 比较阻塞与异步请求。可选，不影响推进。"}]},
  {"id":"D13","n":13,"week":2,"date":"2026-12-26","wd":"周六","machine":"home","hours":3.5,"theme":"本地首答","goal":"本周验收 · 用 curl 看见流式输出，保存一次真实模型请求和显存记录","deliver":"data/raw/exp-001.csv","tasks":[{"id":"D13t1","title":"P0 · 本地首答","lite":"用 Ollama 运行 Qwen3 4B Q4 短输入，记录实际量化、设备分配和显存","pro":"本周 P1 · 让 mock 支持模拟延迟。P2 · 比较阻塞与异步请求。可选，不影响推进。"}]},
  {"id":"D14","n":14,"week":2,"date":"2026-12-27","wd":"周日","machine":"home","hours":2,"theme":"复测与记录","goal":"本周验收 · 用 curl 看见流式输出，保存一次真实模型请求和显存记录","deliver":"experiments/exp-001.md","tasks":[{"id":"D14t1","title":"P0 · 复测与记录","lite":"重复一条请求，区分冷启动和热请求，按模板记录结果及疑问","pro":"本周 P1 · 让 mock 支持模拟延迟。P2 · 比较阻塞与异步请求。可选，不影响推进。"}]},
  {"id":"D15","n":15,"week":3,"date":"2026-12-28","wd":"周一","machine":"work","hours":1.5,"theme":"容器基础","goal":"本周验收 · 一条命令启动 mock，容器内验证 GPU 可见","deliver":"notes/docker.md","tasks":[{"id":"D15t1","title":"P0 · 容器基础","lite":"运行隔离的测试容器，验证端口映射、日志及挂载路径","pro":"本周 P1 · 在独立项目做离线导入。P2 · 比较构建缓存与镜像大小。可选，不影响推进。"}]},
  {"id":"D16","n":16,"week":3,"date":"2026-12-29","wd":"周二","machine":"work","hours":1.5,"theme":"容器化 mock","goal":"本周验收 · 一条命令启动 mock，容器内验证 GPU 可见","deliver":"deploy/Dockerfile","tasks":[{"id":"D16t1","title":"P0 · 容器化 mock","lite":"只装服务依赖，构建镜像后从宿主访问健康接口","pro":"本周 P1 · 在独立项目做离线导入。P2 · 比较构建缓存与镜像大小。可选，不影响推进。"}]},
  {"id":"D17","n":17,"week":3,"date":"2026-12-30","wd":"周三","machine":"work","hours":1.5,"theme":"Compose 编排","goal":"本周验收 · 一条命令启动 mock，容器内验证 GPU 可见","deliver":"deploy/compose.yml","tasks":[{"id":"D17t1","title":"P0 · Compose 编排","lite":"为 mock 配置端口、环境变量和健康检查，验证状态变化","pro":"本周 P1 · 在独立项目做离线导入。P2 · 比较构建缓存与镜像大小。可选，不影响推进。"}]},
  {"id":"D18","n":18,"week":3,"date":"2026-12-31","wd":"周四","machine":"work","hours":1.5,"theme":"资源限制","goal":"本周验收 · 一条命令启动 mock，容器内验证 GPU 可见","deliver":"troubleshooting/002-oom.md","tasks":[{"id":"D18t1","title":"P0 · 资源限制","lite":"在限额测试容器里复现内存超限，核对退出状态和日志，避免主机压力测试","pro":"本周 P1 · 在独立项目做离线导入。P2 · 比较构建缓存与镜像大小。可选，不影响推进。"}]},
  {"id":"D19","n":19,"week":3,"date":"2027-01-01","wd":"周五","machine":"work","hours":1.5,"theme":"离线交付","goal":"本周验收 · 一条命令启动 mock，容器内验证 GPU 可见","deliver":"deploy/README.md","tasks":[{"id":"D19t1","title":"P0 · 离线交付","lite":"仅导出学习镜像，记录摘要，在独立测试环境验证导入步骤","pro":"本周 P1 · 在独立项目做离线导入。P2 · 比较构建缓存与镜像大小。可选，不影响推进。"}]},
  {"id":"D20","n":20,"week":3,"date":"2027-01-02","wd":"周六","machine":"home","hours":3.5,"theme":"容器验证 GPU","goal":"本周验收 · 一条命令启动 mock，容器内验证 GPU 可见","deliver":"notes/docker.md","tasks":[{"id":"D20t1","title":"P0 · 容器验证 GPU","lite":"对比 WSL 与 GPU 容器看到的设备名，检查一次 CUDA 张量运算","pro":"本周 P1 · 在独立项目做离线导入。P2 · 比较构建缓存与镜像大小。可选，不影响推进。"}]},
  {"id":"D21","n":21,"week":3,"date":"2027-01-03","wd":"周日","machine":"home","hours":2,"theme":"重建演练","goal":"本周验收 · 一条命令启动 mock，容器内验证 GPU 可见","deliver":"notes/weekly/W03.md","tasks":[{"id":"D21t1","title":"P0 · 重建演练","lite":"从独立目录按说明重建 mock，计时并补齐缺少的步骤","pro":"本周 P1 · 在独立项目做离线导入。P2 · 比较构建缓存与镜像大小。可选，不影响推进。"}]},
  {"id":"D22","n":22,"week":4,"date":"2027-01-04","wd":"周一","machine":"work","hours":1.5,"theme":"张量基础","goal":"本周验收 · 手算真实模型 KV 用量，能解释理论值和进程显存差异","deliver":"lab/tensors.py","tasks":[{"id":"D22t1","title":"P0 · 张量基础","lite":"用 CPU 生成 Q、K、V，打印形状、dtype 和占用字节","pro":"本周 P1 · 练习张量形状和因果掩码。P2 · 比较 MHA 和 GQA。可选，不影响推进。"}]},
  {"id":"D23","n":23,"week":4,"date":"2027-01-05","wd":"周二","machine":"work","hours":1.5,"theme":"最小注意力","goal":"本周验收 · 手算真实模型 KV 用量，能解释理论值和进程显存差异","deliver":"lab/attention.py","tasks":[{"id":"D23t1","title":"P0 · 最小注意力","lite":"实现缩放点积注意力，检查每行概率和及因果掩码","pro":"本周 P1 · 练习张量形状和因果掩码。P2 · 比较 MHA 和 GQA。可选，不影响推进。"}]},
  {"id":"D24","n":24,"week":4,"date":"2027-01-06","wd":"周三","machine":"work","hours":1.5,"theme":"两个推理阶段","goal":"本周验收 · 手算真实模型 KV 用量，能解释理论值和进程显存差异","deliver":"notes/transformer.md","tasks":[{"id":"D24t1","title":"P0 · 两个推理阶段","lite":"画出 prefill 与逐步 decode，标明每步输入和缓存变化","pro":"本周 P1 · 练习张量形状和因果掩码。P2 · 比较 MHA 和 GQA。可选，不影响推进。"}]},
  {"id":"D25","n":25,"week":4,"date":"2027-01-07","wd":"周四","machine":"work","hours":1.5,"theme":"计算 KV","goal":"本周验收 · 手算真实模型 KV 用量，能解释理论值和进程显存差异","deliver":"lab/kv_size.py","tasks":[{"id":"D25t1","title":"P0 · 计算 KV","lite":"读取真实模型配置，用 KV 头数编写计算器，验证 2048 token 单序列为 288 MiB","pro":"本周 P1 · 练习张量形状和因果掩码。P2 · 比较 MHA 和 GQA。可选，不影响推进。"}]},
  {"id":"D26","n":26,"week":4,"date":"2027-01-08","wd":"周五","machine":"work","hours":1.5,"theme":"分组查询","goal":"本周验收 · 手算真实模型 KV 用量，能解释理论值和进程显存差异","deliver":"notes/transformer.md","tasks":[{"id":"D26t1","title":"P0 · 分组查询","lite":"用 8 和 32 个 KV 头分别计算相同长度占用，解释差值","pro":"本周 P1 · 练习张量形状和因果掩码。P2 · 比较 MHA 和 GQA。可选，不影响推进。"}]},
  {"id":"D27","n":27,"week":4,"date":"2027-01-09","wd":"周六","machine":"home","hours":3.5,"theme":"实测显存","goal":"本周验收 · 手算真实模型 KV 用量，能解释理论值和进程显存差异","deliver":"data/raw/kv-check.csv","tasks":[{"id":"D27t1","title":"P0 · 实测显存","lite":"固定模型与输出上限，对比短、长输入的实际 token 数和采样显存","pro":"本周 P1 · 练习张量形状和因果掩码。P2 · 比较 MHA 和 GQA。可选，不影响推进。"}]},
  {"id":"D28","n":28,"week":4,"date":"2027-01-10","wd":"周日","machine":"home","hours":2,"theme":"月度复盘","goal":"本周验收 · 手算真实模型 KV 用量，能解释理论值和进程显存差异","deliver":"notes/weekly/W04.md","tasks":[{"id":"D28t1","title":"P0 · 月度复盘","lite":"区分权重、预分配缓存和工作区，记录不能从总量推断的部分","pro":"本周 P1 · 练习张量形状和因果掩码。P2 · 比较 MHA 和 GQA。可选，不影响推进。"}]},
  {"id":"D29","n":29,"week":5,"date":"2027-01-11","wd":"周一","machine":"work","hours":1.5,"theme":"请求路径","goal":"本周验收 · 收到一条真实流式响应，记录版本和可运行参数","deliver":"notes/vllm.md","tasks":[{"id":"D29t1","title":"P0 · 请求路径","lite":"画出客户端、API、调度器、执行器到响应的路径","pro":"本周 P1 · 阅读启动日志和 KV 容量。P2 · 解释调度与分页。可选，不影响推进。"}]},
  {"id":"D30","n":30,"week":5,"date":"2027-01-12","wd":"周二","machine":"work","hours":1.5,"theme":"分页缓存","goal":"本周验收 · 收到一条真实流式响应，记录版本和可运行参数","deliver":"notes/vllm.md","tasks":[{"id":"D30t1","title":"P0 · 分页缓存","lite":"画出两个请求到物理 KV 块的映射和释放过程","pro":"本周 P1 · 阅读启动日志和 KV 容量。P2 · 解释调度与分页。可选，不影响推进。"}]},
  {"id":"D31","n":31,"week":5,"date":"2027-01-13","wd":"周三","machine":"work","hours":1.5,"theme":"连续批处理","goal":"本周验收 · 收到一条真实流式响应，记录版本和可运行参数","deliver":"notes/vllm.md","tasks":[{"id":"D31t1","title":"P0 · 连续批处理","lite":"用三个不同长度的请求画一轮动态加入与退出","pro":"本周 P1 · 阅读启动日志和 KV 容量。P2 · 解释调度与分页。可选，不影响推进。"}]},
  {"id":"D32","n":32,"week":5,"date":"2027-01-14","wd":"周四","machine":"work","hours":1.5,"theme":"部署参数","goal":"本周验收 · 收到一条真实流式响应，记录版本和可运行参数","deliver":"deploy/README.md","tasks":[{"id":"D32t1","title":"P0 · 部署参数","lite":"逐项解释 serve.sh，写下启动失败时降低上下文和并发的顺序","pro":"本周 P1 · 阅读启动日志和 KV 容量。P2 · 解释调度与分页。可选，不影响推进。"}]},
  {"id":"D33","n":33,"week":5,"date":"2027-01-15","wd":"周五","machine":"work","hours":1.5,"theme":"接口契约","goal":"本周验收 · 收到一条真实流式响应，记录版本和可运行参数","deliver":"notes/http.md","tasks":[{"id":"D33t1","title":"P0 · 接口契约","lite":"向 mock 发送有效和无效请求，记录返回结构和错误码","pro":"本周 P1 · 阅读启动日志和 KV 容量。P2 · 解释调度与分页。可选，不影响推进。"}]},
  {"id":"D34","n":34,"week":5,"date":"2027-01-16","wd":"周六","machine":"home","hours":3.5,"theme":"启动 vLLM","goal":"本周验收 · 收到一条真实流式响应，记录版本和可运行参数","deliver":"experiments/vllm-start.md","tasks":[{"id":"D34t1","title":"P0 · 启动 vLLM","lite":"在单独环境用保守配置启动，记录版本、空闲显存、KV 容量和模型标识","pro":"本周 P1 · 阅读启动日志和 KV 容量。P2 · 解释调度与分页。可选，不影响推进。"}]},
  {"id":"D35","n":35,"week":5,"date":"2027-01-17","wd":"周日","machine":"home","hours":2,"theme":"真实流式请求","goal":"本周验收 · 收到一条真实流式响应，记录版本和可运行参数","deliver":"experiments/vllm-start.md","tasks":[{"id":"D35t1","title":"P0 · 真实流式请求","lite":"用相同提示词复测，确认结束信号和实际生成长度，保存可复现配置","pro":"本周 P1 · 阅读启动日志和 KV 容量。P2 · 解释调度与分页。可选，不影响推进。"}]},
  {"id":"D36","n":36,"week":6,"date":"2027-01-18","wd":"周一","machine":"work","hours":1.5,"theme":"计时契约","goal":"本周验收 · 一次命令采集逐请求数据，能重算 TTFT、TPOT 和吞吐","deliver":"bench/README.md","tasks":[{"id":"D36t1","title":"P0 · 计时契约","lite":"确定发出、首个非空内容、最后内容和结束时刻，写出单位","pro":"本周 P1 · 添加超时与异常样本测试。P2 · 用官方工具交叉检查。可选，不影响推进。"}]},
  {"id":"D37","n":37,"week":6,"date":"2027-01-19","wd":"周二","machine":"work","hours":1.5,"theme":"流式解析","goal":"本周验收 · 一次命令采集逐请求数据，能重算 TTFT、TPOT 和吞吐","deliver":"bench/load_test.py","tasks":[{"id":"D37t1","title":"P0 · 流式解析","lite":"解析 mock 的 SSE，测试空 role、结束标志和多行分块","pro":"本周 P1 · 添加超时与异常样本测试。P2 · 用官方工具交叉检查。可选，不影响推进。"}]},
  {"id":"D38","n":38,"week":6,"date":"2027-01-20","wd":"周三","machine":"work","hours":1.5,"theme":"并发与失败","goal":"本周验收 · 一次命令采集逐请求数据，能重算 TTFT、TPOT 和吞吐","deliver":"bench/load_test.py","tasks":[{"id":"D38t1","title":"P0 · 并发与失败","lite":"用信号量限制并发，把超时和非成功状态单独落盘","pro":"本周 P1 · 添加超时与异常样本测试。P2 · 用官方工具交叉检查。可选，不影响推进。"}]},
  {"id":"D39","n":39,"week":6,"date":"2027-01-21","wd":"周四","machine":"work","hours":1.5,"theme":"统计测试","goal":"本周验收 · 一次命令采集逐请求数据，能重算 TTFT、TPOT 和吞吐","deliver":"bench/test_metrics.py","tasks":[{"id":"D39t1","title":"P0 · 统计测试","lite":"用已知时间戳验证 TPOT，输出不足两个 token 时留空","pro":"本周 P1 · 添加超时与异常样本测试。P2 · 用官方工具交叉检查。可选，不影响推进。"}]},
  {"id":"D40","n":40,"week":6,"date":"2027-01-22","wd":"周五","machine":"work","hours":1.5,"theme":"压测预演","goal":"本周验收 · 一次命令采集逐请求数据，能重算 TTFT、TPOT 和吞吐","deliver":"bench/README.md","tasks":[{"id":"D40t1","title":"P0 · 压测预演","lite":"在 mock 上跑并发 1 和 2，检查预热剔除、成功数和错误数","pro":"本周 P1 · 添加超时与异常样本测试。P2 · 用官方工具交叉检查。可选，不影响推进。"}]},
  {"id":"D41","n":41,"week":6,"date":"2027-01-23","wd":"周六","machine":"home","hours":3.5,"theme":"真实压测","goal":"本周验收 · 一次命令采集逐请求数据，能重算 TTFT、TPOT 和吞吐","deliver":"data/raw/smoke.csv","tasks":[{"id":"D41t1","title":"P0 · 真实压测","lite":"用短负载先发 10 条，再按并发 1 和 2 试跑并保存原始数据","pro":"本周 P1 · 添加超时与异常样本测试。P2 · 用官方工具交叉检查。可选，不影响推进。"}]},
  {"id":"D42","n":42,"week":6,"date":"2027-01-24","wd":"周日","machine":"home","hours":2,"theme":"对齐采样","goal":"本周验收 · 一次命令采集逐请求数据，能重算 TTFT、TPOT 和吞吐","deliver":"figures/smoke.png","tasks":[{"id":"D42t1","title":"P0 · 对齐采样","lite":"同步记录采样时刻、显存与可用温度字段，画出第一张趋势图","pro":"本周 P1 · 添加超时与异常样本测试。P2 · 用官方工具交叉检查。可选，不影响推进。"}]},
  {"id":"D43","n":43,"week":7,"date":"2027-01-25","wd":"周一","machine":"work","hours":1.5,"theme":"方案差异","goal":"本周验收 · 完成 E1、E2 或记录可复现的资源边界","deliver":"experiments/exp-002.md","tasks":[{"id":"D43t1","title":"P0 · 方案差异","lite":"列出 AWQ 与 GGUF 方案共同条件和无法控制的变量","pro":"本周 P1 · 记录 CPU 卸载比例。P2 · 盲评少量固定问答。可选，不影响推进。"}]},
  {"id":"D44","n":44,"week":7,"date":"2027-01-26","wd":"周二","machine":"work","hours":1.5,"theme":"抽检标准","goal":"本周验收 · 完成 E1、E2 或记录可复现的资源边界","deliver":"data/quality.jsonl","tasks":[{"id":"D44t1","title":"P0 · 抽检标准","lite":"为五条固定问答写出正确性评分规则，区分质量和性能样本","pro":"本周 P1 · 记录 CPU 卸载比例。P2 · 盲评少量固定问答。可选，不影响推进。"}]},
  {"id":"D45","n":45,"week":7,"date":"2027-01-27","wd":"周三","machine":"work","hours":1.5,"theme":"对照设计","goal":"本周验收 · 完成 E1、E2 或记录可复现的资源边界","deliver":"experiments/exp-003.md","tasks":[{"id":"D45t1","title":"P0 · 对照设计","lite":"固定 llama.cpp 版本、设备分配和输入，列出 Q4 与 Q8 条件","pro":"本周 P1 · 记录 CPU 卸载比例。P2 · 盲评少量固定问答。可选，不影响推进。"}]},
  {"id":"D46","n":46,"week":7,"date":"2027-01-28","wd":"周四","machine":"work","hours":1.5,"theme":"绘图脚本","goal":"本周验收 · 完成 E1、E2 或记录可复现的资源边界","deliver":"figures/plot.py","tasks":[{"id":"D46t1","title":"P0 · 绘图脚本","lite":"从样例 CSV 绘制吞吐与延迟图，明确样例不能当实测","pro":"本周 P1 · 记录 CPU 卸载比例。P2 · 盲评少量固定问答。可选，不影响推进。"}]},
  {"id":"D47","n":47,"week":7,"date":"2027-01-29","wd":"周五","machine":"work","hours":1.5,"theme":"复现预检","goal":"本周验收 · 完成 E1、E2 或记录可复现的资源边界","deliver":"bench/README.md","tasks":[{"id":"D47t1","title":"P0 · 复现预检","lite":"检查矩阵参数、随机种子和数据文件命名，确认一次 dry run","pro":"本周 P1 · 记录 CPU 卸载比例。P2 · 盲评少量固定问答。可选，不影响推进。"}]},
  {"id":"D48","n":48,"week":7,"date":"2027-01-30","wd":"周六","machine":"home","hours":4.5,"theme":"E1 方案对比","goal":"本周验收 · 完成 E1、E2 或记录可复现的资源边界","deliver":"experiments/exp-002.md","tasks":[{"id":"D48t1","title":"P0 · E1 方案对比","lite":"顺序启动 vLLM 与 llama.cpp，按矩阵比较短负载两个并发档","pro":"本周 P1 · 记录 CPU 卸载比例。P2 · 盲评少量固定问答。可选，不影响推进。"}]},
  {"id":"D49","n":49,"week":7,"date":"2027-01-31","wd":"周日","machine":"home","hours":2,"theme":"E2 量化对比","goal":"本周验收 · 完成 E1、E2 或记录可复现的资源边界","deliver":"experiments/exp-003.md","tasks":[{"id":"D49t1","title":"P0 · E2 量化对比","lite":"用同一引擎跑 Q4 与 Q8，显存不足则记录失败并标注卸载条件","pro":"本周 P1 · 记录 CPU 卸载比例。P2 · 盲评少量固定问答。可选，不影响推进。"}]},
  {"id":"D50","n":50,"week":8,"date":"2027-02-01","wd":"周一","machine":"work","hours":1.5,"theme":"岗位筛选","goal":"本周验收 · 交付两张曲线和简历初版，开始小批投递","deliver":"私有岗位清单","tasks":[{"id":"D50t1","title":"P0 · 岗位筛选","lite":"阅读五条真实岗位描述，标出技能、年限和已有证据","pro":"本周 P1 · 整理匹配的部署岗位。P2 · 模拟三分钟项目介绍。可选，不影响推进。"}]},
  {"id":"D51","n":51,"week":8,"date":"2027-02-02","wd":"周二","machine":"work","hours":1.5,"theme":"简历初版","goal":"本周验收 · 交付两张曲线和简历初版，开始小批投递","deliver":"私有简历","tasks":[{"id":"D51t1","title":"P0 · 简历初版","lite":"用约束、方法和已验证结果写一段项目经历，删除所有示例数字","pro":"本周 P1 · 整理匹配的部署岗位。P2 · 模拟三分钟项目介绍。可选，不影响推进。"}]},
  {"id":"D52","n":52,"week":8,"date":"2027-02-03","wd":"周三","machine":"work","hours":1.5,"theme":"首次投递","goal":"本周验收 · 交付两张曲线和简历初版，开始小批投递","deliver":"私有投递记录","tasks":[{"id":"D52t1","title":"P0 · 首次投递","lite":"挑选匹配的岗位，核对材料后自行投递，私下记录日期与版本","pro":"本周 P1 · 整理匹配的部署岗位。P2 · 模拟三分钟项目介绍。可选，不影响推进。"}]},
  {"id":"D53","n":53,"week":8,"date":"2027-02-04","wd":"周四","machine":"work","hours":1.5,"theme":"调度与并发","goal":"本周验收 · 交付两张曲线和简历初版，开始小批投递","deliver":"experiments/exp-004.md","tasks":[{"id":"D53t1","title":"P0 · 调度与并发","lite":"分清每轮调度上限和客户端并发，检查矩阵中的固定条件","pro":"本周 P1 · 整理匹配的部署岗位。P2 · 模拟三分钟项目介绍。可选，不影响推进。"}]},
  {"id":"D54","n":54,"week":8,"date":"2027-02-05","wd":"周五","machine":"work","hours":1.5,"theme":"曲线预演","goal":"本周验收 · 交付两张曲线和简历初版，开始小批投递","deliver":"figures/plot.py","tasks":[{"id":"D54t1","title":"P0 · 曲线预演","lite":"用已有数据生成吞吐、首字延迟两张图并检查单位","pro":"本周 P1 · 整理匹配的部署岗位。P2 · 模拟三分钟项目介绍。可选，不影响推进。"}]},
  {"id":"D55","n":55,"week":8,"date":"2027-02-06","wd":"周六","machine":"home","hours":4.5,"theme":"E3 调度实验","goal":"本周验收 · 交付两张曲线和简历初版，开始小批投递","deliver":"data/raw/exp-004-e3.csv","tasks":[{"id":"D55t1","title":"P0 · E3 调度实验","lite":"固定并发 4，逐档改变 max-num-seqs，记录排队与失败","pro":"本周 P1 · 整理匹配的部署岗位。P2 · 模拟三分钟项目介绍。可选，不影响推进。"}]},
  {"id":"D56","n":56,"week":8,"date":"2027-02-07","wd":"周日","machine":"home","hours":2,"theme":"E4 并发扫描","goal":"本周验收 · 交付两张曲线和简历初版，开始小批投递","deliver":"experiments/exp-004.md","tasks":[{"id":"D56t1","title":"P0 · E4 并发扫描","lite":"对两种配置跑 1、2、4、8 并发，更新两张图，注明是否看到拐点","pro":"本周 P1 · 整理匹配的部署岗位。P2 · 模拟三分钟项目介绍。可选，不影响推进。"}]},
  {"id":"D57","n":57,"week":9,"date":"2027-02-08","wd":"周一","machine":"work","hours":1.5,"theme":"构造前缀","goal":"本周验收 · 给出在线、离线配置及适用边界","deliver":"data/prefix.jsonl","tasks":[{"id":"D57t1","title":"P0 · 构造前缀","lite":"生成共享长前缀和无共享两组等长请求，保留不同后缀","pro":"本周 P1 · 复核简历和投递反馈。P2 · 比较命中率与 TTFT。可选，不影响推进。"}]},
  {"id":"D58","n":58,"week":9,"date":"2027-02-09","wd":"周二","machine":"work","hours":1.5,"theme":"定义目标","goal":"本周验收 · 给出在线、离线配置及适用边界","deliver":"bench/test_metrics.py","tasks":[{"id":"D58t1","title":"P0 · 定义目标","lite":"写出单请求达标条件，分别计算达成率与每秒达标数","pro":"本周 P1 · 复核简历和投递反馈。P2 · 比较命中率与 TTFT。可选，不影响推进。"}]},
  {"id":"D59","n":59,"week":9,"date":"2027-02-10","wd":"周三","machine":"work","hours":1.5,"theme":"校验命中","goal":"本周验收 · 给出在线、离线配置及适用边界","deliver":"bench/README.md","tasks":[{"id":"D59t1","title":"P0 · 校验命中","lite":"确定缓存查询和命中计数的采样窗口，排除预热污染","pro":"本周 P1 · 复核简历和投递反馈。P2 · 比较命中率与 TTFT。可选，不影响推进。"}]},
  {"id":"D60","n":60,"week":9,"date":"2027-02-11","wd":"周四","machine":"work","hours":1.5,"theme":"离线吞吐","goal":"本周验收 · 给出在线、离线配置及适用边界","deliver":"bench/summary.py","tasks":[{"id":"D60t1","title":"P0 · 离线吞吐","lite":"按整批墙钟时间算输出 tok/s，对比单请求平均速度","pro":"本周 P1 · 复核简历和投递反馈。P2 · 比较命中率与 TTFT。可选，不影响推进。"}]},
  {"id":"D61","n":61,"week":9,"date":"2027-02-12","wd":"周五","machine":"work","hours":1.5,"theme":"跟进申请","goal":"本周验收 · 给出在线、离线配置及适用边界","deliver":"私有求职记录","tasks":[{"id":"D61t1","title":"P0 · 跟进申请","lite":"核对投递反馈，修改一个缺少证据的技能描述","pro":"本周 P1 · 复核简历和投递反馈。P2 · 比较命中率与 TTFT。可选，不影响推进。"}]},
  {"id":"D62","n":62,"week":9,"date":"2027-02-13","wd":"周六","machine":"home","hours":3.5,"theme":"前缀实验","goal":"本周验收 · 给出在线、离线配置及适用边界","deliver":"experiments/exp-004.md","tasks":[{"id":"D62t1","title":"P0 · 前缀实验","lite":"对共享与独立前缀分别开关缓存，采集命中统计与 TTFT","pro":"本周 P1 · 复核简历和投递反馈。P2 · 比较命中率与 TTFT。可选，不影响推进。"}]},
  {"id":"D63","n":63,"week":9,"date":"2027-02-14","wd":"周日","machine":"home","hours":2,"theme":"E5 场景决策","goal":"本周验收 · 给出在线、离线配置及适用边界","deliver":"experiments/exp-005.md","tasks":[{"id":"D63t1","title":"P0 · E5 场景决策","lite":"用两套候选配置验证在线与离线场景，写出取舍和未达标项","pro":"本周 P1 · 复核简历和投递反馈。P2 · 比较命中率与 TTFT。可选，不影响推进。"}]},
  {"id":"D64","n":64,"week":10,"date":"2027-02-15","wd":"周一","machine":"work","hours":1.5,"theme":"请求转发","goal":"本周验收 · 可转发流式请求，能解释超时、拒绝和取消","deliver":"deploy/gateway.py","tasks":[{"id":"D64t1","title":"P0 · 请求转发","lite":"将流式 mock 接入网关，保留请求 ID 并逐块转发","pro":"本周 P1 · 维护求职反馈。P2 · 压测慢客户端。可选，不影响推进。"}]},
  {"id":"D65","n":65,"week":10,"date":"2027-02-16","wd":"周二","machine":"work","hours":1.5,"theme":"超时分层","goal":"本周验收 · 可转发流式请求，能解释超时、拒绝和取消","deliver":"bench/test_gateway.py","tasks":[{"id":"D65t1","title":"P0 · 超时分层","lite":"分别模拟建立连接和等待内容超时，记录不同错误","pro":"本周 P1 · 维护求职反馈。P2 · 压测慢客户端。可选，不影响推进。"}]},
  {"id":"D66","n":66,"week":10,"date":"2027-02-17","wd":"周三","machine":"work","hours":1.5,"theme":"并发保护","goal":"本周验收 · 可转发流式请求，能解释超时、拒绝和取消","deliver":"deploy/gateway.py","tasks":[{"id":"D66t1","title":"P0 · 并发保护","lite":"设置并发上限和有限等待，验证过载时返回明确错误","pro":"本周 P1 · 维护求职反馈。P2 · 压测慢客户端。可选，不影响推进。"}]},
  {"id":"D67","n":67,"week":10,"date":"2027-02-18","wd":"周四","machine":"work","hours":1.5,"theme":"取消与日志","goal":"本周验收 · 可转发流式请求，能解释超时、拒绝和取消","deliver":"bench/test_gateway.py","tasks":[{"id":"D67t1","title":"P0 · 取消与日志","lite":"模拟客户端中断，检查资源释放，日志只保留必要字段","pro":"本周 P1 · 维护求职反馈。P2 · 压测慢客户端。可选，不影响推进。"}]},
  {"id":"D68","n":68,"week":10,"date":"2027-02-19","wd":"周五","machine":"work","hours":1.5,"theme":"面试练习","goal":"本周验收 · 可转发流式请求，能解释超时、拒绝和取消","deliver":"私有面试记录","tasks":[{"id":"D68t1","title":"P0 · 面试练习","lite":"用一次超时案例讲清定位、修复和复测，跟进申请","pro":"本周 P1 · 维护求职反馈。P2 · 压测慢客户端。可选，不影响推进。"}]},
  {"id":"D69","n":69,"week":10,"date":"2027-02-20","wd":"周六","machine":"home","hours":3.5,"theme":"接入真实服务","goal":"本周验收 · 可转发流式请求，能解释超时、拒绝和取消","deliver":"deploy/README.md","tasks":[{"id":"D69t1","title":"P0 · 接入真实服务","lite":"将上游切到本地 vLLM，确认流式输出没有被网关缓冲","pro":"本周 P1 · 维护求职反馈。P2 · 压测慢客户端。可选，不影响推进。"}]},
  {"id":"D70","n":70,"week":10,"date":"2027-02-21","wd":"周日","machine":"home","hours":2,"theme":"可靠性复盘","goal":"本周验收 · 可转发流式请求，能解释超时、拒绝和取消","deliver":"troubleshooting/003-gateway.md","tasks":[{"id":"D70t1","title":"P0 · 可靠性复盘","lite":"比较直连和网关请求，保存超时或拒绝演练及恢复证据","pro":"本周 P1 · 维护求职反馈。P2 · 压测慢客户端。可选，不影响推进。"}]},
  {"id":"D71","n":71,"week":11,"date":"2027-02-22","wd":"周一","machine":"work","hours":1.5,"theme":"指标清单","goal":"本周验收 · 能从面板区分等待和推理慢","deliver":"notes/metrics.md","tasks":[{"id":"D71t1","title":"P0 · 指标清单","lite":"区分计数器、仪表和直方图，定义请求速率与失败率","pro":"本周 P1 · 检查指标单位。P2 · 演练一次简单告警。可选，不影响推进。"}]},
  {"id":"D72","n":72,"week":11,"date":"2027-02-23","wd":"周二","machine":"work","hours":1.5,"theme":"抓取配置","goal":"本周验收 · 能从面板区分等待和推理慢","deliver":"deploy/prometheus.yml","tasks":[{"id":"D72t1","title":"P0 · 抓取配置","lite":"让 Prometheus 抓取本地 mock 指标并检查目标状态","pro":"本周 P1 · 检查指标单位。P2 · 演练一次简单告警。可选，不影响推进。"}]},
  {"id":"D73","n":73,"week":11,"date":"2027-02-24","wd":"周三","machine":"work","hours":1.5,"theme":"请求看板","goal":"本周验收 · 能从面板区分等待和推理慢","deliver":"deploy/dashboard.json","tasks":[{"id":"D73t1","title":"P0 · 请求看板","lite":"画出请求速率和错误比例，核对无请求时的显示","pro":"本周 P1 · 检查指标单位。P2 · 演练一次简单告警。可选，不影响推进。"}]},
  {"id":"D74","n":74,"week":11,"date":"2027-02-25","wd":"周四","machine":"work","hours":1.5,"theme":"延迟看板","goal":"本周验收 · 能从面板区分等待和推理慢","deliver":"notes/metrics.md","tasks":[{"id":"D74t1","title":"P0 · 延迟看板","lite":"从直方图聚合分位数并和客户端数据对照","pro":"本周 P1 · 检查指标单位。P2 · 演练一次简单告警。可选，不影响推进。"}]},
  {"id":"D75","n":75,"week":11,"date":"2027-02-26","wd":"周五","machine":"work","hours":1.5,"theme":"岗位复盘","goal":"本周验收 · 能从面板区分等待和推理慢","deliver":"私有求职记录","tasks":[{"id":"D75t1","title":"P0 · 岗位复盘","lite":"更新私有投递表，准备一段监控案例说明","pro":"本周 P1 · 检查指标单位。P2 · 演练一次简单告警。可选，不影响推进。"}]},
  {"id":"D76","n":76,"week":11,"date":"2027-02-27","wd":"周六","machine":"home","hours":3.5,"theme":"真实指标","goal":"本周验收 · 能从面板区分等待和推理慢","deliver":"experiments/monitor.md","tasks":[{"id":"D76t1","title":"P0 · 真实指标","lite":"核对当前 vLLM 版本的等待数和 KV 指标，保存一次采样","pro":"本周 P1 · 检查指标单位。P2 · 演练一次简单告警。可选，不影响推进。"}]},
  {"id":"D77","n":77,"week":11,"date":"2027-02-28","wd":"周日","machine":"home","hours":2,"theme":"瓶颈复盘","goal":"本周验收 · 能从面板区分等待和推理慢","deliver":"troubleshooting/004-latency.md","tasks":[{"id":"D77t1","title":"P0 · 瓶颈复盘","lite":"对齐并发、排队和首字延迟时间线，写出一个可再验证的原因","pro":"本周 P1 · 检查指标单位。P2 · 演练一次简单告警。可选，不影响推进。"}]},
  {"id":"D78","n":78,"week":12,"date":"2027-03-01","wd":"周一","machine":"work","hours":1.5,"theme":"本地集群","goal":"本周验收 · 在 CPU kind 上跑 mock，验证探针和回滚","deliver":"notes/k8s.md","tasks":[{"id":"D78t1","title":"P0 · 本地集群","lite":"建立独立学习集群，检查节点和命名空间","pro":"本周 P1 · 记录 GPU 资源声明。P2 · 了解 HPA 触发条件。可选，不影响推进。"}]},
  {"id":"D79","n":79,"week":12,"date":"2027-03-02","wd":"周二","machine":"work","hours":1.5,"theme":"声明服务","goal":"本周验收 · 在 CPU kind 上跑 mock，验证探针和回滚","deliver":"deploy/k8s/mock.yaml","tasks":[{"id":"D79t1","title":"P0 · 声明服务","lite":"部署 CPU mock，验证 Service 能路由到就绪 Pod","pro":"本周 P1 · 记录 GPU 资源声明。P2 · 了解 HPA 触发条件。可选，不影响推进。"}]},
  {"id":"D80","n":80,"week":12,"date":"2027-03-03","wd":"周三","machine":"work","hours":1.5,"theme":"探针与资源","goal":"本周验收 · 在 CPU kind 上跑 mock，验证探针和回滚","deliver":"deploy/k8s/mock.yaml","tasks":[{"id":"D80t1","title":"P0 · 探针与资源","lite":"设置 readiness 和资源限制，观察探针失败后的流量变化","pro":"本周 P1 · 记录 GPU 资源声明。P2 · 了解 HPA 触发条件。可选，不影响推进。"}]},
  {"id":"D81","n":81,"week":12,"date":"2027-03-04","wd":"周四","machine":"work","hours":1.5,"theme":"版本回滚","goal":"本周验收 · 在 CPU kind 上跑 mock，验证探针和回滚","deliver":"troubleshooting/005-rollout.md","tasks":[{"id":"D81t1","title":"P0 · 版本回滚","lite":"在学习命名空间发布错误配置，查事件并回滚验证","pro":"本周 P1 · 记录 GPU 资源声明。P2 · 了解 HPA 触发条件。可选，不影响推进。"}]},
  {"id":"D82","n":82,"week":12,"date":"2027-03-05","wd":"周五","machine":"work","hours":1.5,"theme":"调度讲解","goal":"本周验收 · 在 CPU kind 上跑 mock，验证探针和回滚","deliver":"notes/k8s.md","tasks":[{"id":"D82t1","title":"P0 · 调度讲解","lite":"解释无 GPU 节点申请 GPU 时为何 Pending，跟进投递","pro":"本周 P1 · 记录 GPU 资源声明。P2 · 了解 HPA 触发条件。可选，不影响推进。"}]},
  {"id":"D83","n":83,"week":12,"date":"2027-03-06","wd":"周六","machine":"work","hours":3.5,"theme":"复现测试","goal":"本周验收 · 在 CPU kind 上跑 mock，验证探针和回滚","deliver":"deploy/README.md","tasks":[{"id":"D83t1","title":"P0 · 复现测试","lite":"用干净的学习命名空间照文档重建，补写版本和检查步骤","pro":"本周 P1 · 记录 GPU 资源声明。P2 · 了解 HPA 触发条件。可选，不影响推进。"}]},
  {"id":"D84","n":84,"week":12,"date":"2027-03-07","wd":"周日","machine":"work","hours":2,"theme":"项目发布稿","goal":"本周验收 · 在 CPU kind 上跑 mock，验证探针和回滚","deliver":"README.md","tasks":[{"id":"D84t1","title":"P0 · 项目发布稿","lite":"整理部署路径、两张曲线和原始数据链接，完成 README 初稿","pro":"本周 P1 · 记录 GPU 资源声明。P2 · 了解 HPA 触发条件。可选，不影响推进。"}]},
  {"id":"D85","n":85,"week":13,"date":"2027-03-08","wd":"周一","machine":"work","hours":1.5,"theme":"瓶颈假设","goal":"本周验收 · 一份含证据和局限的性能定位报告","deliver":"experiments/profile.md","tasks":[{"id":"D85t1","title":"P0 · 瓶颈假设","lite":"选择一处吞吐趋平或延迟上升的样本，提出两个解释","pro":"本周 P1 · 优先复测本地实验。P2 · 预算内同卡 FP16 对照。可选，不影响推进。"}]},
  {"id":"D86","n":86,"week":13,"date":"2027-03-09","wd":"周二","machine":"work","hours":1.5,"theme":"采样方法","goal":"本周验收 · 一份含证据和局限的性能定位报告","deliver":"bench/README.md","tasks":[{"id":"D86t1","title":"P0 · 采样方法","lite":"设计短时间采样，标注采样开销和预热窗口","pro":"本周 P1 · 优先复测本地实验。P2 · 预算内同卡 FP16 对照。可选，不影响推进。"}]},
  {"id":"D87","n":87,"week":13,"date":"2027-03-10","wd":"周三","machine":"work","hours":1.5,"theme":"成本核算","goal":"本周验收 · 一份含证据和局限的性能定位报告","deliver":"experiments/profile.md","tasks":[{"id":"D87t1","title":"P0 · 成本核算","lite":"用已知计费时长和有效输出量试算成本，缺少价格就留空","pro":"本周 P1 · 优先复测本地实验。P2 · 预算内同卡 FP16 对照。可选，不影响推进。"}]},
  {"id":"D88","n":88,"week":13,"date":"2027-03-11","wd":"周四","machine":"work","hours":1.5,"theme":"云卡预案","goal":"本周验收 · 一份含证据和局限的性能定位报告","deliver":"notes/cloud.md","tasks":[{"id":"D88t1","title":"P0 · 云卡预案","lite":"写出开机前检查、同卡对照和关机清单，设总额上限 150 元","pro":"本周 P1 · 优先复测本地实验。P2 · 预算内同卡 FP16 对照。可选，不影响推进。"}]},
  {"id":"D89","n":89,"week":13,"date":"2027-03-12","wd":"周五","machine":"work","hours":1.5,"theme":"面试迭代","goal":"本周验收 · 一份含证据和局限的性能定位报告","deliver":"私有简历","tasks":[{"id":"D89t1","title":"P0 · 面试迭代","lite":"按岗位要求补一条可核验的项目结果并跟进投递","pro":"本周 P1 · 优先复测本地实验。P2 · 预算内同卡 FP16 对照。可选，不影响推进。"}]},
  {"id":"D90","n":90,"week":13,"date":"2027-03-13","wd":"周六","machine":"home","hours":3.5,"theme":"关键点复测","goal":"本周验收 · 一份含证据和局限的性能定位报告","deliver":"data/raw/profile.csv","tasks":[{"id":"D90t1","title":"P0 · 关键点复测","lite":"在本地重测一组关键配置，记录温度、队列和样本量","pro":"本周 P1 · 优先复测本地实验。P2 · 预算内同卡 FP16 对照。可选，不影响推进。"}]},
  {"id":"D91","n":91,"week":13,"date":"2027-03-14","wd":"周日","machine":"home","hours":2,"theme":"定位报告","goal":"本周验收 · 一份含证据和局限的性能定位报告","deliver":"experiments/profile.md","tasks":[{"id":"D91t1","title":"P0 · 定位报告","lite":"对照两种解释和重复实验，区分因果证据与推测","pro":"本周 P1 · 优先复测本地实验。P2 · 预算内同卡 FP16 对照。可选，不影响推进。"}]},
  {"id":"D92","n":92,"week":14,"date":"2027-03-15","wd":"周一","machine":"work","hours":1.5,"theme":"固定源码版本","goal":"本周验收 · 能沿版本对应的代码路径讲清一次请求","deliver":"notes/source.md","tasks":[{"id":"D92t1","title":"P0 · 固定源码版本","lite":"按实际安装版本定位 API 入口和请求对象，记下代码位置","pro":"本周 P1 · 画出 TP 和 PP 通信。P2 · 训练知识最多 4 小时。可选，不影响推进。"}]},
  {"id":"D93","n":93,"week":14,"date":"2027-03-16","wd":"周二","machine":"work","hours":1.5,"theme":"调度器阅读","goal":"本周验收 · 能沿版本对应的代码路径讲清一次请求","deliver":"notes/source.md","tasks":[{"id":"D93t1","title":"P0 · 调度器阅读","lite":"追踪一个请求从等待到运行的条件，标出调度限制","pro":"本周 P1 · 画出 TP 和 PP 通信。P2 · 训练知识最多 4 小时。可选，不影响推进。"}]},
  {"id":"D94","n":94,"week":14,"date":"2027-03-17","wd":"周三","machine":"work","hours":1.5,"theme":"缓存分配","goal":"本周验收 · 能沿版本对应的代码路径讲清一次请求","deliver":"notes/source.md","tasks":[{"id":"D94t1","title":"P0 · 缓存分配","lite":"跟踪一次 KV 块申请、复用与释放的路径","pro":"本周 P1 · 画出 TP 和 PP 通信。P2 · 训练知识最多 4 小时。可选，不影响推进。"}]},
  {"id":"D95","n":95,"week":14,"date":"2027-03-18","wd":"周四","machine":"work","hours":1.5,"theme":"返回与取消","goal":"本周验收 · 能沿版本对应的代码路径讲清一次请求","deliver":"notes/source.md","tasks":[{"id":"D95t1","title":"P0 · 返回与取消","lite":"标出首个输出、结束和取消时的清理路径","pro":"本周 P1 · 画出 TP 和 PP 通信。P2 · 训练知识最多 4 小时。可选，不影响推进。"}]},
  {"id":"D96","n":96,"week":14,"date":"2027-03-19","wd":"周五","machine":"work","hours":1.5,"theme":"求职跟进","goal":"本周验收 · 能沿版本对应的代码路径讲清一次请求","deliver":"私有求职记录","tasks":[{"id":"D96t1","title":"P0 · 求职跟进","lite":"针对近期岗位写一段推理并行方案，更新投递结果","pro":"本周 P1 · 画出 TP 和 PP 通信。P2 · 训练知识最多 4 小时。可选，不影响推进。"}]},
  {"id":"D97","n":97,"week":14,"date":"2027-03-20","wd":"周六","machine":"work","hours":3.5,"theme":"并行策略","goal":"本周验收 · 能沿版本对应的代码路径讲清一次请求","deliver":"notes/parallel.md","tasks":[{"id":"D97t1","title":"P0 · 并行策略","lite":"画两卡 TP 与 PP 示意图，解释通信发生在哪里，不要求真机","pro":"本周 P1 · 画出 TP 和 PP 通信。P2 · 训练知识最多 4 小时。可选，不影响推进。"}]},
  {"id":"D98","n":98,"week":14,"date":"2027-03-21","wd":"周日","machine":"work","hours":2,"theme":"生命周期图","goal":"本周验收 · 能沿版本对应的代码路径讲清一次请求","deliver":"figures/lifecycle.svg","tasks":[{"id":"D98t1","title":"P0 · 生命周期图","lite":"把接口、调度、缓存、执行与响应连成一张可讲解的图","pro":"本周 P1 · 画出 TP 和 PP 通信。P2 · 训练知识最多 4 小时。可选，不影响推进。"}]},
  {"id":"D99","n":99,"week":15,"date":"2027-03-22","wd":"周一","machine":"work","hours":1.5,"theme":"口述项目","goal":"本周验收 · 能用三分钟和十分钟讲清同一项目","deliver":"私有录音","tasks":[{"id":"D99t1","title":"P0 · 口述项目","lite":"录三分钟项目讲解，检查每个数字的原始出处","pro":"本周 P1 · 每次面试后一天内复盘。P2 · 练习 Python 高频题。可选，不影响推进。"}]},
  {"id":"D100","n":100,"week":15,"date":"2027-03-23","wd":"周二","machine":"work","hours":1.5,"theme":"原理自测","goal":"本周验收 · 能用三分钟和十分钟讲清同一项目","deliver":"notes/interview.md","tasks":[{"id":"D100t1","title":"P0 · 原理自测","lite":"闭卷推导 KV 容量并解释 prefill 与 decode 的瓶颈","pro":"本周 P1 · 每次面试后一天内复盘。P2 · 练习 Python 高频题。可选，不影响推进。"}]},
  {"id":"D101","n":101,"week":15,"date":"2027-03-24","wd":"周三","machine":"work","hours":1.5,"theme":"编程练习","goal":"本周验收 · 能用三分钟和十分钟讲清同一项目","deliver":"lab/pool.py","tasks":[{"id":"D101t1","title":"P0 · 编程练习","lite":"独立实现有限并发请求池，测试异常与取消","pro":"本周 P1 · 每次面试后一天内复盘。P2 · 练习 Python 高频题。可选，不影响推进。"}]},
  {"id":"D102","n":102,"week":15,"date":"2027-03-25","wd":"周四","machine":"work","hours":1.5,"theme":"系统设计","goal":"本周验收 · 能用三分钟和十分钟讲清同一项目","deliver":"notes/interview.md","tasks":[{"id":"D102t1","title":"P0 · 系统设计","lite":"画出入口、限流、排队、推理和监控链路，说明过载策略","pro":"本周 P1 · 每次面试后一天内复盘。P2 · 练习 Python 高频题。可选，不影响推进。"}]},
  {"id":"D103","n":103,"week":15,"date":"2027-03-26","wd":"周五","machine":"work","hours":1.5,"theme":"简历核对","goal":"本周验收 · 能用三分钟和十分钟讲清同一项目","deliver":"私有简历","tasks":[{"id":"D103t1","title":"P0 · 简历核对","lite":"逐条核对岗位要求与项目证据，继续定向申请","pro":"本周 P1 · 每次面试后一天内复盘。P2 · 练习 Python 高频题。可选，不影响推进。"}]},
  {"id":"D104","n":104,"week":15,"date":"2027-03-27","wd":"周六","machine":"work","hours":3.5,"theme":"模拟面试","goal":"本周验收 · 能用三分钟和十分钟讲清同一项目","deliver":"私有面试记录","tasks":[{"id":"D104t1","title":"P0 · 模拟面试","lite":"计时进行一次十分钟项目深挖，记录三个追问","pro":"本周 P1 · 每次面试后一天内复盘。P2 · 练习 Python 高频题。可选，不影响推进。"}]},
  {"id":"D105","n":105,"week":15,"date":"2027-03-28","wd":"周日","machine":"work","hours":2,"theme":"针对性补漏","goal":"本周验收 · 能用三分钟和十分钟讲清同一项目","deliver":"私有面试记录","tasks":[{"id":"D105t1","title":"P0 · 针对性补漏","lite":"选择最薄弱的追问，用真实例子重新回答","pro":"本周 P1 · 每次面试后一天内复盘。P2 · 练习 Python 高频题。可选，不影响推进。"}]},
  {"id":"D106","n":106,"week":16,"date":"2027-03-29","wd":"周一","machine":"work","hours":1.5,"theme":"数据审计","goal":"本周验收 · 可从文档重建项目并展示真实数据，明确下一步","deliver":"experiments/index.md","tasks":[{"id":"D106t1","title":"P0 · 数据审计","lite":"从两张图反查实验记录、CSV 和版本，移除无来源结论","pro":"本周 P1 · 持续定向申请。P2 · 补充复现视频。可选，不影响推进。"}]},
  {"id":"D107","n":107,"week":16,"date":"2027-03-30","wd":"周二","machine":"work","hours":1.5,"theme":"复现检查","goal":"本周验收 · 可从文档重建项目并展示真实数据，明确下一步","deliver":"deploy/README.md","tasks":[{"id":"D107t1","title":"P0 · 复现检查","lite":"用独立环境照说明复现一个最小例子并记录偏差","pro":"本周 P1 · 持续定向申请。P2 · 补充复现视频。可选，不影响推进。"}]},
  {"id":"D108","n":108,"week":16,"date":"2027-03-31","wd":"周三","machine":"work","hours":1.5,"theme":"项目定稿","goal":"本周验收 · 可从文档重建项目并展示真实数据，明确下一步","deliver":"README.md","tasks":[{"id":"D108t1","title":"P0 · 项目定稿","lite":"将约束、实测结果、失败边界与复现入口放在 README 前部","pro":"本周 P1 · 持续定向申请。P2 · 补充复现视频。可选，不影响推进。"}]},
  {"id":"D109","n":109,"week":16,"date":"2027-04-01","wd":"周四","machine":"work","hours":1.5,"theme":"材料定稿","goal":"本周验收 · 可从文档重建项目并展示真实数据，明确下一步","deliver":"私有简历","tasks":[{"id":"D109t1","title":"P0 · 材料定稿","lite":"核对个人信息和项目职责，标明模拟演练与实际经历","pro":"本周 P1 · 持续定向申请。P2 · 补充复现视频。可选，不影响推进。"}]},
  {"id":"D110","n":110,"week":16,"date":"2027-04-02","wd":"周五","machine":"work","hours":1.5,"theme":"投递与回访","goal":"本周验收 · 可从文档重建项目并展示真实数据，明确下一步","deliver":"私有投递记录","tasks":[{"id":"D110t1","title":"P0 · 投递与回访","lite":"按岗位匹配度跟进申请，标记下一次联系日期","pro":"本周 P1 · 持续定向申请。P2 · 补充复现视频。可选，不影响推进。"}]},
  {"id":"D111","n":111,"week":16,"date":"2027-04-03","wd":"周六","machine":"work","hours":3.5,"theme":"技术补漏","goal":"本周验收 · 可从文档重建项目并展示真实数据，明确下一步","deliver":"私有复盘","tasks":[{"id":"D111t1","title":"P0 · 技术补漏","lite":"针对反馈最多的一个问题完成一次最小验证或代码练习","pro":"本周 P1 · 持续定向申请。P2 · 补充复现视频。可选，不影响推进。"}]},
  {"id":"D112","n":112,"week":16,"date":"2027-04-04","wd":"周日","machine":"work","hours":2,"theme":"四个月总结","goal":"本周验收 · 可从文档重建项目并展示真实数据，明确下一步","deliver":"notes/weekly/W16.md","tasks":[{"id":"D112t1","title":"P0 · 四个月总结","lite":"统计可复现成果、申请反馈与剩余风险，排定缓冲期的两件事","pro":"本周 P1 · 持续定向申请。P2 · 补充复现视频。可选，不影响推进。"}]}
];
const WEEK_META = {
  "1":{"tag":"W1","title":"Linux 与双机环境","range":"12/14–12/20","goal":"两台机器的环境报告可读，无卡返回 0，有卡记录型号与空闲显存"},
  "2":{"tag":"W2","title":"Python 与首个模型","range":"12/21–12/27","goal":"用 curl 看见流式输出，保存一次真实模型请求和显存记录"},
  "3":{"tag":"W3","title":"Docker 与交付","range":"12/28–01/03","goal":"一条命令启动 mock，容器内验证 GPU 可见"},
  "4":{"tag":"W4","title":"Transformer 与显存","range":"01/04–01/10","goal":"手算真实模型 KV 用量，能解释理论值和进程显存差异"},
  "5":{"tag":"W5","title":"vLLM 部署","range":"01/11–01/17","goal":"收到一条真实流式响应，记录版本和可运行参数"},
  "6":{"tag":"W6","title":"异步压测","range":"01/18–01/24","goal":"一次命令采集逐请求数据，能重算 TTFT、TPOT 和吞吐"},
  "7":{"tag":"W7","title":"部署方案与量化","range":"01/25–01/31","goal":"完成 E1、E2 或记录可复现的资源边界"},
  "8":{"tag":"W8","title":"调优与首批投递","range":"02/01–02/07","goal":"交付两张曲线和简历初版，开始小批投递"},
  "9":{"tag":"W9","title":"前缀复用与场景选型","range":"02/08–02/14","goal":"给出在线、离线配置及适用边界"},
  "10":{"tag":"W10","title":"网关与可靠性","range":"02/15–02/21","goal":"可转发流式请求，能解释超时、拒绝和取消"},
  "11":{"tag":"W11","title":"Prometheus 与 Grafana","range":"02/22–02/28","goal":"能从面板区分等待和推理慢"},
  "12":{"tag":"W12","title":"Kubernetes 与回滚","range":"03/01–03/07","goal":"在 CPU kind 上跑 mock，验证探针和回滚"},
  "13":{"tag":"W13","title":"性能分析与复测","range":"03/08–03/14","goal":"一份含证据和局限的性能定位报告"},
  "14":{"tag":"W14","title":"源码与并行推理","range":"03/15–03/21","goal":"能沿版本对应的代码路径讲清一次请求"},
  "15":{"tag":"W15","title":"项目深挖与模拟面试","range":"03/22–03/28","goal":"能用三分钟和十分钟讲清同一项目"},
  "16":{"tag":"W16","title":"定稿与面试迭代","range":"03/29–04/04","goal":"可从文档重建项目并展示真实数据，明确下一步"}
};
const KNOW_DETAIL = {
  "M0-1": {
    "what": "Linux 把文件组织在以 / 为根的目录树中。文件权限决定哪些用户可以读取、修改和执行它。",
    "why": "从 Windows 切到 Ubuntu，最常见的问题是找错路径或当前身份没有访问权限。",
    "items": [
      {
        "h": "三个路标",
        "p": "/ 是根目录，~ 是当前用户的家目录，. 是当前位置。pwd 可以回答“我现在在哪”。"
      },
      {
        "h": "从 Windows 找文件",
        "p": "D:\\infra\\notes 在 WSL 里通常写作 /mnt/d/infra/notes。路径中有空格时加双引号。"
      },
      {
        "h": "理解 644",
        "p": "三组数字分别对应属主、同组和其他用户。读为 4，写为 2，执行为 1。644 允许属主读写，其他人只读。"
      }
    ],
    "cmds": [
      "pwd",
      "ls -la ~",
      "ls -la /mnt/d/infra"
    ],
    "done": [
      "能解释为什么相对路径换一个目录就找不到了"
    ]
  },
  "M0-5": {
    "what": "Shell 按顺序解释命令。Bash 是一种常见的 Shell。把几条检查命令保存在文件里，就能反复运行。",
    "why": "两台机器用相同的自检脚本，更容易区分依赖差异和程序错误。",
    "items": [
      {
        "h": "读懂 bash",
        "p": "bash lab/env-check.sh 表示让 Bash 解释这个脚本。bash -n 只检查语法。运行前先确认来源和文件内容。"
      },
      {
        "h": "读懂退出码",
        "p": "echo $? 显示紧挨着的上一条命令的状态。0 通常表示命令执行成功。中间再运行 ls 就会改成 ls 的状态。"
      },
      {
        "h": "无 GPU 也能通过",
        "p": "脚本的任务是报告环境。看到 GPU 为 none 说明找不到显卡查询工具，并不影响无卡课程。"
      }
    ],
    "cmds": [
      "bash -n lab/env-check.sh",
      "bash lab/env-check.sh",
      "echo $?"
    ],
    "done": [
      "能区分脚本执行成功与环境满足 GPU 需求"
    ]
  },
  "M0-6": {
    "what": "仓库是带版本历史的项目目录。每个工作副本都有自己的文件、分支和未提交改动。",
    "why": "D 盘和 WSL 是两份独立的实验代码。改动一份，另一份不会自动改变。",
    "items": [
      {
        "h": "先看位置",
        "p": "D:\\infra 放学习笔记；D:\\infra-lab 是实验仓库的 Windows 副本。Ubuntu 中的 /mnt/d/infra-lab 指向这个 D 盘目录，~/ai-infra-lab 则是另一份。"
      },
      {
        "h": "读状态",
        "p": "git -C 指定在哪个目录查询。status -sb 会先显示分支；M 表示修改，?? 表示未跟踪。看见改动先保留，不要重置。"
      },
      {
        "h": "怎样同步",
        "p": "commit 只记录在本地。推送到同一远端再由另一台拉取，才能传递变更。先查看差异，选择需要的文件提交，不要把私有笔记一起上传。"
      }
    ],
    "cmds": [
      "git -C ~/ai-infra-lab status -sb",
      "git -C ~/ai-infra-lab log -1 --oneline"
    ],
    "done": [
      "能解释两个实验目录为何可能不同步"
    ]
  },
  "M0-2": {
    "what": "Linux 里「服务」就是一个在后台跑的进程。排查任何服务问题，都是同一个四步：起服务 → 查端口 → 看日志 → 停服务。",
    "why": "后面 Docker、vLLM、K8s 全是这一套，只是换了工具。",
    "items": [
      {
        "h": "进程状态 R / S / D / Z",
        "p": "R 正在跑；S 在等（最常见，别以为它卡了）；D 不可中断睡眠，通常在等磁盘 IO，杀不掉；Z 僵尸，父进程没回收它。"
      },
      {
        "h": "LISTEN 与 TIME_WAIT",
        "p": "ss 里 LISTEN 才是真有程序在占用端口；TIME_WAIT 是连接关闭后的残留，进程已经没了。看到 TIME_WAIT 不代表没杀掉。"
      },
      {
        "h": "kill 与 kill -9",
        "p": "kill PID 发 SIGTERM，让对方体面退出（有机会存盘）；kill -9 PID 是强杀，不给机会。先用前者。"
      },
      {
        "h": "查端口：ss -lntp",
        "p": "l 只看监听、n 不做域名解析、t 只看 TCP、p 显示进程名。ss -lntp \"sport = :8000\" 就是「谁占了 8000」。"
      }
    ],
    "cmds": [
      "python3 -m http.server 8000 &   # 后台起个服务",
      "ss -lntp \"sport = :8000\"         # 谁在监听",
      "curl -v http://127.0.0.1:8000/  # 通不通",
      "kill %1                         # 停掉它",
      "ps -eo pid,stat,%cpu,cmd --sort=-%mem | head  # 谁最吃内存"
    ],
    "done": [
      "能不看笔记走完「起→查端口→curl→停」",
      "能解释 kill -9 后端口还在是 TIME_WAIT",
      "看到进程状态能说出它在干嘛"
    ]
  },
  "M0-3": {
    "what": "「服务起来了但外面访问不到」只有三种原因：绑错了地址、防火墙拦了、端口没映射到外面。",
    "why": "这是排障里出现频率最高的一类，也是面试常问。",
    "items": [
      {
        "h": "127.0.0.1 与 0.0.0.0",
        "p": "127.0.0.1 只监听本机回环，外面的机器连不上；0.0.0.0 监听所有网卡，同网段都能访问。绑回环是安全默认，但也最容易造成「我明明起了服务」。"
      },
      {
        "h": "端口映射",
        "p": "容器里跑的服务，不加 -p 8080:80 就只能在容器内部访问；WSL 和 Windows 之间也隔着一层网络。"
      },
      {
        "h": "curl -v 的三段",
        "p": "输出里能看出：DNS 解析（Trying…）、TCP 连接（Connected）、HTTP 请求响应（> GET / … < HTTP/1.1 200）。卡在哪一段，问题就在哪一层。"
      },
      {
        "h": "nc -zv 只测端口",
        "p": "想知道端口通不通、不要内容的时候用它，比 curl 更直接。"
      }
    ],
    "cmds": [
      "python3 -m http.server 8000 --bind 0.0.0.0",
      "ss -lntp \"sport = :8000\"",
      "hostname -I        # 本机 IP",
      "nc -zv 127.0.0.1 8000",
      "curl -v http://127.0.0.1:8000/ 2>&1 | head -20"
    ],
    "done": [
      "能背出三种原因并各配一条验证命令",
      "能解释 ss 输出里 127.0.0.1:8000 和 0.0.0.0:8000 的差别",
      "看到 curl -v 卡住能判断是 DNS 还是 TCP"
    ]
  },
  "M0-4": {
    "what": "排障时先固定现象，再提出可验证的原因。每次只改变一个条件。",
    "why": "同一个无法访问的现象，可能是进程未启动、端口冲突、资源限制或路径错误。",
    "items": [
      {
        "h": "端口",
        "p": "先看是否有 LISTEN，再检查 PID 与程序归属。TIME_WAIT 描述连接，不能据此认定有进程还在监听。"
      },
      {
        "h": "内存",
        "p": "容器被系统终止和模型申请显存失败需要不同证据。检查限制、事件、日志及显存余量。"
      },
      {
        "h": "磁盘",
        "p": "df 看文件系统可用量，du 看目录占用。练习只读检查，不要往系统盘写满数据。"
      }
    ],
    "cmds": [
      "ss -lntp",
      "df -h /",
      "free -h"
    ],
    "done": [
      "能说出一个假设以及什么结果能排除它"
    ]
  },
  "M0-7": {
    "what": "虚拟环境给项目单独的 Python 包目录。类型注解帮助阅读参数，dataclass 帮你组织结构固定的数据。",
    "why": "工作机使用基础依赖，vLLM 有单独的 GPU 依赖。分环境能避免互相改变版本。",
    "items": [
      {
        "h": "举个例子",
        "p": "终端显示 (.venv) 时，仍可以用 sys.executable 确认解释器的真实路径。pip freeze 只记录此环境已安装的版本。"
      }
    ],
    "cmds": [
      "python -c \"import sys; print(sys.executable)\"",
      "python -m pip check"
    ],
    "done": [
      "能确认包安装在哪个环境并复现版本。"
    ]
  },
  "M0-8": {
    "what": "asyncio 是「单线程里同时等很多件事」。一个协程在等网络时会让出控制权，让别的协程先跑，所以 20 个请求不会变成 20 倍时间。",
    "why": "压测脚本必须能并发，否则你测的是「串行速度」，不是服务能力。",
    "items": [
      {
        "h": "time.sleep 会把整个程序卡住",
        "p": "它阻塞的是线程，而事件循环就在这个线程里，所以所有协程一起停。协程里必须用 await asyncio.sleep()。"
      },
      {
        "h": "gather 并发",
        "p": "await asyncio.gather(*tasks) 同时跑一批，总耗时约等于最慢的那一个，而不是全部相加。"
      },
      {
        "h": "Semaphore 限流",
        "p": "asyncio.Semaphore(5) 保证最多 5 个同时在跑。压测要「并发 8」就是这个意思，不是一次性发 8 个就完事。"
      }
    ],
    "cmds": [
      "# 20 个各睡 0.5s 的协程",
      "await asyncio.gather(*[work() for _ in range(20)])  # 总耗时 ≈0.5s"
    ],
    "done": [
      "能解释为什么并发 20 个总耗时接近单次",
      "知道协程里不能写 time.sleep",
      "能用 Semaphore 把并发钉在固定值"
    ]
  },
  "M0-9": {
    "what": "HTTP 是客户端和服务端说话的方式：请求（方法 + 路径 + 头 + 体）→ 响应（状态码 + 头 + 体）。推理服务的特殊之处是**流式返回**。",
    "why": "压测、调试、写接口都在这层。",
    "items": [
      {
        "h": "状态码四段",
        "p": "2xx 成功；3xx 重定向；4xx 你错了（400 参数错、401 没登录、403 没权限、404 没有、429 被限流）；5xx 服务端错了（500 崩了、502 上游返回非法、503 暂时不可用）。"
      },
      {
        "h": "SSE 流式",
        "p": "服务器不一次性返回完整答案，而是每隔几毫秒推一小段（text/event-stream）。用户先看到第一个字，这就是 TTFT（首 token 时间）的由来。"
      },
      {
        "h": "健康检查接口",
        "p": "/health 只回答「我还活着、版本是多少」，不返回业务数据；/metrics 给监控系统抓数字。"
      }
    ],
    "cmds": [
      "curl -v http://127.0.0.1:8000/health",
      "curl -N http://127.0.0.1:8000/v1/chat/completions  # -N 不缓冲，能看流式"
    ],
    "done": [
      "能把 200/400/401/403/404/429/500/502/503 各对上一个故障",
      "能解释 SSE 和一次性返回的区别",
      "知道 /health 该放什么、不该放什么"
    ]
  },
  "M0-10": {
    "what": "WSL 让你在 Windows 里使用 Linux 命令和软件。它在 Windows 里的入口可以是 Ubuntu 应用，也可以是 PowerShell 中的 wsl 命令。",
    "why": "工作机用于开发，家用机用于测量 GPU。它们的 Ubuntu 版本、驱动和空闲内存可以不同。",
    "items": [
      {
        "h": "怎样区分窗口",
        "p": "PS C:\\…> 通常是 PowerShell，用户名后带 $ 的通常是 Linux 终端。PowerShell 里用 wsl -l -v，Linux 里用 uname -r。"
      },
      {
        "h": "怎么看列表",
        "p": "NAME 是发行版名字，STATE 是当前是否运行。Stopped 只表示系统尚未启动。VERSION 的 2 指 WSL 2，和 Ubuntu 的版本号不同。"
      },
      {
        "h": "GPU 从哪来",
        "p": "WSL 2 通过 Windows 驱动使用 GPU。家用机先比较两端 nvidia-smi 的输出。无 GPU 的工作电脑可以正常做 Python 和网络练习。"
      }
    ],
    "cmds": [
      "wsl -l -v  # PowerShell",
      "uname -r  # Ubuntu",
      "nvidia-smi  # 仅有卡机器"
    ],
    "done": [
      "能从列表找到 Ubuntu，并分别解释 24.04、Stopped、2"
    ]
  },
  "M1-1": {
    "what": "HTTP 就是「发一个请求，收一个响应」。推理服务特殊在：响应不是一次给完，是一直流着给。",
    "why": "你的服务一上线，所有问题都会以状态码的形式出现；看不懂状态码，就只能瞎猜。",
    "items": [
      {
        "h": "状态码分两段记",
        "p": "4xx 是**调用方的错**（400 参数不对、401 没登录、403 没权限、404 路径不对、429 被限流）；5xx 是**服务端的错**（500 代码崩了、502 上游返回了非法内容、503 服务暂时不可用）。"
      },
      {
        "h": "keep-alive 为什么重要",
        "p": "不加它，每个请求都要重新 TCP 握手；加了之后一条连接跑多个请求。压测时它直接影响你测出来的 QPS。"
      },
      {
        "h": "Content-Type 决定怎么解析",
        "p": "application/json 是普通 JSON；text/event-stream 是 SSE 流式。看到流式接口返回一堆乱码，先看这个头。"
      },
      {
        "h": "502 与 503 的区别",
        "p": "502 是「我背后的服务给了我一个我看不懂的东西」（通常它挂了）；503 是「我自己现在不接客」（过载/维护）。"
      }
    ],
    "cmds": [
      "curl -v http://127.0.0.1:8000/health    # 看完整请求与响应",
      "curl -I http://127.0.0.1:8000/           # 只看响应头",
      "curl -N http://.../v1/chat/completions    # -N 不缓冲，能看流式"
    ],
    "done": [
      "能把 9 个常见状态码各对上一个故障",
      "看到 502 知道先查上游、看到 503 知道是容量问题",
      "能说出 keep-alive 对压测数字的影响"
    ]
  },
  "M1-2": {
    "what": "Docker 把「程序 + 它需要的所有东西」打包成一个镜像，跑到哪台机器都一样。镜像 = 只读模板，容器 = 它跑起来的一个实例。",
    "why": "「我这能跑你那不能跑」的终结者；也是后面 K8s 的基础。",
    "items": [
      {
        "h": "镜像分层，层是只读的",
        "p": "每一条 Dockerfile 指令产生一层，层可以复用。容器在最上面叠一个可写层，删容器时这个可写层一起没了。"
      },
      {
        "h": "-p 8080:80 谁在前谁在后",
        "p": "**宿主端口:容器端口**。写反了就是「容器里 8080，你在外面 80 找不到」。"
      },
      {
        "h": "-v 卷：数据活过容器",
        "p": "把宿主目录挂进容器，数据实际存在宿主上，容器删了数据还在。这就是「容器无状态、数据外置」。"
      },
      {
        "h": "三条最常用的命令",
        "p": "docker ps -a 看所有容器（包括死的）；docker logs -f 跟踪日志；docker exec -it 容器 bash 进去看。"
      }
    ],
    "cmds": [
      "docker run -d --name web -p 8080:80 nginx",
      "docker ps -a",
      "docker logs -f web",
      "docker exec -it web bash",
      "docker rm -f web"
    ],
    "done": [
      "能解释容器删了数据为什么还在",
      "能说出 -p 两边各是什么",
      "能进容器里看文件、看环境变量"
    ]
  },
  "M1-3": {
    "what": "Dockerfile 是「怎么造这个镜像」的菜谱。写的顺序决定了构建快不快、镜像大不大。",
    "why": "镜像 2GB 还是 200MB，决定了你部署时是等十分钟还是十秒。",
    "items": [
      {
        "h": "层缓存：改了哪层，后面全重来",
        "p": "所以顺序是「先 COPY requirements.txt → RUN pip install → 最后 COPY 代码」。改代码不会触发重装依赖；反过来写，每次改一行代码都要重装一遍依赖。"
      },
      {
        "h": "多阶段构建",
        "p": "第一阶段装编译器和依赖，第二阶段只把产物拷过来。运行镜像里不保留构建工具，体积能砍掉一大半。"
      },
      {
        "h": ".dockerignore",
        "p": "把 .git、.venv、node_modules 排除掉，否则它们会被打进构建上下文，又慢又大。"
      },
      {
        "h": "slim 基础镜像",
        "p": "python:3.11 有 1GB，python:3.11-slim 只有 150MB 左右，够用就用 slim。"
      }
    ],
    "cmds": [
      "docker build -t myapp:0.1 .",
      "docker images",
      "docker history myapp:0.1   # 看每层多大，找肥肉",
      "docker run --rm myapp:0.1"
    ],
    "done": [
      "能解释为什么先 COPY requirements 再 COPY 代码",
      "能解释构建前后体积变化",
      "能说出多阶段构建省掉的是什么"
    ]
  },
  "M1-4": {
    "what": "Compose 用一个 yaml 描述「这条服务要起几个容器、它们怎么连」。一条命令全起，一条命令全停。",
    "why": "你不可能每次都手敲三条 docker run 还要记端口。",
    "items": [
      {
        "h": "services 就是一个个容器",
        "p": "每个 service 有自己的镜像、端口、环境变量、挂载。它们默认在同一个网络里，可以用服务名互相访问。"
      },
      {
        "h": "healthcheck 探的是「能不能用」",
        "p": "进程活着不等于服务能用。healthcheck 会真的去请求 /health，失败几次就标记 unhealthy。"
      },
      {
        "h": "环境变量注入配置",
        "p": "把密钥、地址写进 environment，而不是硬编码进镜像——镜像可以公开，配置不行。"
      },
      {
        "h": "nginx 反代的作用",
        "p": "对外只暴露 nginx 一个端口，后端服务随便换；TLS、限流、灰度也都在这一层做。"
      }
    ],
    "cmds": [
      "docker compose up -d",
      "docker compose ps",
      "docker compose logs -f",
      "docker compose down"
    ],
    "done": [
      "一条命令起全栈",
      "能解释 healthcheck 和「进程存活」的区别",
      "能说出为什么前面要放一层 nginx"
    ]
  },
  "M1-5": {
    "what": "容器默认看不到显卡。要让容器用上 GPU，得让 Docker 认识 nvidia runtime，并在启动时声明 --gpus all。",
    "why": "运行 GPU 容器前先验证设备是否可见。",
    "items": [
      {
        "h": "链路：宿主驱动 → nvidia-container-toolkit → 容器",
        "p": "容器里**不需要**再装 NVIDIA 驱动，它用的是宿主的内核驱动，toolkit 只负责把设备挂进去。"
      },
      {
        "h": "nvidia-ctk runtime configure",
        "p": "这条命令把 nvidia runtime 写进 /etc/docker/daemon.json，然后重启 docker 才生效。"
      },
      {
        "h": "报错先查上游",
        "p": "容器里 nvidia-smi 失败，第一件事是在宿主（WSL）里跑一次 nvidia-smi。宿主都不行，容器里永远不行。"
      },
      {
        "h": "--gpus all 与 --runtime=nvidia",
        "p": "新版 Docker 用 --gpus all 就够了；老写法是 --runtime=nvidia -e NVIDIA_VISIBLE_DEVICES=all。"
      }
    ],
    "cmds": [
      "nvidia-smi                                    # 先确认宿主有卡",
      "nvidia-ctk runtime configure --runtime=docker",
      "sudo systemctl restart docker                # WSL 里用 sudo service docker restart",
      "docker run --rm --gpus all nvidia/cuda:12.4.0-base-ubuntu22.04 nvidia-smi"
    ],
    "done": [
      "容器内 nvidia-smi 能看到 3060",
      "能说出「容器里不用装驱动」的原因",
      "报错时知道先查宿主"
    ]
  },
  "M1-6": {
    "what": "把镜像导出成一个 tar 文件，拷到没有网络的机器上再导入。这是给客户内网交付的标准动作。",
    "why": "客户现场往往没有外网，pip/docker pull 全不通。",
    "items": [
      {
        "h": "save 与 export 不是一回事",
        "p": "docker save 保留镜像的层和元数据，能用 load 还原成镜像；docker export 只导出容器的文件系统，**不能**直接 load 成镜像。交付一律用 save。"
      },
      {
        "h": "瘦身三手",
        "p": "换 slim 基础镜像、把多条 RUN 合并成一条（少一层）、装完立刻清 apt/pip 缓存。"
      },
      {
        "h": "标准交付五步",
        "p": "build → save 成 tar → 校验 md5 → 拷进内网 → load → run 验证。少一步现场就可能翻车。"
      }
    ],
    "cmds": [
      "docker save -o app.tar myapp:0.1",
      "md5sum app.tar",
      "docker load -i app.tar",
      "docker run --rm myapp:0.1"
    ],
    "done": [
      "能说出 save 和 export 的区别",
      "能把镜像体积再降 20%",
      "能写出内网交付的五步清单"
    ]
  },
  "M1-7": {
    "what": "4B 表示大约 40 亿个参数。Q4 描述权重的低位宽表示，两者分别回答有多少参数、怎样存它们。",
    "why": "显存还需要容纳缓存、运行时和工作区。",
    "items": [
      {
        "h": "举个例子",
        "p": "40 亿参数若每个用 2 字节，单权重约 8 GB。若理想化为 4 位约 2 GB，实际还要加缩放参数和高精度部分。"
      }
    ],
    "cmds": [
      "ollama show qwen3:4b",
      "ollama ps"
    ],
    "done": [
      "能依据实际加载信息区分全卡运行与 CPU 卸载。"
    ]
  },
  "M1-8": {
    "what": "tcpdump 把网卡上真实流动的包打印出来。抓一次请求，能亲眼看到 TCP 三次握手和 HTTP 报文。",
    "why": "当 curl 报错但看不出原因时，抓包是最后也最硬的证据。",
    "items": [
      {
        "h": "三次握手",
        "p": "客户端 SYN → 服务端 SYN-ACK → 客户端 ACK。抓包里看到这三个包，说明链路是通的，问题在应用层。"
      },
      {
        "h": "-i any -A port 8000",
        "p": "-i any 抓所有网卡，-A 用 ASCII 打印 payload（能看到 GET / HTTP/1.1）。"
      },
      {
        "h": "keep-alive 下只握手一次",
        "p": "同一条连接上第二个请求不再握手，这也是为什么它更省。"
      }
    ],
    "cmds": [
      "sudo tcpdump -i any -A port 8000",
      "sudo tcpdump -i any -c 20 port 8000   # 抓 20 个包就停"
    ],
    "done": [
      "能从抓包里认出握手三步",
      "能解释为什么第二个请求没有握手",
      "知道抓包要在「服务端」还是「客户端」抓"
    ]
  },
  "M2-1": {
    "what": "Transformer 将文本拆成 token，再把每个 token 变成向量。注意力层让当前位置参考相关的历史信息。",
    "why": "理解张量维度后，才能解释为什么长输入会增加计算和缓存。",
    "items": [
      {
        "h": "举个例子",
        "p": "读到“小猫喝完水，它…”时，当前的查询 Q 可以与“小猫”等位置的键 K 匹配，再加权取回对应的值 V。"
      }
    ],
    "cmds": [
      "scores = (q @ k.transpose(-1,-2)) / (q.size(-1)**0.5)",
      "# 自回归场景在 softmax 前还要遮住未来位置"
    ],
    "done": [
      "能说明 Q、K、V 的用途和掩码的作用。"
    ]
  },
  "M2-2": {
    "what": "KV cache 是把已经算过的 Key 和 Value 存起来，后面每生成一个 token 直接拿来用，不用把前面的上下文重算一遍。",
    "why": "没有它，生成 1000 个 token 要把前 999 个重算 999 次，慢到不可用。",
    "items": [
      {
        "h": "为什么只缓存 K 和 V",
        "p": "Q 是当前 token 自己的，用完就丢；K/V 是历史 token 的，后面每个新 token 都要和它们算 attention，所以要留。"
      },
      {
        "h": "缓存随上下文线性增长",
        "p": "序列越长、batch 越大，KV cache 越大。它经常比模型权重还占显存——这就是 6GB 卡最痛的地方。"
      },
      {
        "h": "prefill 和 decode 都要用它",
        "p": "prefill 阶段一次性把输入的 KV 全算出来存好；decode 阶段每步追加一份。"
      }
    ],
    "cmds": [
      "# 白纸推导即可，公式见 M2-3"
    ],
    "done": [
      "能解释为什么只缓存 K/V",
      "能说出 KV cache 什么时候会成为瓶颈"
    ]
  },
  "M2-3": {
    "what": "KV 字节数 = 2 × 层数 × KV 头数 × 头维度 × 活跃 token 总数 × 元素字节数。",
    "why": "能解释为什么 GQA 要用 KV 头数。",
    "items": [
      {
        "h": "Qwen3-4B",
        "p": "36 层，8 个 KV 头，头维 128。缓存为 16 位时每 token 占 144 KiB。"
      },
      {
        "h": "边界",
        "p": "不含块对齐、权重、工作区。共享前缀需去重。"
      }
    ],
    "cmds": [
      "2 * 36 * 8 * 128 * 2048 * 2 / 1024**2  # 288 MiB"
    ],
    "done": [
      "能解释为什么 GQA 要用 KV 头数。"
    ]
  },
  "M2-4": {
    "what": "prefill 处理输入，decode 逐步生成。",
    "why": "能结合批量和上下文解释瓶颈。",
    "items": [
      {
        "h": "常见情况",
        "p": "长输入 prefill 更易受算力限制，小批量 decode 常受带宽限制。实际还需检查调度、排队与批量。"
      }
    ],
    "cmds": [
      "# 对齐 TTFT、TPOT、等待请求和批量"
    ],
    "done": [
      "能结合批量和上下文解释瓶颈。"
    ]
  },
  "M2-5": {
    "what": "一条序列的上下文包括输入模板、用户内容和已生成内容。多个活跃序列都需要缓存。",
    "why": "输入过长会超出模型长度上限，同时活跃的序列太多又可能耗尽显存。",
    "items": [
      {
        "h": "举个例子",
        "p": "如果模板加输入有 1800 个 token，最多再生成 256 个，就会超过 2048。可以缩短输入或预留更少输出。"
      }
    ],
    "cmds": [
      "1800 + 256 = 2056 > 2048"
    ],
    "done": [
      "能分别判断单请求过长和总体缓存压力。"
    ]
  },
  "M2-6": {
    "what": "用模型配置估算容量，再看启动日志与实测。",
    "why": "能区分总显存和 KV 理论用量。",
    "items": [
      {
        "h": "满长情形",
        "p": "8 条无共享序列各 4096 token，16 位 KV 共 4.5 GiB。调度上限不代表这些序列都常驻。"
      }
    ],
    "cmds": [
      "2 * 36 * 8 * 128 * 4096 * 8 * 2 / 1024**3  # 4.5 GiB"
    ],
    "done": [
      "能区分总显存和 KV 理论用量。"
    ]
  },
  "M2-7": {
    "what": "MQA（多查询）和 GQA（分组查询）让多个 Query 头共享同一组 K/V，从而把 KV cache 按倍数砍小。",
    "why": "这是现代模型能支持长上下文的关键设计之一，面试常问。",
    "items": [
      {
        "h": "从 MHA 到 GQA",
        "p": "MHA 每个头都有自己的 K/V；GQA 把 32 个头分成 8 组，每组共享一份 K/V，KV 直接变成 1/4。"
      },
      {
        "h": "代价是什么",
        "p": "表达能力略降，但实测质量损失很小，换来的是几倍的长上下文能力。"
      }
    ],
    "cmds": [
      "# 看模型 config：num_attention_heads 与 num_key_value_heads 的比值就是压缩倍数"
    ],
    "done": [
      "能解释 GQA 省了什么、代价是什么",
      "能从 config 看出压缩倍数"
    ]
  },
  "M3-1": {
    "what": "PagedAttention 按固定大小的块存放历史键和值，用映射表定位物理位置。",
    "why": "不同请求长度变化时，按需分配块可以减少为最大长度预留的浪费。",
    "items": [
      {
        "h": "举个例子",
        "p": "每块 4 个 token。长度 6 的请求需要两块，后一块暂时空 2 格。两块的物理地址不必连续。"
      }
    ],
    "cmds": [
      "逻辑块 0 → 物理块 5",
      "逻辑块 1 → 物理块 2"
    ],
    "done": [
      "能画出块表并说明共享块何时可释放。"
    ]
  },
  "M3-2": {
    "what": "continuous batching 是「不等整批做完就换人」：谁的请求结束了，立刻塞新请求进去，让 GPU 一直有活干。",
    "why": "静态 batch 要等最慢的那个，GPU 大量时间空转；连续批处理能把吞吐提高数倍。",
    "items": [
      {
        "h": "静态批 vs 连续批",
        "p": "静态批：8 个请求一起发、一起等，最长的结束才换下一批。连续批：每个 decode step 都重新组 batch，谁完成谁出局。"
      },
      {
        "h": "为什么对推理特别有效",
        "p": "推理的请求长度差异极大，静态批的浪费非常严重。"
      }
    ],
    "cmds": [
      "# vLLM 默认开启，观察 max-num-seqs 调整前后的吞吐变化"
    ],
    "done": [
      "能画出静态批与连续批的时间线",
      "能解释它为什么能提吞吐"
    ]
  },
  "M3-3": {
    "what": "共享前缀可复用已计算的完整 KV 块。",
    "why": "用命中统计和 TTFT 一起判断效果。",
    "items": [
      {
        "h": "对照",
        "p": "共享与独立前缀各开关一次缓存，后缀去重。差异点之前的完整块仍可能命中。"
      }
    ],
    "cmds": [
      "PREFIX_CACHE=1 bash deploy/scripts/serve.sh"
    ],
    "done": [
      "用命中统计和 TTFT 一起判断效果。"
    ]
  },
  "M3-4": {
    "what": "量化家族三条线：AWQ、GPTQ 是权重量化（给 vLLM 这类 GPU 引擎用），GGUF 是 llama.cpp 的格式（给 CPU/低显存用）。",
    "why": "选错格式，引擎直接加载不了。",
    "items": [
      {
        "h": "AWQ / GPTQ",
        "p": "都是 4bit 权重量化，AWQ 对激活值敏感通道更友好、通常质量更稳；GPTQ 生态更早更广。加载后显存约为 FP16 的 1/4。"
      },
      {
        "h": "GGUF",
        "p": "llama.cpp 生态的格式，Q4_K_M 是最常用的折中档，能在 CPU 上跑。"
      },
      {
        "h": "怎么选",
        "p": "有 GPU 且追求吞吐 → AWQ/GPTQ + vLLM；显存极小或要 CPU → GGUF + llama.cpp。"
      }
    ],
    "cmds": [
      "# 看模型仓库名后缀：-AWQ / -GPTQ / .gguf"
    ],
    "done": [
      "能说出三种格式各配什么引擎",
      "知道为什么不能混用"
    ]
  },
  "M3-5": {
    "what": "量化的三角：精度、显存、速度。省显存是确定的，质量会略降，速度不一定更快。",
    "why": "很多人以为量化一定变快，实测经常打脸。",
    "items": [
      {
        "h": "为什么不一定更快",
        "p": "4bit 要反量化回 16bit 再算，多了一步开销；只有内核优化得好（如 Marlin）才真快。"
      },
      {
        "h": "质量怎么评估",
        "p": "用固定 prompt 集对比输出，别凭感觉。明显的退化通常出现在推理、代码、长文摘要上。"
      }
    ],
    "cmds": [
      "# 固定 5 条 prompt，分别跑 fp16 / q8 / q4，记录输出与 tok/s"
    ],
    "done": [
      "能说出量化的确定收益和不确定收益",
      "能设计一组对比实验"
    ]
  },
  "M3-6": {
    "what": "OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。",
    "why": "兼容它意味着任何现成客户端都能直接接你的服务。",
    "items": [
      {
        "h": "流式的实现",
        "p": "响应头 Content-Type: text/event-stream，每条消息以 data: 开头，最后 data: [DONE]。"
      },
      {
        "h": "为什么必须支持流式",
        "p": "用户等不了十几秒才看到第一个字；流式让 TTFT 变成可感知的指标。"
      }
    ],
    "cmds": [
      "curl -N http://127.0.0.1:8000/v1/chat/completions -H \"Content-Type: application/json\" -d '{\"model\":\"x\",\"messages\":[{\"role\":\"user\",\"content\":\"hi\"}],\"stream\":true}'"
    ],
    "done": [
      "能手写一个流式请求",
      "能解释 data: 与 [DONE] 的作用"
    ]
  },
  "M3-7": {
    "what": "用相同请求对比完整部署方案。",
    "why": "能解释无法单独归因于引擎的差异。",
    "items": [
      {
        "h": "控制变量",
        "p": "记录格式、量化、版本、设备分配和实际 token 数。Ollama 用于首个基线。"
      }
    ],
    "cmds": [
      "# E1 固定负载，E2 固定引擎"
    ],
    "done": [
      "能解释无法单独归因于引擎的差异。"
    ]
  },
  "M3-8": {
    "what": "SGLang 的 RadixAttention 用基数树管理 KV 前缀，比线性 prefix cache 更能复用「部分相同」的前缀。",
    "why": "多轮对话、few-shot 场景下收益明显。",
    "items": [
      {
        "h": "和 prefix caching 的差别",
        "p": "前者只能命中完全相同的前缀，基数树可以命中公共祖先路径。"
      },
      {
        "h": "知道即可",
        "p": "这一条属于「了解」，面试能说一句「用基数树做前缀复用」就够了。"
      }
    ],
    "cmds": [
      "# 不必动手，知道概念即可"
    ],
    "done": [
      "能用一句话说清它和 prefix caching 的区别"
    ]
  },
  "M4-1": {
    "what": "分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。",
    "why": "能用原始时刻重算延迟和有效吞吐。",
    "items": [
      {
        "h": "TPOT",
        "p": "首个到最后一个 token 的耗时除以输出数减一。少于两个 token 留空。一个 SSE 事件可能包含多个 token。"
      },
      {
        "h": "达标",
        "p": "达标数除以发送总数为达成率，除以墙钟秒数为 Goodput。P99 是第 99 百分位。"
      }
    ],
    "cmds": [
      "goodput = good_requests / elapsed_seconds"
    ],
    "done": [
      "能用原始时刻重算延迟和有效吞吐。"
    ]
  },
  "M4-2": {
    "what": "压测方法学决定数据可不可信：固定输入输出长度、先预热、多轮取中位、记录环境。",
    "why": "方法错了，跑出来的数字只能自欺欺人。",
    "items": [
      {
        "h": "先预热再计时",
        "p": "第一次请求要加载模型、分配显存，必须丢掉。"
      },
      {
        "h": "固定负载",
        "p": "每次都用同样的输入 token 数和输出 token 数，否则不可比。"
      },
      {
        "h": "环境写清楚",
        "p": "插电、性能模式、驱动版本、引擎版本、并发数——少一条别人就复现不了。"
      }
    ],
    "cmds": [
      "# 每组配置跑 3 次，取中位数"
    ],
    "done": [
      "能说出至少 4 条让数据可信的规则"
    ]
  },
  "M4-3": {
    "what": "请求并发、调度上限和实际驻留 token 数分别记录。",
    "why": "能按空闲显存调整服务参数。",
    "items": [
      {
        "h": "上下文",
        "p": "输入含模板，加输出上限不得超过 max-model-len。"
      },
      {
        "h": "调度",
        "p": "max-num-seqs 限制单轮调度的序列数。gpu-memory-utilization 是引擎显存预算比例。"
      }
    ],
    "cmds": [
      "MAX_LEN=2048 MAX_SEQS=2 GPU_UTIL=0.80 bash deploy/scripts/serve.sh"
    ],
    "done": [
      "能按空闲显存调整服务参数。"
    ]
  },
  "M4-4": {
    "what": "并发是客户端同时等待结果的请求数。吞吐统计单位时间内完成的工作。",
    "why": "加并发可能让 GPU 更忙，也可能只是增加队列长度。",
    "items": [
      {
        "h": "举个例子",
        "p": "假设并发从 2 到 4，吞吐从 20 提至 21 tok/s，而首字时间从 300 变为 900 ms。若目标是首字低于 800 ms，后者就不合适。这些只是算例。"
      }
    ],
    "cmds": [
      "python3 bench/matrix.py  # E4 只看并发 1、2、4、8"
    ],
    "done": [
      "同时看吞吐、延迟和失败率，数据不够时不强求拐点。"
    ]
  },
  "M4-5": {
    "what": "显存峰值、GPU 利用率、是否降频——这三个决定你的数据是不是被硬件拖累的。",
    "why": "笔记本用电池会降频，测出来的 tok/s 直接打七折。",
    "items": [
      {
        "h": "显存峰值怎么采",
        "p": "压测期间每 1 秒 nvidia-smi --query-gpu=memory.used 采样，取最大值。"
      },
      {
        "h": "降频怎么判断",
        "p": "看 GPU 时钟和温度，或 nvidia-smi -q -d PERFORMANCE 看 throttle 原因。"
      }
    ],
    "cmds": [
      "nvidia-smi --query-gpu=memory.used,utilization.gpu,temperature.gpu,clocks.sm --format=csv -l 1"
    ],
    "done": [
      "能说出怎么证明「没有降频」"
    ]
  },
  "M4-6": {
    "what": "成本 = 卡时单价 × 耗时 / 产出 token 数，最终折算成「元 / 百万 token」。",
    "why": "业务方只关心这个数，它比 tok/s 更能说明方案好坏。",
    "items": [
      {
        "h": "换算一次就懂",
        "p": "假设云卡 3 元/小时，1 小时产出 200 万 token，那成本约 1.5 元/百万 token。"
      },
      {
        "h": "离线批处理更看这个",
        "p": "在线场景看 P99，离线场景只看总成本。"
      }
    ],
    "cmds": [
      "# 记录：卡时单价、总耗时、总产出 token"
    ],
    "done": [
      "能算出自己方案的元/百万 token"
    ]
  },
  "M5-1": {
    "what": "K8s 用几个对象描述「跑什么、跑几个、怎么访问」：Pod（最小单位）、Deployment（管副本和滚动更新）、Service（稳定入口）、ConfigMap（配置）。",
    "why": "平台岗的第一道门槛；推理服务的扩缩容也在这里。",
    "items": [
      {
        "h": "Pod 是最小调度单位",
        "p": "一个 Pod 里可以有一个或多个容器，它们共享网络和存储。"
      },
      {
        "h": "Deployment 管「要几个」",
        "p": "声明 replicas: 2，它保证一直有 2 个；挂了自动重建。"
      },
      {
        "h": "Service 解决「IP 会变」",
        "p": "Pod 重建 IP 就变，Service 给一个固定名字和虚拟 IP，内部通过它访问。"
      }
    ],
    "cmds": [
      "kubectl get pods -o wide",
      "kubectl describe pod <name>",
      "kubectl logs -f <pod>",
      "kubectl get svc"
    ],
    "done": [
      "能说出 Pod/Deployment/Service 各解决什么",
      "能用 describe 看 Pod 为什么起不来"
    ]
  },
  "M5-2": {
    "what": "kind 用 Docker 容器当 K8s 节点，几分钟就能在本机起一个真集群。",
    "why": "学 K8s 不需要买云，本地就能练。",
    "items": [
      {
        "h": "和 minikube 的差别",
        "p": "kind 更轻、启动快、适合 CI；minikube 更接近完整 VM 体验。"
      },
      {
        "h": "GPU 的坑",
        "p": "kind 节点是容器，透传 GPU 要额外配置，本地一般先用 CPU 练对象模型。"
      }
    ],
    "cmds": [
      "kind create cluster --name lab",
      "kubectl get nodes",
      "kubectl cluster-info",
      "kind delete cluster --name lab"
    ],
    "done": [
      "能在本机起一个集群并跑一个 nginx Pod"
    ]
  },
  "M5-3": {
    "what": "要让 Pod 用 GPU，集群必须有 NVIDIA device plugin，然后在 yaml 里声明 nvidia.com/gpu: 1。",
    "why": "不声明就永远调度不到有卡的节点。",
    "items": [
      {
        "h": "device plugin 的作用",
        "p": "把节点上的 GPU 注册成可调度资源，K8s 才知道「这台机器还有 1 张空闲卡」。"
      },
      {
        "h": "资源声明的写法",
        "p": "resources.limits 里写 nvidia.com/gpu: 1。GPU 是整数资源，不支持小数。"
      }
    ],
    "cmds": [
      "kubectl get nodes -o json | grep -i nvidia.com/gpu",
      "kubectl apply -f gpu-pod.yaml"
    ],
    "done": [
      "能写一个申请 GPU 的 Pod yaml",
      "知道没 device plugin 时现象是什么"
    ]
  },
  "M5-4": {
    "what": "requests 是「至少要给我多少」，limits 是「最多能用多少」。超 limits 会被限流或杀掉。",
    "why": "不设 limits，一个 Pod 能把整台机器吃满，拖死其他服务。",
    "items": [
      {
        "h": "QoS 三档",
        "p": "requests=limits 是 Guaranteed（最稳）；只设 requests 是 Burstable；都不设是 BestEffort（最先被驱逐）。"
      },
      {
        "h": "内存超 limits 会被 OOMKill",
        "p": "内存是不可压缩资源，超了直接杀；CPU 超了只是被限速。"
      }
    ],
    "cmds": [
      "kubectl describe pod <name> | grep -A5 Limits",
      "kubectl top pod"
    ],
    "done": [
      "能解释 requests 与 limits 的区别",
      "知道内存超限会被 OOMKill"
    ]
  },
  "M5-5": {
    "what": "Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。",
    "why": "没有监控，线上问题只能靠猜。",
    "items": [
      {
        "h": "指标怎么暴露",
        "p": "应用暴露 /metrics 文本接口，Prometheus 按 scrape_interval 定时拉。"
      },
      {
        "h": "推理要盯的指标",
        "p": "QPS、TTFT/TPOT 分位、显存、队列长度、被拒绝请求数。"
      }
    ],
    "cmds": [
      "curl http://127.0.0.1:8000/metrics | head",
      "kubectl port-forward svc/prometheus 9090:9090"
    ],
    "done": [
      "能暴露一个自定义指标并被抓到"
    ]
  },
  "M5-6": {
    "what": "HPA 根据指标自动调整副本数，比如 CPU 超过 70% 就多起一个 Pod。",
    "why": "流量波动时手工扩缩容不现实。",
    "items": [
      {
        "h": "默认只认 CPU/内存",
        "p": "要用 QPS、队列长度这类业务指标，得配 custom metrics adapter。"
      },
      {
        "h": "扩容有延迟",
        "p": "从指标超阈值到新 Pod 就绪要几十秒，有状态服务还要考虑冷启动。"
      }
    ],
    "cmds": [
      "kubectl autoscale deployment api --cpu-percent=70 --min=1 --max=5"
    ],
    "done": [
      "能说出 HPA 为什么不适合直接用在推理服务上"
    ]
  },
  "M5-7": {
    "what": "云卡按小时计费，开机就烧钱；脚本先写好、跑完立刻关机，是基本纪律。",
    "why": "一次忘记关机，预算就没了。",
    "items": [
      {
        "h": "三条纪律",
        "p": "开机前脚本写好；跑完先存结果再关机；用 --max-price 或时限提醒。"
      },
      {
        "h": "只补本地做不到的",
        "p": "本地 6GB 跑不了的 FP16 基线、7B/14B 对照，才值得上云。"
      }
    ],
    "cmds": [
      "# 关机前：scp 拉回结果 → 确认文件在本地 → 关机"
    ],
    "done": [
      "能列出上云前必须准备好的三件事"
    ]
  },
  "M6-1": {
    "what": "DDP（数据并行）把同一个模型复制到每张卡，把 batch 切开，每步结束用 all-reduce 把梯度汇总。",
    "why": "训练侧的入门第一课，也是面试必问。",
    "items": [
      {
        "h": "为什么能提速",
        "p": "每张卡算一部分数据，梯度汇总后等价于大 batch，理论上线性加速（受通信限制）。"
      },
      {
        "h": "通信量在哪",
        "p": "每步都要 all-reduce 一次完整梯度，参数量越大通信越贵。"
      }
    ],
    "cmds": [
      "torchrun --nproc_per_node=2 train.py"
    ],
    "done": [
      "能画出 DDP 一 step 的流程",
      "能说出 DDP 的瓶颈是什么"
    ]
  },
  "M6-2": {
    "what": "ZeRO 把「优化器状态 / 梯度 / 参数」分片到各卡上，Stage 1/2/3 分别切这三样；FSDP 是 PyTorch 对 ZeRO-3 的实现。",
    "why": "不分片，7B 模型全参数训练要上百 GB 显存。",
    "items": [
      {
        "h": "Stage 1/2/3 各切什么",
        "p": "1 切优化器状态（最省大头），2 再切梯度，3 再切参数。切得越多省得越多，通信也越多。"
      },
      {
        "h": "为什么 FSDP 比 DDP 慢一点",
        "p": "每层前向前要 all-gather 参数、反向后再 reduce-scatter，通信次数变多。"
      }
    ],
    "cmds": [
      "# FSDP 关键配置：sharding_strategy / mixed_precision / auto_wrap_policy / activation_checkpointing"
    ],
    "done": [
      "能说出三个 Stage 各切什么",
      "能解释省显存换的是什么"
    ]
  },
  "M6-3": {
    "what": "张量并行按 hidden 维切权重（层内切），流水并行按层切（层间切）。",
    "why": "单卡放不下模型时，这是唯一出路；Megatron 的核心。",
    "items": [
      {
        "h": "TP 切哪一维",
        "p": "列并行（ColumnParallel）切输出维，行并行（RowParallel）切输入维，两次切分之间需要一次 all-reduce。"
      },
      {
        "h": "PP 的 bubble",
        "p": "流水线在起停阶段有空泡，micro-batch 越多 bubble 占比越小。"
      }
    ],
    "cmds": [
      "# 不做实现，讲清切分与通信即可"
    ],
    "done": [
      "能说出 TP 的前向/反向各需要几次通信",
      "能算一次 bubble 占比"
    ]
  },
  "M6-4": {
    "what": "集合通信四个原语：all-reduce（求和后所有人都有）、all-gather（拼起来）、reduce-scatter（求和后分片）、broadcast。",
    "why": "所有并行策略最终都落在这些原语上，看不懂它们就看不懂通信开销。",
    "items": [
      {
        "h": "ring all-reduce 两阶段",
        "p": "先 reduce-scatter 再 all-gather，传输量约 2(N-1)/N × S，N 越大越接近 2S。"
      },
      {
        "h": "NVLink 与 PCIe 差一个数量级",
        "p": "这就是为什么拓扑（nvidia-smi topo -m）决定并行策略。"
      }
    ],
    "cmds": [
      "nvidia-smi topo -m",
      "# torch.distributed.all_reduce(tensor)"
    ],
    "done": [
      "能说出 all-reduce 的两阶段",
      "知道拓扑为什么影响选型"
    ]
  },
  "M6-5": {
    "what": "训练显存 = 参数 + 梯度 + 优化器状态 + 激活值。前三个按参数量算，激活值按 batch × 序列长度算。",
    "why": "估不出这个，就不知道一张卡能训多大模型。",
    "items": [
      {
        "h": "Adam 的 16 字节",
        "p": "FP16 训练 + Adam：参数 2 + 梯度 2 + 优化器（fp32 主权重 4 + 动量 4 + 方差 4）= 16 字节/参数。7B 就是 112GB。"
      },
      {
        "h": "激活值靠 checkpointing 压",
        "p": "activation checkpointing 用重算换显存，能省一大半，代价是慢 30% 左右。"
      }
    ],
    "cmds": [
      "# 7B × 16B ≈ 112 GB，单卡放不下 → 必须分片"
    ],
    "done": [
      "能估算一个模型全参数训练的最低显存"
    ]
  },
  "M7-1": {
    "what": "项目 README 是复现入口。先说测试约束和结论，再提供命令和原始数据。",
    "why": "面试官可以沿着证据重算你报告的结果。",
    "items": [
      {
        "h": "举个例子",
        "p": "别只写“性能提升”。给出使用哪份输入、哪一版模型、改变了什么、比较了哪两行数据。"
      }
    ],
    "cmds": [
      "环境 → 请求集 → 执行命令 → CSV → 图表 → 局限"
    ],
    "done": [
      "选一个图表点，找到原始记录和脚本。"
    ]
  },
  "M7-2": {
    "what": "简历上的项目描述写「约束 → 方法 → 结论」，而不是「负责 XX 模块」。",
    "why": "前者证明判断力，后者只证明你在场。",
    "items": [
      {
        "h": "一个模板",
        "p": "「在 6GB 消费级显卡上，对三种推理引擎与四种量化方案做系统压测，输出吞吐-延迟-成本三维对比，给出面向在线/离线两类场景的配置建议。」"
      },
      {
        "h": "量化成果",
        "p": "能写数字就写数字：QPS 提升多少、显存降多少、P99 从多少降到多少。"
      }
    ],
    "cmds": [
      "# 每条简历都问自己：这句话能证明我会什么？"
    ],
    "done": [
      "简历项目段能在 30 秒内被读懂"
    ]
  },
  "M7-3": {
    "what": "高频问题有固定套路：KV cache、PagedAttention、量化、吞吐与延迟、显存核算、K8s GPU。",
    "why": "这些是筛人用的，答不上来直接出局。",
    "items": [
      {
        "h": "每个问题准备三层",
        "p": "一句话定义 → 为什么需要 → 你实测/手算的具体数字。第三层最值钱。"
      },
      {
        "h": "不会就说不会",
        "p": "「这块我只到概念层，没做过实验」比硬编可信得多。"
      }
    ],
    "cmds": [
      "# 每题录一次音，听自己有没有卡壳"
    ],
    "done": [
      "10 个问题都能在 2 分钟内讲完"
    ]
  },
  "M7-4": {
    "what": "投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。",
    "why": "面试失败的信息量比成功大。",
    "items": [
      {
        "h": "24 小时内复盘",
        "p": "记录被问到的题、答得最差的那题、下次怎么答。"
      },
      {
        "h": "控制节奏",
        "p": "一次投 5–10 家，留出准备时间，别一次投完。"
      }
    ],
    "cmds": [
      "# 建一个表：公司 / 岗位 / 时间 / 问到的题 / 待补"
    ],
    "done": [
      "每次面试后都有书面复盘"
    ]
  },
  "M7-5": {
    "what": "推理/平台/训练三条线的岗位画像不同：推理看 KV cache 与工程权衡，平台看 K8s 与稳定性，训练看并行与显存。",
    "why": "同样叫 AI Infra，问的东西差很远。",
    "items": [
      {
        "h": "按岗位调重点",
        "p": "投推理岗就把 M2–M4 讲透；投平台岗把 M5 的 K8s 讲透；训练岗补 M6。"
      },
      {
        "h": "诚实评估匹配度",
        "p": "别海投，简历与 JD 的关键词对齐才有效率。"
      }
    ],
    "cmds": [
      "# 每个 JD 摘 5 个关键词，对比自己会的"
    ],
    "done": [
      "能说出自己最匹配哪条线、差距在哪"
    ]
  }
};
const SAMPLE = {
  "D1":[{"path":"notes/linux.md","desc":"在 WSL 执行，按实际值填写。若未同步新版，可先用 /mnt/d/infra-lab/lab/env-check.sh。","code":"git -C ~/ai-infra-lab status -sb\nbash ~/ai-infra-lab/lab/env-check.sh\necho \"exit=$?\"\n# 发行版 | 内核 | 可用内存 | GPU 与空闲显存 | 驱动 | 退出码"}],
  "D2":[{"path":"notes/linux.md §1","desc":"三条原则，每条都要写「我什么时候会用到它」。","code":"## §1 文件与权限\n\n- **find vs xargs**：find 负责「找」，把结果交给 xargs 变成下一条命令的参数。find -exec 也能做，但 {} + 是批量传、\\; 是逐个传。\n  - 我用它的时候：清理大日志、找哪次构建留下的 .so 最大\n- **-printf / -exec / +**：-printf 直接输出大小和路径（GNU 专有）；-exec {} + 更省进程；+ 比 \\; 快。\n  - 我用它的时候：sort -rn 前先拿到原始字节数，避免 du -h 的字符串排序问题\n- **chmod 600/644/755**：600 只有我能读写；644 我能写别人能读；755 大家能执行。\n  - 我用它的时候：写 .env 用 600，写脚本用 755\n"},{"path":"lab/scripts/biggest-files.sh","desc":"把「找大文件」参数化，以后哪台机器都能用。","code":"#!/usr/bin/env bash\nset -euo pipefail\ndir=\"${1:-/usr}\"\nn=\"${2:-10}\"\nfind \"$dir\" -xdev -type f -printf '%s\\t%p\\n' 2>/dev/null \\\n  | sort -rn | head -\"$n\" \\\n  | awk -F'\\t' '{printf \"%.1fM\\t%s\\n\", $1/1048576, $2}'\n"}],
  "D3":[{"path":"notes/linux.md §3","desc":"六行命令，每行配一句「什么时候用」。这是肌肉记忆，不是笔记。","code":"## §3 起停查六行\n\n| 目标 | 命令 | 什么时候用 |\n|---|---|---|\n| 起服务 | python3 -m http.server 8000 & | 临时验证端口/网络 |\n| 查端口 | ss -lntp \"sport = :8000\" | 服务起没起、被谁占了 |\n| 验通 | curl -v http://127.0.0.1:8000/ | 应用层能不能响应 |\n| 看进程 | ps -eo pid,stat,%mem,cmd --sort=-%mem | head | 谁在吃资源 |\n| 优雅停 | kill %1 | 让程序存盘退出 |\n| 强杀 | kill -9 <pid> | 卡死不响应 TERM 时 |\n\n进程状态：R 运行 / S 可中断睡眠（最常见）/ D 不可中断 IO / Z 僵尸。\n"},{"path":"lab/env-check.sh（8 行定稿）","desc":"输出恰好 8 行，缺什么报 none，不崩。","code":"#!/usr/bin/env bash\nset -euo pipefail\n\nif [[ \"${1:-}\" == \"--help\" ]]; then\n  echo \"用法: bash lab/env-check.sh\"\n  exit 0\nfi\n\necho \"OS:      $(. /etc/os-release && echo \"$PRETTY_NAME\") / kernel $(uname -r)\"\necho \"MEM:     $(free -g | awk '/^Mem:/{print $2\"G total\"}')\"\necho \"DISK:    $(df -h / | awk 'NR==2{print $4\" free\"}')\"\necho \"PYTHON:  $(python3 -V 2>&1 || echo none)\"\necho \"DOCKER:  $(docker --version 2>/dev/null | awk '{print $3}' || echo none)\"\necho \"GPU:     ${GPU_NAME:-none}\"\necho \"DRIVER:  ${GPU_DRIVER:-none}\"\necho \"CUDA:    ${GPU_CUDA:-none}\" | tee ~/env-report.txt\n"}],
  "D4":[{"path":"notes/network.md §1","desc":"三种「访问不到」的原因，每种配一条验证命令。","code":"## §1 服务起了但外部访问不到\n\n| 原因 | 现象 | 验证命令 |\n|---|---|---|\n| 只绑了回环 | 本机 curl 通，别人不通 | ss -lntp 看到 127.0.0.1:8000 |\n| 防火墙 / 安全组 | 外部连接超时 | nc -zv <ip> 8000 |\n| 端口没映射 | 容器/WSL 里通，外面不通 | docker ps 看 -p；hostname -I |\n\n排查顺序：先 ss 确认监听地址 → 再确认对外 IP → 再确认防火墙。\n"},{"path":"lab/scripts/port-who.sh","desc":"给定端口，一条命令回答「谁在占」。","code":"#!/usr/bin/env bash\nset -euo pipefail\nport=\"${1:?用法: port-who.sh <port>}\"\necho \"== ss ==\"\nss -lntp \"sport = :$port\" || true\necho \"== lsof ==\"\nif command -v lsof >/dev/null; then\n  sudo lsof -nP -iTCP:\"$port\" -sTCP:LISTEN || true\nelse\n  echo \"lsof 未安装：sudo apt install -y lsof\"\nfi\n"}],
  "D5":[{"path":"troubleshooting/001-port-conflict.md","desc":"七段模板，重点是「我最初以为是」。面试就讲这一段。","code":"# 001 端口冲突\n\n## 1. 现象\n第二个 python3 -m http.server 8000 启动直接退出，报 OSError: [Errno 98] Address already in use。\n\n## 2. 命令\nss -lntp \"sport = :8000\"\nlsof -nP -iTCP:8000 -sTCP:LISTEN\n\n## 3. 我最初以为是\n以为上一个进程被 shell 挂住了，kill -9 就能好。实际是另一个窗口的服务占着。\n\n## 4. 根因\n8000 已被前一个没关掉的 http.server 监听。\n\n## 5. 修复\nkill <pid> 后重启；或换端口。\n\n## 6. 如何预防\n起服务前先 ss -lntp \"sport = :端口\" 看一眼；封装成脚本。\n\n## 7. 面试版三句话\n现象是什么 → 我用哪两条命令定位 → 根因和我最初猜的差在哪。\n"}],
  "D6":[{"path":"notes/linux.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W1D6 家用 GPU 验证\n目标　在 Windows 和 WSL 各运行 nvidia-smi，记录驱动、总显存与空闲值\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D7":[{"path":"notes/weekly/W01.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W1D7 跨机自检\n目标　对比两份 env-check 输出和退出码，把差异与下周第一步写入周复盘\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D8":[{"path":"requirements-base.lock.txt","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W2D8 Python 环境\n目标　创建独立虚拟环境，安装基础依赖并记录 Python 和包版本\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D9":[{"path":"lab/asyncio_demo.py","desc":"并发 + 限流。跑完你就懂为什么压测要用协程。","code":"import asyncio, time\n\nasync def work(i: int, sem: asyncio.Semaphore) -> int:\n    async with sem:\n        await asyncio.sleep(0.5)   # 注意：不是 time.sleep\n        return i\n\nasync def main() -> None:\n    sem = asyncio.Semaphore(5)\n    t0 = time.perf_counter()\n    out = await asyncio.gather(*[work(i, sem) for i in range(20)])\n    print(f\"20 个请求完成，耗时 {time.perf_counter()-t0:.2f}s\")\n\nif __name__ == \"__main__\":\n    asyncio.run(main())\n"}],
  "D10":[{"path":"lab/app.py","desc":"三个接口，chat 必须是流式。","code":"import time\nfrom fastapi import FastAPI\nfrom fastapi.responses import StreamingResponse\n\napp = FastAPI()\n_hits = {\"chat\": 0}\n\n@app.get(\"/health\")\ndef health():\n    return {\"status\": \"ok\", \"version\": \"0.1\"}\n\n@app.get(\"/metrics\")\ndef metrics():\n    return {\"chat_total\": _hits[\"chat\"]}\n\ndef _gen():\n    for ch in \"你好，这是流式输出\":\n        time.sleep(0.05)\n        yield f\"data: {ch}\\n\\n\"\n    yield \"data: [DONE]\\n\\n\"\n\n@app.post(\"/v1/chat/completions\")\ndef chat():\n    _hits[\"chat\"] += 1\n    return StreamingResponse(_gen(), media_type=\"text/event-stream\")\n"}],
  "D11":[{"path":"lab/app.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W2D11 流式接口\n目标　实现 /v1/chat/completions 的 SSE mock，用 curl -N 验证分块返回\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D12":[{"path":"data/prompts.jsonl","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W2D12 准备模型基线\n目标　定好五条不含隐私的提示词，写明输出上限、思考模式和记录字段\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D13":[{"path":"data/raw/exp-001.csv","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W2D13 本地首答\n目标　用 Ollama 运行 Qwen3 4B Q4 短输入，记录实际量化、设备分配和显存\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D14":[{"path":"experiments/exp-001.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W2D14 复测与记录\n目标　重复一条请求，区分冷启动和热请求，按模板记录结果及疑问\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D15":[{"path":"notes/docker.md §1","desc":"四个概念 + 我的常用 8 条命令。","code":"# Docker\n\n## 四个词\n- **镜像**：只读模板，分层\n- **容器**：镜像跑起来的实例，最上面一层可写\n- **层**：每条 Dockerfile 指令一层，可复用、按层缓存\n- **仓库**：存镜像的地方（Docker Hub / 私有 registry）\n\n## 我的常用 8 条\n| 目的 | 命令 |\n|---|---|\n| 跑一个容器 | docker run -d --name web -p 8080:80 nginx |\n| 看所有容器 | docker ps -a |\n| 看日志 | docker logs -f web |\n| 进容器 | docker exec -it web bash |\n| 停 | docker stop web |\n| 删 | docker rm -f web |\n| 挂目录 | -v /host/path:/container/path |\n| 看镜像 | docker images |\n"}],
  "D16":[{"path":"deploy/Dockerfile","desc":"多阶段 + slim + 先依赖后代码，记录实际构建体积。","code":"# ---------- 构建阶段 ----------\nFROM python:3.11-slim AS builder\nWORKDIR /app\nCOPY requirements-base.txt .\nRUN pip install --no-cache-dir --prefix=/install -r requirements-base.txt\n\n# ---------- 运行阶段 ----------\nFROM python:3.11-slim\nWORKDIR /app\nCOPY --from=builder /install /usr/local\nCOPY lab/ ./lab/\nEXPOSE 8000\nCMD [\"uvicorn\", \"lab.app:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]\n\n# .dockerignore 要包含：.git / .venv / __pycache__ / data\n"},{"path":"deploy/README.md（构建与运行）","desc":"两条命令，别人能照跑。","code":"## 构建\ndocker build -t aiinfra-api:0.1 -f deploy/Dockerfile .\n\n## 运行\ndocker run --rm -p 8000:8000 aiinfra-api:0.1\n\n## 验证\ncurl -s localhost:8000/health\n"}],
  "D17":[{"path":"deploy/compose.yml","desc":"服务 + nginx 反代 + healthcheck。","code":"services:\n  api:\n    build:\n      context: .\n      dockerfile: deploy/Dockerfile\n    environment:\n      - APP_ENV=dev\n    expose:\n      - \"8000\"\n    healthcheck:\n      test: [\"CMD\", \"python\", \"-c\", \"import urllib.request;urllib.request.urlopen('http://127.0.0.1:8000/health')\"]\n      interval: 10s\n      timeout: 3s\n      retries: 3\n\n  nginx:\n    image: nginx:alpine\n    ports:\n      - \"8080:80\"\n    volumes:\n      - ./deploy/nginx.conf:/etc/nginx/conf.d/default.conf:ro\n    depends_on:\n      - api\n"}],
  "D18":[{"path":"troubleshooting/002-oom.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W3D18 资源限制\n目标　在限额测试容器里复现内存超限，核对退出状态和日志，避免主机压力测试\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D19":[{"path":"deploy/README.md（离线交付五步）","desc":"客户内网没有外网，就靠这段。","code":"## 离线交付五步\n\n1. 本机构建：docker build -t aiinfra-api:0.1 .\n2. 导出：docker save -o aiinfra-api-0.1.tar aiinfra-api:0.1\n3. 校验：md5sum aiinfra-api-0.1.tar > aiinfra-api-0.1.tar.md5\n4. 拷贝进内网，校验后导入：docker load -i aiinfra-api-0.1.tar\n5. 启动并验证：docker run --rm -p 8000:8000 aiinfra-api:0.1，curl /health\n\n> 瘦身记录：多阶段 + slim + 合并 RUN，镜像从 1.1G 降到 280M。\n"}],
  "D20":[{"path":"notes/docker.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W3D20 容器验证 GPU\n目标　对比 WSL 与 GPU 容器看到的设备名，检查一次 CUDA 张量运算\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D21":[{"path":"notes/weekly/W03.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W3D21 重建演练\n目标　从独立目录按说明重建 mock，计时并补齐缺少的步骤\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D22":[{"path":"lab/tensors.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W4D22 张量基础\n目标　用 CPU 生成 Q、K、V，打印形状、dtype 和占用字节\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D23":[{"path":"lab/attention.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W4D23 最小注意力\n目标　实现缩放点积注意力，检查每行概率和及因果掩码\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D24":[{"path":"notes/transformer.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W4D24 两个推理阶段\n目标　画出 prefill 与逐步 decode，标明每步输入和缓存变化\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D25":[{"path":"lab/kv_size.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W4D25 计算 KV\n目标　读取真实模型配置，用 KV 头数编写计算器，验证 2048 token 单序列为 288 MiB\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D26":[{"path":"notes/transformer.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W4D26 分组查询\n目标　用 8 和 32 个 KV 头分别计算相同长度占用，解释差值\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D27":[{"path":"data/raw/kv-check.csv","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W4D27 实测显存\n目标　固定模型与输出上限，对比短、长输入的实际 token 数和采样显存\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D28":[{"path":"notes/weekly/W04.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W4D28 月度复盘\n目标　区分权重、预分配缓存和工作区，记录不能从总量推断的部分\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D29":[{"path":"notes/vllm.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W5D29 请求路径\n目标　画出客户端、API、调度器、执行器到响应的路径\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D30":[{"path":"notes/vllm.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W5D30 分页缓存\n目标　画出两个请求到物理 KV 块的映射和释放过程\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D31":[{"path":"notes/vllm.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W5D31 连续批处理\n目标　用三个不同长度的请求画一轮动态加入与退出\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D32":[{"path":"deploy/README.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W5D32 部署参数\n目标　逐项解释 serve.sh，写下启动失败时降低上下文和并发的顺序\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D33":[{"path":"notes/http.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W5D33 接口契约\n目标　向 mock 发送有效和无效请求，记录返回结构和错误码\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D34":[{"path":"experiments/vllm-start.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W5D34 启动 vLLM\n目标　在单独环境用保守配置启动，记录版本、空闲显存、KV 容量和模型标识\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D35":[{"path":"experiments/vllm-start.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W5D35 真实流式请求\n目标　用相同提示词复测，确认结束信号和实际生成长度，保存可复现配置\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D36":[{"path":"bench/README.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W6D36 计时契约\n目标　确定发出、首个非空内容、最后内容和结束时刻，写出单位\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D37":[{"path":"bench/load_test.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W6D37 流式解析\n目标　解析 mock 的 SSE，测试空 role、结束标志和多行分块\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D38":[{"path":"bench/load_test.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W6D38 并发与失败\n目标　用信号量限制并发，把超时和非成功状态单独落盘\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D39":[{"path":"bench/test_metrics.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W6D39 统计测试\n目标　用已知时间戳验证 TPOT，输出不足两个 token 时留空\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D40":[{"path":"bench/README.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W6D40 压测预演\n目标　在 mock 上跑并发 1 和 2，检查预热剔除、成功数和错误数\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D41":[{"path":"data/raw/smoke.csv","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W6D41 真实压测\n目标　用短负载先发 10 条，再按并发 1 和 2 试跑并保存原始数据\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D42":[{"path":"figures/smoke.png","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W6D42 对齐采样\n目标　同步记录采样时刻、显存与可用温度字段，画出第一张趋势图\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D43":[{"path":"experiments/exp-002.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W7D43 方案差异\n目标　列出 AWQ 与 GGUF 方案共同条件和无法控制的变量\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D44":[{"path":"data/quality.jsonl","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W7D44 抽检标准\n目标　为五条固定问答写出正确性评分规则，区分质量和性能样本\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D45":[{"path":"experiments/exp-003.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W7D45 对照设计\n目标　固定 llama.cpp 版本、设备分配和输入，列出 Q4 与 Q8 条件\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D46":[{"path":"figures/plot.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W7D46 绘图脚本\n目标　从样例 CSV 绘制吞吐与延迟图，明确样例不能当实测\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D47":[{"path":"bench/README.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W7D47 复现预检\n目标　检查矩阵参数、随机种子和数据文件命名，确认一次 dry run\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D48":[{"path":"experiments/exp-002.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W7D48 E1 方案对比\n目标　顺序启动 vLLM 与 llama.cpp，按矩阵比较短负载两个并发档\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D49":[{"path":"experiments/exp-003.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W7D49 E2 量化对比\n目标　用同一引擎跑 Q4 与 Q8，显存不足则记录失败并标注卸载条件\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D50":[{"path":"私有岗位清单","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W8D50 岗位筛选\n目标　阅读五条真实岗位描述，标出技能、年限和已有证据\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D51":[{"path":"私有简历","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W8D51 简历初版\n目标　用约束、方法和已验证结果写一段项目经历，删除所有示例数字\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D52":[{"path":"私有投递记录","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W8D52 首次投递\n目标　挑选匹配的岗位，核对材料后自行投递，私下记录日期与版本\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D53":[{"path":"experiments/exp-004.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W8D53 调度与并发\n目标　分清每轮调度上限和客户端并发，检查矩阵中的固定条件\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D54":[{"path":"figures/plot.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W8D54 曲线预演\n目标　用已有数据生成吞吐、首字延迟两张图并检查单位\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D55":[{"path":"data/raw/exp-004-e3.csv","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W8D55 E3 调度实验\n目标　固定并发 4，逐档改变 max-num-seqs，记录排队与失败\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D56":[{"path":"experiments/exp-004.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W8D56 E4 并发扫描\n目标　对两种配置跑 1、2、4、8 并发，更新两张图，注明是否看到拐点\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D57":[{"path":"data/prefix.jsonl","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W9D57 构造前缀\n目标　生成共享长前缀和无共享两组等长请求，保留不同后缀\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D58":[{"path":"bench/test_metrics.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W9D58 定义目标\n目标　写出单请求达标条件，分别计算达成率与每秒达标数\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D59":[{"path":"bench/README.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W9D59 校验命中\n目标　确定缓存查询和命中计数的采样窗口，排除预热污染\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D60":[{"path":"bench/summary.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W9D60 离线吞吐\n目标　按整批墙钟时间算输出 tok/s，对比单请求平均速度\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D61":[{"path":"私有求职记录","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W9D61 跟进申请\n目标　核对投递反馈，修改一个缺少证据的技能描述\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D62":[{"path":"experiments/exp-004.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W9D62 前缀实验\n目标　对共享与独立前缀分别开关缓存，采集命中统计与 TTFT\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D63":[{"path":"experiments/exp-005.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W9D63 E5 场景决策\n目标　用两套候选配置验证在线与离线场景，写出取舍和未达标项\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D64":[{"path":"deploy/gateway.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W10D64 请求转发\n目标　将流式 mock 接入网关，保留请求 ID 并逐块转发\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D65":[{"path":"bench/test_gateway.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W10D65 超时分层\n目标　分别模拟建立连接和等待内容超时，记录不同错误\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D66":[{"path":"deploy/gateway.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W10D66 并发保护\n目标　设置并发上限和有限等待，验证过载时返回明确错误\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D67":[{"path":"bench/test_gateway.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W10D67 取消与日志\n目标　模拟客户端中断，检查资源释放，日志只保留必要字段\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D68":[{"path":"私有面试记录","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W10D68 面试练习\n目标　用一次超时案例讲清定位、修复和复测，跟进申请\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D69":[{"path":"deploy/README.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W10D69 接入真实服务\n目标　将上游切到本地 vLLM，确认流式输出没有被网关缓冲\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D70":[{"path":"troubleshooting/003-gateway.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W10D70 可靠性复盘\n目标　比较直连和网关请求，保存超时或拒绝演练及恢复证据\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D71":[{"path":"notes/metrics.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W11D71 指标清单\n目标　区分计数器、仪表和直方图，定义请求速率与失败率\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D72":[{"path":"deploy/prometheus.yml","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W11D72 抓取配置\n目标　让 Prometheus 抓取本地 mock 指标并检查目标状态\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D73":[{"path":"deploy/dashboard.json","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W11D73 请求看板\n目标　画出请求速率和错误比例，核对无请求时的显示\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D74":[{"path":"notes/metrics.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W11D74 延迟看板\n目标　从直方图聚合分位数并和客户端数据对照\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D75":[{"path":"私有求职记录","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W11D75 岗位复盘\n目标　更新私有投递表，准备一段监控案例说明\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D76":[{"path":"experiments/monitor.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W11D76 真实指标\n目标　核对当前 vLLM 版本的等待数和 KV 指标，保存一次采样\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D77":[{"path":"troubleshooting/004-latency.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W11D77 瓶颈复盘\n目标　对齐并发、排队和首字延迟时间线，写出一个可再验证的原因\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D78":[{"path":"notes/k8s.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W12D78 本地集群\n目标　建立独立学习集群，检查节点和命名空间\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D79":[{"path":"deploy/k8s/mock.yaml","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W12D79 声明服务\n目标　部署 CPU mock，验证 Service 能路由到就绪 Pod\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D80":[{"path":"deploy/k8s/mock.yaml","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W12D80 探针与资源\n目标　设置 readiness 和资源限制，观察探针失败后的流量变化\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D81":[{"path":"troubleshooting/005-rollout.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W12D81 版本回滚\n目标　在学习命名空间发布错误配置，查事件并回滚验证\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D82":[{"path":"notes/k8s.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W12D82 调度讲解\n目标　解释无 GPU 节点申请 GPU 时为何 Pending，跟进投递\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D83":[{"path":"deploy/README.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W12D83 复现测试\n目标　用干净的学习命名空间照文档重建，补写版本和检查步骤\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D84":[{"path":"README.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W12D84 项目发布稿\n目标　整理部署路径、两张曲线和原始数据链接，完成 README 初稿\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D85":[{"path":"experiments/profile.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W13D85 瓶颈假设\n目标　选择一处吞吐趋平或延迟上升的样本，提出两个解释\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D86":[{"path":"bench/README.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W13D86 采样方法\n目标　设计短时间采样，标注采样开销和预热窗口\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D87":[{"path":"experiments/profile.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W13D87 成本核算\n目标　用已知计费时长和有效输出量试算成本，缺少价格就留空\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D88":[{"path":"notes/cloud.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W13D88 云卡预案\n目标　写出开机前检查、同卡对照和关机清单，设总额上限 150 元\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D89":[{"path":"私有简历","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W13D89 面试迭代\n目标　按岗位要求补一条可核验的项目结果并跟进投递\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D90":[{"path":"data/raw/profile.csv","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W13D90 关键点复测\n目标　在本地重测一组关键配置，记录温度、队列和样本量\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D91":[{"path":"experiments/profile.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W13D91 定位报告\n目标　对照两种解释和重复实验，区分因果证据与推测\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D92":[{"path":"notes/source.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W14D92 固定源码版本\n目标　按实际安装版本定位 API 入口和请求对象，记下代码位置\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D93":[{"path":"notes/source.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W14D93 调度器阅读\n目标　追踪一个请求从等待到运行的条件，标出调度限制\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D94":[{"path":"notes/source.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W14D94 缓存分配\n目标　跟踪一次 KV 块申请、复用与释放的路径\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D95":[{"path":"notes/source.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W14D95 返回与取消\n目标　标出首个输出、结束和取消时的清理路径\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D96":[{"path":"私有求职记录","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W14D96 求职跟进\n目标　针对近期岗位写一段推理并行方案，更新投递结果\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D97":[{"path":"notes/parallel.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W14D97 并行策略\n目标　画两卡 TP 与 PP 示意图，解释通信发生在哪里，不要求真机\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D98":[{"path":"figures/lifecycle.svg","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W14D98 生命周期图\n目标　把接口、调度、缓存、执行与响应连成一张可讲解的图\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D99":[{"path":"私有录音","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W15D99 口述项目\n目标　录三分钟项目讲解，检查每个数字的原始出处\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D100":[{"path":"notes/interview.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W15D100 原理自测\n目标　闭卷推导 KV 容量并解释 prefill 与 decode 的瓶颈\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D101":[{"path":"lab/pool.py","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W15D101 编程练习\n目标　独立实现有限并发请求池，测试异常与取消\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D102":[{"path":"notes/interview.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W15D102 系统设计\n目标　画出入口、限流、排队、推理和监控链路，说明过载策略\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D103":[{"path":"私有简历","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W15D103 简历核对\n目标　逐条核对岗位要求与项目证据，继续定向申请\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D104":[{"path":"私有面试记录","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W15D104 模拟面试\n目标　计时进行一次十分钟项目深挖，记录三个追问\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D105":[{"path":"私有面试记录","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W15D105 针对性补漏\n目标　选择最薄弱的追问，用真实例子重新回答\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D106":[{"path":"experiments/index.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W16D106 数据审计\n目标　从两张图反查实验记录、CSV 和版本，移除无来源结论\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D107":[{"path":"deploy/README.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W16D107 复现检查\n目标　用独立环境照说明复现一个最小例子并记录偏差\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D108":[{"path":"README.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W16D108 项目定稿\n目标　将约束、实测结果、失败边界与复现入口放在 README 前部\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D109":[{"path":"私有简历","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W16D109 材料定稿\n目标　核对个人信息和项目职责，标明模拟演练与实际经历\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D110":[{"path":"私有投递记录","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W16D110 投递与回访\n目标　按岗位匹配度跟进申请，标记下一次联系日期\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D111":[{"path":"私有复盘","desc":"完成后用实际观察填写。仅本地保存，勿提交个人资料。","code":"# W16D111 技术补漏\n目标　针对反馈最多的一个问题完成一次最小验证或代码练习\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}],
  "D112":[{"path":"notes/weekly/W16.md","desc":"完成后用实际观察填写。代码任务可把这段记在实验日志中。","code":"# W16D112 四个月总结\n目标　统计可复现成果、申请反馈与剩余风险，排定缓冲期的两件事\n环境与输入　\n操作与观察　\n证据路径或私有记录　\n下一步　"}]
};
const TASK_K = {
  "D1t1":["M0-10","M0-6","M0-5","M0-1"],
  "D2t1":["M0-1"],
  "D3t1":["M0-2"],
  "D4t1":["M0-3"],
  "D5t1":["M0-4","M0-2"],
  "D6t1":["M0-10"],
  "D7t1":["M0-5","M0-10"],
  "D8t1":["M0-7"],
  "D9t1":["M0-8"],
  "D10t1":["M0-9","M0-7"],
  "D11t1":["M0-9","M3-6"],
  "D12t1":["M1-7","M4-2"],
  "D13t1":["M1-7","M0-10"],
  "D14t1":["M4-2","M1-7"],
  "D15t1":["M1-2"],
  "D16t1":["M1-3"],
  "D17t1":["M1-4"],
  "D18t1":["M0-4","M1-2"],
  "D19t1":["M1-6"],
  "D20t1":["M1-5"],
  "D21t1":["M1-4","M1-5"],
  "D22t1":["M2-1"],
  "D23t1":["M2-1"],
  "D24t1":["M2-2","M2-4"],
  "D25t1":["M2-3","M2-6"],
  "D26t1":["M2-7","M2-3"],
  "D27t1":["M2-5","M4-5"],
  "D28t1":["M2-6","M2-4"],
  "D29t1":["M3-6"],
  "D30t1":["M3-1"],
  "D31t1":["M3-2"],
  "D32t1":["M4-3"],
  "D33t1":["M3-6","M1-1"],
  "D34t1":["M4-3","M0-10"],
  "D35t1":["M3-6","M4-2"],
  "D36t1":["M4-1"],
  "D37t1":["M3-6","M0-8"],
  "D38t1":["M0-8","M4-2"],
  "D39t1":["M4-1"],
  "D40t1":["M4-2"],
  "D41t1":["M4-4"],
  "D42t1":["M4-5"],
  "D43t1":["M3-4","M3-7"],
  "D44t1":["M3-5"],
  "D45t1":["M3-5"],
  "D46t1":["M4-1"],
  "D47t1":["M4-2"],
  "D48t1":["M3-7","M4-2"],
  "D49t1":["M3-5"],
  "D50t1":["M7-5"],
  "D51t1":["M7-2"],
  "D52t1":["M7-4"],
  "D53t1":["M4-3","M4-4"],
  "D54t1":["M4-1"],
  "D55t1":["M4-3"],
  "D56t1":["M4-4"],
  "D57t1":["M3-3"],
  "D58t1":["M4-1"],
  "D59t1":["M3-3"],
  "D60t1":["M4-1"],
  "D61t1":["M7-4"],
  "D62t1":["M3-3","M4-2"],
  "D63t1":["M4-4","M4-6"],
  "D64t1":["M3-6","M0-8"],
  "D65t1":["M1-1"],
  "D66t1":["M0-8","M1-1"],
  "D67t1":["M0-8"],
  "D68t1":["M7-3","M7-4"],
  "D69t1":["M3-6"],
  "D70t1":["M0-4"],
  "D71t1":["M5-5"],
  "D72t1":["M5-5"],
  "D73t1":["M5-5"],
  "D74t1":["M5-5","M4-1"],
  "D75t1":["M7-4"],
  "D76t1":["M5-5","M4-5"],
  "D77t1":["M4-4","M5-5"],
  "D78t1":["M5-2"],
  "D79t1":["M5-1"],
  "D80t1":["M5-4"],
  "D81t1":["M5-1","M0-4"],
  "D82t1":["M5-3","M7-4"],
  "D83t1":["M5-2"],
  "D84t1":["M7-1"],
  "D85t1":["M4-4"],
  "D86t1":["M4-5"],
  "D87t1":["M4-6"],
  "D88t1":["M5-7"],
  "D89t1":["M7-2","M7-4"],
  "D90t1":["M4-5"],
  "D91t1":["M4-4"],
  "D92t1":["M3-6"],
  "D93t1":["M3-2"],
  "D94t1":["M3-1"],
  "D95t1":["M3-6"],
  "D96t1":["M7-4","M6-3"],
  "D97t1":["M6-3","M6-4"],
  "D98t1":["M3-1","M3-2"],
  "D99t1":["M7-1","M7-3"],
  "D100t1":["M2-3","M2-4"],
  "D101t1":["M0-8"],
  "D102t1":["M7-3"],
  "D103t1":["M7-2","M7-5"],
  "D104t1":["M7-3"],
  "D105t1":["M7-4"],
  "D106t1":["M7-1"],
  "D107t1":["M7-1"],
  "D108t1":["M7-1"],
  "D109t1":["M7-2"],
  "D110t1":["M7-4"],
  "D111t1":["M7-3"],
  "D112t1":["M7-4"]
};
const ROADMAP = [
  {"id":"M0","code":"M0","name":"Linux、Python 与首个模型","weeks":"W1–W2","span":"12/14–12/27","hours":"26h","goal":"两台机器的环境报告可读，无卡返回 0，有卡记录型号与空闲显存。用 curl 看见流式输出，保存一次真实模型请求和显存记录","days":[1,14],"know":[["must","Linux 文件系统与权限（chmod / umask / 符号链接 / 换行符）"],["must","进程与服务：ps / ss / kill、前后台、起停查四步"],["must","网络基础：127.0.0.1 vs 0.0.0.0、端口映射、DNS、TCP 三次握手"],["must","排障四件套：端口冲突 / 权限 / 磁盘满 / OOM"],["must","Shell：set -euo pipefail、参数默认值、command -v 探测"],["must","Git 双仓协作、commit 规范、CRLF 与可执行位"],["must","Python：类型注解、dataclass、venv、ruff"],["must","asyncio：事件循环、gather、Semaphore —— 压测脚本的地基"],["know","HTTP 基础：方法、状态码、keep-alive、SSE"],["must","环境与设备：驱动版本、GPU 直通（/dev/dxg）、WSL 边界、插电与性能模式"]],"gate":"Gate 0 · Linux、Python 与首个模型","gateItems":["两台机器的环境报告可读，无卡返回 0，有卡记录型号与空闲显存","用 curl 看见流式输出，保存一次真实模型请求和显存记录"],"debt":"缺项记录在卡点表，只补影响下一步的依赖。"},
  {"id":"M1","code":"M1","name":"容器化与交付","weeks":"W3","span":"12/28–01/03","hours":"13h","goal":"一条命令启动 mock，容器内验证 GPU 可见","days":[15,21],"know":[["must","HTTP 细节：状态码语义、Content-Type、keep-alive"],["must","Docker：镜像 / 容器 / 层 / volume、端口映射"],["must","Dockerfile 分层与缓存，按需使用多阶段构建"],["must","docker compose：编排、healthcheck、环境变量注入"],["must","GPU 透传：nvidia-container-toolkit、--gpus all"],["must","离线镜像 docker save / load 与瘦身"],["must","本地 LLM 跑通与量化等级的直觉"],["know","tcpdump 抓包与报文三段式解读"]],"gate":"Gate 1 · 容器化与交付","gateItems":["一条命令启动 mock，容器内验证 GPU 可见"],"debt":"缺项记录在卡点表，只补影响下一步的依赖。"},
  {"id":"M2","code":"M2","name":"推理原理与显存","weeks":"W4","span":"01/04–01/10","hours":"13h","goal":"手算真实模型 KV 用量，能解释理论值和进程显存差异","know":[["must","Transformer 结构与 attention 的计算量"],["must","KV cache 是什么、decode 为什么必须缓存"],["must","KV 字节数 = 2 × 层数 × KV 头数 × 头维 × 活跃 token 总数 × 元素字节数"],["must","prefill 与 decode 的典型瓶颈及例外"],["must","上下文长度 / batch 对显存与延迟的影响"],["must","手算：4B 模型 4k 上下文的 KV 占用"],["know","MQA / GQA 为什么能省 KV"]],"gate":"Gate 2 · 推理原理与显存","gateItems":["手算真实模型 KV 用量，能解释理论值和进程显存差异"],"debt":"缺项记录在卡点表，只补影响下一步的依赖。","days":[22,28]},
  {"id":"M3","code":"M3","name":"推理引擎","weeks":"W5","span":"01/11–01/17","hours":"13h","goal":"收到一条真实流式响应，记录版本和可运行参数","know":[["must","vLLM 架构与 PagedAttention（分页 + block table 映射）"],["must","continuous batching（连续批处理）为什么提吞吐"],["must","prefix caching 的适用场景与收益"],["must","量化家族：AWQ / GPTQ / GGUF 的区别与适用面"],["must","量化的三角取舍：精度 / 显存 / 速度"],["must","OpenAI 兼容 API 与流式返回"],["know","llama.cpp / Ollama 的定位与性能差异"],["know","SGLang 的 RadixAttention"]],"gate":"Gate 3 · 推理引擎","gateItems":["收到一条真实流式响应，记录版本和可运行参数"],"debt":"缺项记录在卡点表，只补影响下一步的依赖。","days":[29,35]},
  {"id":"M4","code":"M4","name":"性能工程与首次投递","weeks":"W6–W9","span":"01/18–02/14","hours":"54h","goal":"一次命令采集逐请求数据，能重算 TTFT、TPOT 和吞吐。完成 E1、E2 或记录可复现的资源边界。交付两张曲线和简历初版，开始小批投递。给出在线、离线配置及适用边界","know":[["must","指标：TTFT / TPOT / P50 / P99 / Goodput / tok/s"],["must","压测方法学：固定负载、预热、多轮取中位，不报平均值了事"],["must","关键参数：max-num-seqs / gpu-memory-utilization / max-model-len"],["must","并发扫描与吞吐-延迟曲线的拐点"],["must","显存峰值、GPU 利用率、是否降频的判断"],["know","成本核算：元 / 百万 token"]],"gate":"Gate 4 · 性能工程与首次投递","gateItems":["一次命令采集逐请求数据，能重算 TTFT、TPOT 和吞吐","完成 E1、E2 或记录可复现的资源边界","交付两张曲线和简历初版，开始小批投递","给出在线、离线配置及适用边界"],"debt":"缺项记录在卡点表，只补影响下一步的依赖。","days":[36,63]},
  {"id":"M5","code":"M5","name":"可靠性、平台与性能分析","weeks":"W10–W13","span":"02/15–03/14","hours":"52h","goal":"可转发流式请求，能解释超时、拒绝和取消。能从面板区分等待和推理慢。在 CPU kind 上跑 mock，验证探针和回滚。一份含证据和局限的性能定位报告","know":[["must","K8s 核心对象：Pod / Deployment / Service / ConfigMap"],["must","kind 起本地集群"],["must","GPU 调度：device plugin、nvidia.com/gpu、资源声明"],["must","requests / limits 与 QoS"],["must","监控：Prometheus 抓指标 + 简单看板"],["know","HPA 与自定义指标扩缩容"],["know","云卡成本控制与「开机即用、跑完即关」纪律"]],"gate":"Gate 5 · 可靠性、平台与性能分析","gateItems":["可转发流式请求，能解释超时、拒绝和取消","能从面板区分等待和推理慢","在 CPU kind 上跑 mock，验证探针和回滚","一份含证据和局限的性能定位报告"],"debt":"缺项记录在卡点表，只补影响下一步的依赖。","days":[64,91]},
  {"id":"M6","code":"M6","name":"源码与并行推理","weeks":"W14","span":"03/15–03/21","hours":"13h","goal":"能沿版本对应的代码路径讲清一次请求","know":[["nice","DDP 数据并行与 all-reduce"],["nice","ZeRO-1/2/3 与 FSDP 各分什么"],["nice","张量并行 / 流水并行：切哪一维、通信代价"],["nice","通信原语：all-reduce / all-gather / reduce-scatter"],["nice","训练显存核算：参数 + 梯度 + 优化器状态 + 激活"]],"gate":"Gate 6 · 源码与并行推理","gateItems":["能沿版本对应的代码路径讲清一次请求"],"debt":"缺项记录在卡点表，只补影响下一步的依赖。","days":[92,98]},
  {"id":"M7","code":"M7","name":"面试与求职迭代","weeks":"W15–W16","span":"03/22–04/04","hours":"26h","goal":"能用三分钟和十分钟讲清同一项目。可从文档重建项目并展示真实数据，明确下一步","know":[["must","项目 README 与实验复现路径"],["must","简历：约束 - 方法 - 结论 三段式"],["must","10 个高频问题：KV cache / PagedAttention / 量化 / 吞吐延迟 / 显存核算 / K8s GPU …"],["must","投递节奏与面试复盘"],["must","岗位画像与自身匹配度"]],"gate":"Gate 7 · 面试与求职迭代","gateItems":["能用三分钟和十分钟讲清同一项目","可从文档重建项目并展示真实数据，明确下一步"],"debt":"缺项记录在卡点表，只补影响下一步的依赖。","days":[99,112]}
];
const BOSSES = [
  {"id":"W1","week":1,"title":"W1 验收 · Linux 与双机环境","items":["两台机器的环境报告可读，无卡返回 0，有卡记录型号与空闲显存"]},
  {"id":"W2","week":2,"title":"W2 验收 · Python 与首个模型","items":["用 curl 看见流式输出，保存一次真实模型请求和显存记录"]},
  {"id":"W3","week":3,"title":"W3 验收 · Docker 与交付","items":["一条命令启动 mock，容器内验证 GPU 可见"]},
  {"id":"W4","week":4,"title":"W4 验收 · Transformer 与显存","items":["手算真实模型 KV 用量，能解释理论值和进程显存差异"]},
  {"id":"W5","week":5,"title":"W5 验收 · vLLM 部署","items":["收到一条真实流式响应，记录版本和可运行参数"]},
  {"id":"W6","week":6,"title":"W6 验收 · 异步压测","items":["一次命令采集逐请求数据，能重算 TTFT、TPOT 和吞吐"]},
  {"id":"W7","week":7,"title":"W7 验收 · 部署方案与量化","items":["完成 E1、E2 或记录可复现的资源边界"]},
  {"id":"W8","week":8,"title":"W8 验收 · 调优与首批投递","items":["交付两张曲线和简历初版，开始小批投递"]},
  {"id":"W9","week":9,"title":"W9 验收 · 前缀复用与场景选型","items":["给出在线、离线配置及适用边界"]},
  {"id":"W10","week":10,"title":"W10 验收 · 网关与可靠性","items":["可转发流式请求，能解释超时、拒绝和取消"]},
  {"id":"W11","week":11,"title":"W11 验收 · Prometheus 与 Grafana","items":["能从面板区分等待和推理慢"]},
  {"id":"W12","week":12,"title":"W12 验收 · Kubernetes 与回滚","items":["在 CPU kind 上跑 mock，验证探针和回滚"]},
  {"id":"W13","week":13,"title":"W13 验收 · 性能分析与复测","items":["一份含证据和局限的性能定位报告"]},
  {"id":"W14","week":14,"title":"W14 验收 · 源码与并行推理","items":["能沿版本对应的代码路径讲清一次请求"]},
  {"id":"W15","week":15,"title":"W15 验收 · 项目深挖与模拟面试","items":["能用三分钟和十分钟讲清同一项目"]},
  {"id":"W16","week":16,"title":"W16 验收 · 定稿与面试迭代","items":["可从文档重建项目并展示真实数据，明确下一步"]}
];
const STUDY = {
  "D1":{"know":["先核对 WSL 与 Windows 的提交与状态。","env-check 报告当前环境，缺少可选工具仍可完成。"],"quiz":[{"q":"工作机自检显示 GPU 为 none 且退出码为 0，下一步做什么？","o":["重装驱动","记录环境并继续 CPU 任务","删除并重建仓库"],"a":1,"why":"无卡是工作机的预期状态，周末再核对 GPU。"}]},
  "D2":{"know":["find 的 -printf 是 GNU 专有；-exec {} \\; 逐个执行，{} + 批量传参，后者更快","xargs 把标准输入变成命令参数；du -h 的输出是字符串，喂给 sort -r 会按字典序排错（9.9M 排在 10M 后）","find 不加 -xdev 会跨越 /proc、/mnt 等挂载点，变慢甚至卡死","chmod 600 只有属主读写；644 属主读写、组和其他只读；755 再加执行位"],"quiz":[{"q":"du -h 的输出喂给 sort -r 会排错，根本原因是？","o":["du 的输出顺序是随机的","按字符串比较（9.9M 会排在 10M 后面）","sort 不支持文件大小","du -h 会丢失单位"],"a":1,"why":"要么用 sort -h，要么先输出原始字节数再排。"},{"q":"find / -name \"*.so\" 不加 -xdev 的风险是？","o":["找不到文件","会跑进 /proc、/mnt 等挂载点，变慢甚至卡死","会删掉文件","权限不足直接退出"],"a":1,"why":"-xdev 让它不跨文件系统。"},{"q":"chmod 644 的含义是？","o":["属主读写，组和其他只读","所有人都可读写","只有属主能读","属主可执行"],"a":0,"why":"6=读写、4=只读、4=只读。"}]},
  "D3":{"know":["ss 里 LISTEN 才是真有进程占用；TIME_WAIT 是连接残留（等 2MSL），不代表进程没杀","起服务 → ss -lntp 查端口 → curl 验通 → kill 优雅停；kill -9 是强制","进程状态：R 运行、S 可中断睡眠、D 不可中断睡眠（多在等 IO）、Z 僵尸","set -u 下引用未定义变量会直接退出，所以要用 ${var:-默认值} 兜底；command -v 探测命令是否存在"],"quiz":[{"q":"kill -9 之后 ss 里仍然看到 8000，说明？","o":["进程没杀掉","是 TIME_WAIT 连接残留，进程已死","端口坏了","需要重启系统"],"a":1,"why":"看状态列，LISTEN 才是占用。"},{"q":"脚本开头写了 set -u，引用一个未定义变量会？","o":["当作空字符串继续","立即退出","只打印警告","自动创建该变量"],"a":1,"why":"这就是为什么所有可能为空的变量都要 ${var:-默认值}。"},{"q":"进程状态 D 表示什么？","o":["正在运行","僵尸进程","不可中断睡眠，通常在等 IO","已停止"],"a":2,"why":"D 状态杀不掉，要先解决它等的 IO。"}]},
  "D4":{"know":["127.0.0.1 只监听回环（本机）；0.0.0.0 监听所有网卡","「服务起了但访问不到」三种原因：绑了回环 / 防火墙拦截 / 端口没映射（容器 -p、WSL 转发）","curl -v 的输出能看见 DNS 解析 → TCP 连接 → HTTP 报文三段","nc -zv 只测端口通不通，不关心协议内容"],"quiz":[{"q":"服务绑在 127.0.0.1:8000，另一台机器访问不到，根本原因是？","o":["端口被占用","只监听回环，外部流量进不来","DNS 没配","防火墙没开"],"a":1,"why":"改绑 0.0.0.0 才能被外部访问。"},{"q":"只想确认 8000 端口有没有进程在监听，最直接的是？","o":["curl 一次","ss -lntp（或 nc -zv 127.0.0.1 8000）","ping 本机","看 ifconfig"],"a":1,"why":"ss 直接列出监听者。"},{"q":"0.0.0.0:8000 与 127.0.0.1:8000 的差别？","o":["没有差别","前者所有网卡可达，后者仅本机回环","前者更安全","后者性能更好"],"a":1,"why":"绑定地址决定了谁会连得上。"}]},
  "D5":{"know":["监听端口用 ss -lntp 检查。","确认进程归属后，只操作自己的学习服务。"],"quiz":[{"q":"出现 Address already in use，先查什么？","o":["监听地址和所属 PID","GPU 型号","镜像大小"],"a":0,"why":"先确认监听者，再决定调整端口或停止自己的测试服务。"}]},
  "D6":{"know":["WSL 的 GPU 驱动由 Windows 侧注入（/dev/dxg），在 WSL 里 apt install nvidia-driver 会破坏 CUDA",".wslconfig 在 C:\\Users\\<你>\\.wslconfig（Windows 侧，不在 WSL 里），改完必须 wsl --shutdown","memory 取「物理内存 − 6GB」，上限 12GB；装完显卡驱动要重启 Windows（驱动是内核态注入）","/dev/dxg 存在说明直通链路通了；nvidia-smi 显示的 6144MiB 才是这块 3060 Laptop"],"quiz":[{"q":"WSL 里 nvidia-smi 看不到显卡，第一步该查？","o":["重装 WSL","Windows 侧 nvidia-smi 是否正常、驱动是否太旧、装完驱动是否重启过","换一块显卡","改 .wslconfig 的 swap"],"a":1,"why":"WSL 的 GPU 来自 Windows 侧驱动，先排除上游。"},{"q":".wslconfig 改完没生效，通常漏了哪一步？","o":["wsl --shutdown","重新登录 Windows","pip install","改 hosts"],"a":0,"why":"配置只在 WSL 完全关闭后重新读取。"},{"q":"在 WSL 里 apt install nvidia-driver-535 的后果？","o":["性能更好","可能和 Windows 提供的驱动发生冲突","没有影响","自动卸载旧驱动"],"a":1,"why":"Linux 驱动和 WSL 的直通机制冲突。"}]},
  "D7":{"know":["Shell 脚本就是把你在终端里敲的一串命令写进文件，让它一次跑完。关键是**出错要停、变量缺省要有默认值**，否则它会带着错误一路跑下去。","WSL 的 GPU 不是 Linux 装的驱动，而是 Windows 驱动通过 /dev/dxg 注入进去的。链路是：Windows 驱动 → WSL 内核 → 容器。","你后面写的所有工具（env-check、压测脚本、部署脚本）都是这一层。"],"quiz":[{"q":"哪条说明直接对应「Shell：set -euo pipefail、参数默认值、command -v 探测」？","o":["Shell 脚本就是把你在终端里敲的一串命令写进文件，让它一次跑完。关键是出错要停、变量缺省要有默认值，否则它会带着错误一路跑下去。","训练显存 = 参数 + 梯度 + 优化器状态 + 激活值。前三个按参数量算，激活值按 batch × 序列长度算。","项目 README 是面试官复现项目的入口：约束、方法、结论、复现方式。"],"a":0,"why":"你后面写的所有工具（env-check、压测脚本、部署脚本）都是这一层。"}]},
  "D8":{"know":["venv 隔离项目依赖，避免和系统 Python 打架","dataclass 自动生成 __init__、__repr__、__eq__","requirements.lock.txt 锁定精确版本，是「两台机器一致」的唯一手段","pip freeze 输出当前环境的精确版本组合"],"quiz":[{"q":"为什么要维护 lock 文件？","o":["让 pip 更快","固定精确版本，避免两台机器装出不同组合","减小仓库体积","方便卸载"],"a":1,"why":"范围版本会漂，漂了之后你会先怀疑自己写的代码。"},{"q":"dataclass 主要省掉什么？","o":["类型检查","手写 __init__/__repr__/__eq__","依赖安装","日志"],"a":1,"why":"声明字段即可。"},{"q":"写运维小工具时，异常处理应该？","o":["except Exception 一把抓","捕获具体异常类型并给出可读报错","不处理，让它崩","全部打印到 stderr 然后退出"],"a":1,"why":"裸 except 会掩盖真正的错误。"}]},
  "D9":{"know":["事件循环是单线程的：一个协程里有阻塞调用，全部协程都停","time.sleep 阻塞线程，asyncio.sleep 让出控制权","asyncio.gather 并发跑多个协程","Semaphore 限制同时进行的协程数量，用来压测时控并发"],"quiz":[{"q":"协程里调用 time.sleep(1) 会怎样？","o":["只阻塞自己","阻塞整个事件循环，其他协程全停","自动切换线程","没有影响"],"a":1,"why":"这就是为什么协程里只能用 asyncio.sleep。"},{"q":"20 个各睡 0.5s 的请求用 gather 并发执行，总耗时约？","o":["10 秒","0.5 秒","1 秒","20 秒"],"a":1,"why":"并发不是排队。"},{"q":"Semaphore(5) 的作用是？","o":["限制同时进行的协程数不超过 5","让每个协程跑 5 秒","开 5 个线程","限制内存"],"a":0,"why":"压测里用它把并发钉在固定值。"}]},
  "D10":{"know":["/health 返回服务是否可用与版本，/metrics 暴露计数供采集","SSE 是 text/event-stream：服务端持续推流，客户端逐块收到","推理服务几乎都用流式，压测才能测出首 token 延迟（TTFT）","uvicorn 是 ASGI 服务器，启动参数决定 host/port/reload"],"quiz":[{"q":"SSE 与一次性 JSON 返回的核心差别？","o":["编码不同","服务端持续推流，客户端逐块收到","SSE 更慢","没有差别"],"a":1,"why":"所以能先看到第一个 token。"},{"q":"压测流式接口时，SSE 带来的关键指标是？","o":["总字节数","首 token 延迟（TTFT）","CPU 占用","连接数"],"a":1,"why":"用户感知的就是这个。"},{"q":"/health 应该返回什么？","o":["业务数据","服务状态与版本","用户信息","日志"],"a":1,"why":"它是给探针用的，不是业务接口。"}]},
  "D11":{"know":["5xx 表示服务端问题：502 是上游返回非法响应，503 是服务暂时不可用","429 表示请求超过限流阈值","Connection: keep-alive 复用 TCP 连接，减少握手开销","Content-Type 决定 body 怎么解析"],"quiz":[{"q":"502 与 503 的区别？","o":["一样","502 上游返回非法响应，503 服务暂时不可用","502 是客户端错","503 是重定向"],"a":1,"why":"502 多半是代理背后的服务挂了或崩了。"},{"q":"429 表示什么？","o":["未授权","请求过多被限流","资源不存在","服务器错误"],"a":1,"why":"压测时最容易撞到。"},{"q":"keep-alive 的作用是？","o":["加密连接","复用同一条 TCP 连接","压缩数据","负载均衡"],"a":1,"why":"减少重复握手，提高吞吐。"}]},
  "D12":{"know":["模型大小、量化等级、显存占用三者是一组换算关系。4B 模型用 4bit 量化大约 2.5GB 权重，6GB 卡能跑，但上下文一长就吃紧。","压测方法学决定数据可不可信：固定输入输出长度、先预热、多轮取中位、记录环境。","这是你后面所有实验的地基：不理解这个，调参全靠猜。"],"quiz":[{"q":"哪条说明直接对应「本地 LLM 跑通与量化等级的直觉」？","o":["请求并发、调度上限和实际驻留 token 数分别记录。","并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。","模型大小、量化等级、显存占用三者是一组换算关系。4B 模型用 4bit 量化大约 2.5GB 权重，6GB 卡能跑，但上下文一长就吃紧。"],"a":2,"why":"这是你后面所有实验的地基：不理解这个，调参全靠猜。"}]},
  "D13":{"know":["4B 模型 q4 量化权重约 2.5G，6GB 显存能跑，但上下文一长就吃紧","首 token 时间（TTFT）主要反映 prefill 阶段","每 token 时间（TPOT）主要反映 decode 阶段","显存占用要用 nvidia-smi 实测，不要靠猜"],"quiz":[{"q":"6GB 显存跑 4B 模型的 q4 量化，主要风险是？","o":["跑不起来","上下文或并发一上来就 OOM","太慢","画质差"],"a":1,"why":"KV cache 随上下文线性增长。"},{"q":"首 token 时间主要反映哪个阶段？","o":["decode","prefill","网络","磁盘"],"a":1,"why":"prefill 是并行算整段输入。"},{"q":"每 token 时间主要反映哪个阶段？","o":["prefill","decode","加载","量化"],"a":1,"why":"decode 是逐 token 生成，memory-bound。"}]},
  "D14":{"know":["可复现的实验记录六要素：环境、模型与量化、参数、prompt、指标、结论","疑问是下一次实验的入口，要写下来","复现对不上数字，常见于版本漂移、随机种子、硬件与量化差异"],"quiz":[{"q":"一份能复现的实验记录必须包含？","o":["结论就够了","环境、模型与量化、参数、prompt、指标、结论","截图","代码"],"a":1,"why":"缺一样就无法复现。"},{"q":"为什么记录里要写「疑问」？","o":["显得谦虚","它是下一个实验的起点","凑字数","给别人看"],"a":1,"why":"没有问题就没有下一步。"},{"q":"复现时数字对不上，最常见的原因是？","o":["运气","版本漂移、随机种子、硬件或量化差异","代码写错","网络"],"a":1,"why":"所以 lock 文件和种子都要记。"}]},
  "D15":{"know":["镜像分层且只读，容器在其上叠一层可写层","-p 宿主端口:容器端口 做端口映射","-v 挂载卷，数据存在宿主上，容器删了也不丢","docker ps -a / logs / exec -it 是最常用的三条"],"quiz":[{"q":"容器删除后数据还在，因为？","o":["Docker 自动备份","数据在 volume 上，不在容器可写层","镜像里存了数据","系统缓存"],"a":1,"why":"可写层随容器一起删。"},{"q":"-p 8080:80 的含义？","o":["容器 8080 转发到宿主 80","宿主 8080 转发到容器 80","开两个端口","映射两个容器"],"a":1,"why":"左边是宿主，右边是容器。"},{"q":"镜像层的特点？","o":["可写、独立","只读、可复用、按层缓存","每次重建","不能共享"],"a":1,"why":"层缓存是构建速度的关键。"}]},
  "D16":{"know":["多阶段构建：构建阶段装依赖，运行阶段只拷贝产物，镜像更小","先 COPY requirements 再 RUN pip install，最后 COPY 代码，利用层缓存",".dockerignore 缩小构建上下文，避免 .git、.venv 被打进去","python:3.11-slim 比默认镜像小很多"],"quiz":[{"q":"多阶段构建的主要收益？","o":["构建更快","运行镜像不带编译依赖，体积更小","自动测试","更安全"],"a":1,"why":"比较构建前后的实测大小。"},{"q":"为什么先 COPY requirements.txt 再 COPY 代码？","o":["习惯","改代码时不必重装依赖（层缓存）","减小体积","避免权限问题"],"a":1,"why":"层缓存按顺序失效，顺序错了每次都重装。"},{"q":".dockerignore 的作用？","o":["忽略错误","缩小构建上下文，避免把 .git/.venv 打进镜像","加快网络","指定基础镜像"],"a":1,"why":"上下文越大构建越慢，还可能泄露敏感文件。"}]},
  "D17":{"know":["compose 用一个 YAML 描述多容器、网络与依赖关系","healthcheck 探测的是「服务能不能响应」，不只是进程在不在","环境变量注入配置，避免把密钥写进镜像","nginx 反代提供统一入口，可做 TLS、限流、灰度"],"quiz":[{"q":"healthcheck 与「进程存活」的差别？","o":["没有差别","healthcheck 探测服务是否真能响应","healthcheck 更慢","进程存活更准"],"a":1,"why":"进程在但服务卡死的情况很常见。"},{"q":"docker compose logs -f 的作用？","o":["只看最近 10 行","持续跟踪所有服务日志","清理日志","导出日志"],"a":1,"why":"排查多容器问题的主力命令。"},{"q":"用 nginx 反代的主要好处？","o":["让服务更快","统一入口与端口，可做 TLS、限流、灰度","减少内存","必须用它"],"a":1,"why":"对外只暴露一个入口，后端可以随便换。"}]},
  "D18":{"know":["--memory 由 cgroup 执行，超限时容器内进程被内核 OOM kill","--restart=always 只在非手动停止时重启；docker stop 后不会自动起","host 网络模式共用宿主网络栈，失去端口隔离"],"quiz":[{"q":"--memory 超限后容器里会发生什么？","o":["自动扩容","进程被内核 OOM kill","容器重启","限速"],"a":1,"why":"docker inspect 能看到 OOMKilled。"},{"q":"什么情况下 restart=always 不会重启？","o":["进程崩溃","手动 docker stop","系统重启","OOM"],"a":1,"why":"手动停止是明确意图。"},{"q":"host 网络模式的主要代价？","o":["更慢","失去网络隔离，端口直接占用宿主","不兼容 compose","不能访问外网"],"a":1,"why":"端口冲突风险变高。"}]},
  "D19":{"know":["docker save 保存镜像（含层与元数据），docker load 还原","docker export 只导出容器文件系统，会丢元数据，不能直接 load 成镜像","瘦身三手：换 slim 基础镜像、合并 RUN 层、清包缓存","离线交付 = save 成 tar → 拷进内网 → load"],"quiz":[{"q":"docker save 与 docker export 的差别？","o":["没差别","save 保留镜像层与元数据，export 只导容器文件系统","save 更慢","export 更大"],"a":1,"why":"交付场景必须用 save。"},{"q":"镜像瘦身的常见手段？","o":["删日志","换 slim 镜像、合并 RUN 层、清缓存","压缩 tar","改 tag"],"a":1,"why":"三板斧基本能砍掉一半。"},{"q":"把镜像交付到无网内网的标准做法？","o":["scp 整个 /var/lib/docker","save 成 tar 拷进去后 load","重新 build","拷贝 Dockerfile"],"a":1,"why":"这是现场部署的常规动作。"}]},
  "D20":{"know":["容器用 GPU 需要 nvidia-container-toolkit 把 runtime 注册进 Docker","--gpus all 依赖 nvidia runtime 已配置好，否则容器看不到卡","容器内不需要再装 NVIDIA 驱动，驱动来自宿主","/dev/dxg 是 WSL 的 GPU 直通设备，宿主机上能看到它说明链路通"],"quiz":[{"q":"容器内 nvidia-smi 报错，第一顺位该查？","o":["重装 torch","宿主 nvidia-smi 是否正常 + toolkit/runtime 是否配好","换镜像","加显存"],"a":1,"why":"先把上游排除，再怀疑容器。"},{"q":"--gpus all 生效的前提是？","o":["装了 CUDA","Docker 已注册 nvidia runtime","有 root 权限","镜像够大"],"a":1,"why":"注册靠 nvidia-ctk runtime configure。"},{"q":"容器里还需要再装 NVIDIA 驱动吗？","o":["需要","不需要，用宿主驱动","看情况","必须装同版本"],"a":1,"why":"容器共享宿主内核驱动。"}]},
  "D21":{"know":["文档的合格线：别人按它能在 10 分钟内复现","/health 里返回 GPU 名称，能一眼确认透传真的成功","踩坑记录要写「现象 + 原因 + 解法」，只写「解决了」等于没写"],"quiz":[{"q":"判断一份环境文档好坏的标准是？","o":["排版好看","别人按它能在 10 分钟内复现","字数够多","有截图"],"a":1,"why":"可复现性是唯一硬指标。"},{"q":"/health 返回 GPU 名称的价值是？","o":["好看","直接证明容器真拿到了显卡","加速推理","节省显存"],"a":1,"why":"比看日志快得多。"},{"q":"踩坑记录最该写什么？","o":["只写结论","现象、原因、解法","心情","耗时"],"a":1,"why":"下一次遇到同类问题能省半小时。"}]},
  "D22":{"know":["Transformer 是现在所有 LLM 的结构。它把一句话拆成 token，每个 token 都能「看到」其他所有 token（这就是 attention），然后一层层算下去。","不理解结构，就理解不了 KV cache 为什么要缓存、缓存的是什么。"],"quiz":[{"q":"哪条说明直接对应「Transformer 结构与 attention 的计算量」？","o":["Transformer 是现在所有 LLM 的结构。它把一句话拆成 token，每个 token 都能「看到」其他所有 token（这就是 attention），然后一层层算下去。","「服务起来了但外面访问不到」只有三种原因：绑错了地址、防火墙拦了、端口没映射到外面。","排障不是靠灵感，是靠固定套路：现象 → 假设 → 验证 → 根因 → 预防。四类高频故障（端口冲突 / 权限 / 磁盘满 / OOM）各有一套标准命令。"],"a":0,"why":"不理解结构，就理解不了 KV cache 为什么要缓存、缓存的是什么。"}]},
  "D23":{"know":["Transformer 是现在所有 LLM 的结构。它把一句话拆成 token，每个 token 都能「看到」其他所有 token（这就是 attention），然后一层层算下去。","不理解结构，就理解不了 KV cache 为什么要缓存、缓存的是什么。"],"quiz":[{"q":"哪条说明直接对应「Transformer 结构与 attention 的计算量」？","o":["Docker 把「程序 + 它需要的所有东西」打包成一个镜像，跑到哪台机器都一样。镜像 = 只读模板，容器 = 它跑起来的一个实例。","Dockerfile 是「怎么造这个镜像」的菜谱。写的顺序决定了构建快不快、镜像大不大。","Transformer 是现在所有 LLM 的结构。它把一句话拆成 token，每个 token 都能「看到」其他所有 token（这就是 attention），然后一层层算下去。"],"a":2,"why":"不理解结构，就理解不了 KV cache 为什么要缓存、缓存的是什么。"}]},
  "D24":{"know":["KV cache 是把已经算过的 Key 和 Value 存起来，后面每生成一个 token 直接拿来用，不用把前面的上下文重算一遍。","prefill 处理输入，decode 逐步生成。","没有它，生成 1000 个 token 要把前 999 个重算 999 次，慢到不可用。"],"quiz":[{"q":"哪条说明直接对应「KV cache 是什么、decode 为什么必须缓存」？","o":["Transformer 是现在所有 LLM 的结构。它把一句话拆成 token，每个 token 都能「看到」其他所有 token（这就是 attention），然后一层层算下去。","KV cache 是把已经算过的 Key 和 Value 存起来，后面每生成一个 token 直接拿来用，不用把前面的上下文重算一遍。","KV 字节数 = 2 × 层数 × KV 头数 × 头维度 × 活跃 token 总数 × 元素字节数。"],"a":1,"why":"没有它，生成 1000 个 token 要把前 999 个重算 999 次，慢到不可用。"}]},
  "D25":{"know":["Qwen3-4B 的 KV 头数为 8。","16 位缓存每元素 2 字节。"],"quiz":[{"q":"2048 个 token 的单序列理论 KV 占用？","o":["144 MiB","288 MiB","576 MiB"],"a":1,"why":"2 × 36 × 8 × 128 × 2048 × 2 字节，约 288 MiB。"}]},
  "D26":{"know":["MQA（多查询）和 GQA（分组查询）让多个 Query 头共享同一组 K/V，从而把 KV cache 按倍数砍小。","KV 字节数 = 2 × 层数 × KV 头数 × 头维度 × 活跃 token 总数 × 元素字节数。","这是现代模型能支持长上下文的关键设计之一，面试常问。"],"quiz":[{"q":"哪条说明直接对应「MQA / GQA 为什么能省 KV」？","o":["MQA（多查询）和 GQA（分组查询）让多个 Query 头共享同一组 K/V，从而把 KV cache 按倍数砍小。","分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。","压测方法学决定数据可不可信：固定输入输出长度、先预热、多轮取中位、记录环境。"],"a":0,"why":"这是现代模型能支持长上下文的关键设计之一，面试常问。"}]},
  "D27":{"know":["上下文长度和 batch 是两个直接乘在 KV cache 上的因子，也是压测里最先撞墙的两个旋钮。","显存峰值、GPU 利用率、是否降频——这三个决定你的数据是不是被硬件拖累的。","调 max-model-len 就是在调这个；不理解就会「一加并发就 OOM」。"],"quiz":[{"q":"哪条说明直接对应「上下文长度 / batch 对显存与延迟的影响」？","o":["kind 用 Docker 容器当 K8s 节点，几分钟就能在本机起一个真集群。","要让 Pod 用 GPU，集群必须有 NVIDIA device plugin，然后在 yaml 里声明 nvidia.com/gpu: 1。","上下文长度和 batch 是两个直接乘在 KV cache 上的因子，也是压测里最先撞墙的两个旋钮。"],"a":2,"why":"调 max-model-len 就是在调这个；不理解就会「一加并发就 OOM」。"}]},
  "D28":{"know":["用模型配置估算容量，再看启动日志与实测。","prefill 处理输入，decode 逐步生成。","能区分总显存和 KV 理论用量。"],"quiz":[{"q":"哪条说明直接对应「手算：4B 模型 4k 上下文的 KV 占用」？","o":["ZeRO 把「优化器状态 / 梯度 / 参数」分片到各卡上，Stage 1/2/3 分别切这三样；FSDP 是 PyTorch 对 ZeRO-3 的实现。","用模型配置估算容量，再看启动日志与实测。","张量并行按 hidden 维切权重（层内切），流水并行按层切（层间切）。"],"a":1,"why":"能区分总显存和 KV 理论用量。"}]},
  "D29":{"know":["OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","兼容它意味着任何现成客户端都能直接接你的服务。"],"quiz":[{"q":"哪条说明直接对应「OpenAI 兼容 API 与流式返回」？","o":["OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","Linux 里「服务」就是一个在后台跑的进程。排查任何服务问题，都是同一个四步：起服务 → 查端口 → 看日志 → 停服务。","「服务起来了但外面访问不到」只有三种原因：绑错了地址、防火墙拦了、端口没映射到外面。"],"a":0,"why":"兼容它意味着任何现成客户端都能直接接你的服务。"}]},
  "D30":{"know":["PagedAttention 把 KV cache 切成固定大小的 block，像操作系统管理内存分页一样按需分配、用 block table 做映射。","不这么做，KV cache 会因「预留 + 碎片」浪费一半以上显存，能跑的并发直接砍半。"],"quiz":[{"q":"哪条说明直接对应「vLLM 架构与 PagedAttention（分页 + block table 映射）」？","o":["PagedAttention 把 KV cache 切成固定大小的 block，像操作系统管理内存分页一样按需分配、用 block table 做映射。","HTTP 就是「发一个请求，收一个响应」。推理服务特殊在：响应不是一次给完，是一直流着给。","Docker 把「程序 + 它需要的所有东西」打包成一个镜像，跑到哪台机器都一样。镜像 = 只读模板，容器 = 它跑起来的一个实例。"],"a":0,"why":"不这么做，KV cache 会因「预留 + 碎片」浪费一半以上显存，能跑的并发直接砍半。"}]},
  "D31":{"know":["continuous batching 是「不等整批做完就换人」：谁的请求结束了，立刻塞新请求进去，让 GPU 一直有活干。","静态 batch 要等最慢的那个，GPU 大量时间空转；连续批处理能把吞吐提高数倍。"],"quiz":[{"q":"哪条说明直接对应「continuous batching（连续批处理）为什么提吞吐」？","o":["tcpdump 把网卡上真实流动的包打印出来。抓一次请求，能亲眼看到 TCP 三次握手和 HTTP 报文。","Transformer 是现在所有 LLM 的结构。它把一句话拆成 token，每个 token 都能「看到」其他所有 token（这就是 attention），然后一层层算下去。","continuous batching 是「不等整批做完就换人」：谁的请求结束了，立刻塞新请求进去，让 GPU 一直有活干。"],"a":2,"why":"静态 batch 要等最慢的那个，GPU 大量时间空转；连续批处理能把吞吐提高数倍。"}]},
  "D32":{"know":["请求并发、调度上限和实际驻留 token 数分别记录。","能按空闲显存调整服务参数。"],"quiz":[{"q":"哪条说明直接对应「关键参数：max-num-seqs / gpu-memory-utilization / max-model-len」？","o":["MQA（多查询）和 GQA（分组查询）让多个 Query 头共享同一组 K/V，从而把 KV cache 按倍数砍小。","请求并发、调度上限和实际驻留 token 数分别记录。","PagedAttention 把 KV cache 切成固定大小的 block，像操作系统管理内存分页一样按需分配、用 block table 做映射。"],"a":1,"why":"能按空闲显存调整服务参数。"}]},
  "D33":{"know":["OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","HTTP 就是「发一个请求，收一个响应」。推理服务特殊在：响应不是一次给完，是一直流着给。","兼容它意味着任何现成客户端都能直接接你的服务。"],"quiz":[{"q":"哪条说明直接对应「OpenAI 兼容 API 与流式返回」？","o":["OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","SGLang 的 RadixAttention 用基数树管理 KV 前缀，比线性 prefix cache 更能复用「部分相同」的前缀。","分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。"],"a":0,"why":"兼容它意味着任何现成客户端都能直接接你的服务。"}]},
  "D34":{"know":["请求并发、调度上限和实际驻留 token 数分别记录。","WSL 的 GPU 不是 Linux 装的驱动，而是 Windows 驱动通过 /dev/dxg 注入进去的。链路是：Windows 驱动 → WSL 内核 → 容器。","能按空闲显存调整服务参数。"],"quiz":[{"q":"哪条说明直接对应「关键参数：max-num-seqs / gpu-memory-utilization / max-model-len」？","o":["K8s 用几个对象描述「跑什么、跑几个、怎么访问」：Pod（最小单位）、Deployment（管副本和滚动更新）、Service（稳定入口）、ConfigMap（配置）。","kind 用 Docker 容器当 K8s 节点，几分钟就能在本机起一个真集群。","请求并发、调度上限和实际驻留 token 数分别记录。"],"a":2,"why":"能按空闲显存调整服务参数。"}]},
  "D35":{"know":["OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","压测方法学决定数据可不可信：固定输入输出长度、先预热、多轮取中位、记录环境。","兼容它意味着任何现成客户端都能直接接你的服务。"],"quiz":[{"q":"哪条说明直接对应「OpenAI 兼容 API 与流式返回」？","o":["DDP（数据并行）把同一个模型复制到每张卡，把 batch 切开，每步结束用 all-reduce 把梯度汇总。","ZeRO 把「优化器状态 / 梯度 / 参数」分片到各卡上，Stage 1/2/3 分别切这三样；FSDP 是 PyTorch 对 ZeRO-3 的实现。","OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。"],"a":2,"why":"兼容它意味着任何现成客户端都能直接接你的服务。"}]},
  "D36":{"know":["分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。","能用原始时刻重算延迟和有效吞吐。"],"quiz":[{"q":"哪条说明直接对应「指标：TTFT / TPOT / P50 / P99 / Goodput / tok/s」？","o":["Git 是版本控制系统：它记录你每次改了什么，让你能回到任何一个历史版本。两个仓库（notes 放文档、lab 放代码）靠 push/pull 同步，不靠拷贝文件。","分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。","Linux 里「服务」就是一个在后台跑的进程。排查任何服务问题，都是同一个四步：起服务 → 查端口 → 看日志 → 停服务。"],"a":1,"why":"能用原始时刻重算延迟和有效吞吐。"}]},
  "D37":{"know":["OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","asyncio 是「单线程里同时等很多件事」。一个协程在等网络时会让出控制权，让别的协程先跑，所以 20 个请求不会变成 20 倍时间。","兼容它意味着任何现成客户端都能直接接你的服务。"],"quiz":[{"q":"哪条说明直接对应「OpenAI 兼容 API 与流式返回」？","o":["OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","WSL 的 GPU 不是 Linux 装的驱动，而是 Windows 驱动通过 /dev/dxg 注入进去的。链路是：Windows 驱动 → WSL 内核 → 容器。","HTTP 就是「发一个请求，收一个响应」。推理服务特殊在：响应不是一次给完，是一直流着给。"],"a":0,"why":"兼容它意味着任何现成客户端都能直接接你的服务。"}]},
  "D38":{"know":["asyncio 是「单线程里同时等很多件事」。一个协程在等网络时会让出控制权，让别的协程先跑，所以 20 个请求不会变成 20 倍时间。","压测方法学决定数据可不可信：固定输入输出长度、先预热、多轮取中位、记录环境。","压测脚本必须能并发，否则你测的是「串行速度」，不是服务能力。"],"quiz":[{"q":"哪条说明直接对应「asyncio：事件循环、gather、Semaphore —— 压测脚本的地基」？","o":["tcpdump 把网卡上真实流动的包打印出来。抓一次请求，能亲眼看到 TCP 三次握手和 HTTP 报文。","Transformer 是现在所有 LLM 的结构。它把一句话拆成 token，每个 token 都能「看到」其他所有 token（这就是 attention），然后一层层算下去。","asyncio 是「单线程里同时等很多件事」。一个协程在等网络时会让出控制权，让别的协程先跑，所以 20 个请求不会变成 20 倍时间。"],"a":2,"why":"压测脚本必须能并发，否则你测的是「串行速度」，不是服务能力。"}]},
  "D39":{"know":["分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。","能用原始时刻重算延迟和有效吞吐。"],"quiz":[{"q":"哪条说明直接对应「指标：TTFT / TPOT / P50 / P99 / Goodput / tok/s」？","o":["用模型配置估算容量，再看启动日志与实测。","分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。","MQA（多查询）和 GQA（分组查询）让多个 Query 头共享同一组 K/V，从而把 KV cache 按倍数砍小。"],"a":1,"why":"能用原始时刻重算延迟和有效吞吐。"}]},
  "D40":{"know":["压测方法学决定数据可不可信：固定输入输出长度、先预热、多轮取中位、记录环境。","方法错了，跑出来的数字只能自欺欺人。"],"quiz":[{"q":"哪条说明直接对应「压测方法学：固定负载、预热、多轮取中位，不报平均值了事」？","o":["OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","压测方法学决定数据可不可信：固定输入输出长度、先预热、多轮取中位、记录环境。","用相同请求对比完整部署方案。"],"a":1,"why":"方法错了，跑出来的数字只能自欺欺人。"}]},
  "D41":{"know":["并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。","拐点之前加并发是赚的，之后只是把延迟堆上去。"],"quiz":[{"q":"哪条说明直接对应「并发扫描与吞吐-延迟曲线的拐点」？","o":["并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。","成本 = 卡时单价 × 耗时 / 产出 token 数，最终折算成「元 / 百万 token」。","K8s 用几个对象描述「跑什么、跑几个、怎么访问」：Pod（最小单位）、Deployment（管副本和滚动更新）、Service（稳定入口）、ConfigMap（配置）。"],"a":0,"why":"拐点之前加并发是赚的，之后只是把延迟堆上去。"}]},
  "D42":{"know":["显存峰值、GPU 利用率、是否降频——这三个决定你的数据是不是被硬件拖累的。","笔记本用电池会降频，测出来的 tok/s 直接打七折。"],"quiz":[{"q":"哪条说明直接对应「显存峰值、GPU 利用率、是否降频的判断」？","o":["云卡按小时计费，开机就烧钱；脚本先写好、跑完立刻关机，是基本纪律。","DDP（数据并行）把同一个模型复制到每张卡，把 batch 切开，每步结束用 all-reduce 把梯度汇总。","显存峰值、GPU 利用率、是否降频——这三个决定你的数据是不是被硬件拖累的。"],"a":2,"why":"笔记本用电池会降频，测出来的 tok/s 直接打七折。"}]},
  "D43":{"know":["量化家族三条线：AWQ、GPTQ 是权重量化（给 vLLM 这类 GPU 引擎用），GGUF 是 llama.cpp 的格式（给 CPU/低显存用）。","用相同请求对比完整部署方案。","选错格式，引擎直接加载不了。"],"quiz":[{"q":"哪条说明直接对应「量化家族：AWQ / GPTQ / GGUF 的区别与适用面」？","o":["Shell 脚本就是把你在终端里敲的一串命令写进文件，让它一次跑完。关键是出错要停、变量缺省要有默认值，否则它会带着错误一路跑下去。","量化家族三条线：AWQ、GPTQ 是权重量化（给 vLLM 这类 GPU 引擎用），GGUF 是 llama.cpp 的格式（给 CPU/低显存用）。","Git 是版本控制系统：它记录你每次改了什么，让你能回到任何一个历史版本。两个仓库（notes 放文档、lab 放代码）靠 push/pull 同步，不靠拷贝文件。"],"a":1,"why":"选错格式，引擎直接加载不了。"}]},
  "D44":{"know":["量化的三角：精度、显存、速度。省显存是确定的，质量会略降，速度不一定更快。","很多人以为量化一定变快，实测经常打脸。"],"quiz":[{"q":"哪条说明直接对应「量化的三角取舍：精度 / 显存 / 速度」？","o":["量化的三角：精度、显存、速度。省显存是确定的，质量会略降，速度不一定更快。","HTTP 是客户端和服务端说话的方式：请求（方法 + 路径 + 头 + 体）→ 响应（状态码 + 头 + 体）。推理服务的特殊之处是流式返回。","WSL 的 GPU 不是 Linux 装的驱动，而是 Windows 驱动通过 /dev/dxg 注入进去的。链路是：Windows 驱动 → WSL 内核 → 容器。"],"a":0,"why":"很多人以为量化一定变快，实测经常打脸。"}]},
  "D45":{"know":["量化的三角：精度、显存、速度。省显存是确定的，质量会略降，速度不一定更快。","很多人以为量化一定变快，实测经常打脸。"],"quiz":[{"q":"哪条说明直接对应「量化的三角取舍：精度 / 显存 / 速度」？","o":["量化的三角：精度、显存、速度。省显存是确定的，质量会略降，速度不一定更快。","把镜像导出成一个 tar 文件，拷到没有网络的机器上再导入。这是给客户内网交付的标准动作。","模型大小、量化等级、显存占用三者是一组换算关系。4B 模型用 4bit 量化大约 2.5GB 权重，6GB 卡能跑，但上下文一长就吃紧。"],"a":0,"why":"很多人以为量化一定变快，实测经常打脸。"}]},
  "D46":{"know":["分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。","能用原始时刻重算延迟和有效吞吐。"],"quiz":[{"q":"哪条说明直接对应「指标：TTFT / TPOT / P50 / P99 / Goodput / tok/s」？","o":["上下文长度和 batch 是两个直接乘在 KV cache 上的因子，也是压测里最先撞墙的两个旋钮。","用模型配置估算容量，再看启动日志与实测。","分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。"],"a":2,"why":"能用原始时刻重算延迟和有效吞吐。"}]},
  "D47":{"know":["压测方法学决定数据可不可信：固定输入输出长度、先预热、多轮取中位、记录环境。","方法错了，跑出来的数字只能自欺欺人。"],"quiz":[{"q":"哪条说明直接对应「压测方法学：固定负载、预热、多轮取中位，不报平均值了事」？","o":["量化的三角：精度、显存、速度。省显存是确定的，质量会略降，速度不一定更快。","压测方法学决定数据可不可信：固定输入输出长度、先预热、多轮取中位、记录环境。","OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。"],"a":1,"why":"方法错了，跑出来的数字只能自欺欺人。"}]},
  "D48":{"know":["用相同请求对比完整部署方案。","压测方法学决定数据可不可信：固定输入输出长度、先预热、多轮取中位、记录环境。","能解释无法单独归因于引擎的差异。"],"quiz":[{"q":"哪条说明直接对应「llama.cpp / Ollama 的定位与性能差异」？","o":["用相同请求对比完整部署方案。","显存峰值、GPU 利用率、是否降频——这三个决定你的数据是不是被硬件拖累的。","成本 = 卡时单价 × 耗时 / 产出 token 数，最终折算成「元 / 百万 token」。"],"a":0,"why":"能解释无法单独归因于引擎的差异。"}]},
  "D49":{"know":["量化的三角：精度、显存、速度。省显存是确定的，质量会略降，速度不一定更快。","很多人以为量化一定变快，实测经常打脸。"],"quiz":[{"q":"哪条说明直接对应「量化的三角取舍：精度 / 显存 / 速度」？","o":["HPA 根据指标自动调整副本数，比如 CPU 超过 70% 就多起一个 Pod。","云卡按小时计费，开机就烧钱；脚本先写好、跑完立刻关机，是基本纪律。","量化的三角：精度、显存、速度。省显存是确定的，质量会略降，速度不一定更快。"],"a":2,"why":"很多人以为量化一定变快，实测经常打脸。"}]},
  "D50":{"know":["推理/平台/训练三条线的岗位画像不同：推理看 KV cache 与工程权衡，平台看 K8s 与稳定性，训练看并行与显存。","同样叫 AI Infra，问的东西差很远。"],"quiz":[{"q":"哪条说明直接对应「岗位画像与自身匹配度」？","o":["Linux 里所有东西都是文件，每个文件都有「谁能读、谁能写、谁能执行」三组权限。不懂这一条，后面所有「读不到 / 写不了 / 跑不起来」的问题都无从下手。","Shell 脚本就是把你在终端里敲的一串命令写进文件，让它一次跑完。关键是出错要停、变量缺省要有默认值，否则它会带着错误一路跑下去。","推理/平台/训练三条线的岗位画像不同：推理看 KV cache 与工程权衡，平台看 K8s 与稳定性，训练看并行与显存。"],"a":2,"why":"同样叫 AI Infra，问的东西差很远。"}]},
  "D51":{"know":["简历上的项目描述写「约束 → 方法 → 结论」，而不是「负责 XX 模块」。","前者证明判断力，后者只证明你在场。"],"quiz":[{"q":"哪条说明直接对应「简历：约束 - 方法 - 结论 三段式」？","o":["asyncio 是「单线程里同时等很多件事」。一个协程在等网络时会让出控制权，让别的协程先跑，所以 20 个请求不会变成 20 倍时间。","简历上的项目描述写「约束 → 方法 → 结论」，而不是「负责 XX 模块」。","HTTP 是客户端和服务端说话的方式：请求（方法 + 路径 + 头 + 体）→ 响应（状态码 + 头 + 体）。推理服务的特殊之处是流式返回。"],"a":1,"why":"前者证明判断力，后者只证明你在场。"}]},
  "D52":{"know":["投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","面试失败的信息量比成功大。"],"quiz":[{"q":"哪条说明直接对应「投递节奏与面试复盘」？","o":["投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","容器默认看不到显卡。要让容器用上 GPU，得让 Docker 认识 nvidia runtime，并在启动时声明 --gpus all。","把镜像导出成一个 tar 文件，拷到没有网络的机器上再导入。这是给客户内网交付的标准动作。"],"a":0,"why":"面试失败的信息量比成功大。"}]},
  "D53":{"know":["请求并发、调度上限和实际驻留 token 数分别记录。","并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。","能按空闲显存调整服务参数。"],"quiz":[{"q":"哪条说明直接对应「关键参数：max-num-seqs / gpu-memory-utilization / max-model-len」？","o":["prefill 处理输入，decode 逐步生成。","上下文长度和 batch 是两个直接乘在 KV cache 上的因子，也是压测里最先撞墙的两个旋钮。","请求并发、调度上限和实际驻留 token 数分别记录。"],"a":2,"why":"能按空闲显存调整服务参数。"}]},
  "D54":{"know":["分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。","能用原始时刻重算延迟和有效吞吐。"],"quiz":[{"q":"哪条说明直接对应「指标：TTFT / TPOT / P50 / P99 / Goodput / tok/s」？","o":["量化家族三条线：AWQ、GPTQ 是权重量化（给 vLLM 这类 GPU 引擎用），GGUF 是 llama.cpp 的格式（给 CPU/低显存用）。","分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。","量化的三角：精度、显存、速度。省显存是确定的，质量会略降，速度不一定更快。"],"a":1,"why":"能用原始时刻重算延迟和有效吞吐。"}]},
  "D55":{"know":["请求并发、调度上限和实际驻留 token 数分别记录。","能按空闲显存调整服务参数。"],"quiz":[{"q":"哪条说明直接对应「关键参数：max-num-seqs / gpu-memory-utilization / max-model-len」？","o":["并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。","请求并发、调度上限和实际驻留 token 数分别记录。","显存峰值、GPU 利用率、是否降频——这三个决定你的数据是不是被硬件拖累的。"],"a":1,"why":"能按空闲显存调整服务参数。"}]},
  "D56":{"know":["并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。","拐点之前加并发是赚的，之后只是把延迟堆上去。"],"quiz":[{"q":"哪条说明直接对应「并发扫描与吞吐-延迟曲线的拐点」？","o":["并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。","Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。","HPA 根据指标自动调整副本数，比如 CPU 超过 70% 就多起一个 Pod。"],"a":0,"why":"拐点之前加并发是赚的，之后只是把延迟堆上去。"}]},
  "D57":{"know":["共享前缀可复用已计算的完整 KV 块。","用命中统计和 TTFT 一起判断效果。"],"quiz":[{"q":"哪条说明直接对应「prefix caching 的适用场景与收益」？","o":["训练显存 = 参数 + 梯度 + 优化器状态 + 激活值。前三个按参数量算，激活值按 batch × 序列长度算。","项目 README 是面试官复现项目的入口：约束、方法、结论、复现方式。","共享前缀可复用已计算的完整 KV 块。"],"a":2,"why":"用命中统计和 TTFT 一起判断效果。"}]},
  "D58":{"know":["失败也计入发送请求总数。","达标数除以墙钟时间得到有效吞吐。"],"quiz":[{"q":"10 秒发出 100 个请求，80 个达标，Goodput 是多少？","o":["80%","10 req/s","8 req/s"],"a":2,"why":"80 除以 10 秒为 8 req/s。80% 是达成率。"}]},
  "D59":{"know":["共享前缀可复用已计算的完整 KV 块。","用命中统计和 TTFT 一起判断效果。"],"quiz":[{"q":"哪条说明直接对应「prefix caching 的适用场景与收益」？","o":["共享前缀可复用已计算的完整 KV 块。","Compose 用一个 yaml 描述「这条服务要起几个容器、它们怎么连」。一条命令全起，一条命令全停。","容器默认看不到显卡。要让容器用上 GPU，得让 Docker 认识 nvidia runtime，并在启动时声明 --gpus all。"],"a":0,"why":"用命中统计和 TTFT 一起判断效果。"}]},
  "D60":{"know":["分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。","能用原始时刻重算延迟和有效吞吐。"],"quiz":[{"q":"哪条说明直接对应「指标：TTFT / TPOT / P50 / P99 / Goodput / tok/s」？","o":["分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。","KV 字节数 = 2 × 层数 × KV 头数 × 头维度 × 活跃 token 总数 × 元素字节数。","prefill 处理输入，decode 逐步生成。"],"a":0,"why":"能用原始时刻重算延迟和有效吞吐。"}]},
  "D61":{"know":["投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","面试失败的信息量比成功大。"],"quiz":[{"q":"哪条说明直接对应「投递节奏与面试复盘」？","o":["共享前缀可复用已计算的完整 KV 块。","量化家族三条线：AWQ、GPTQ 是权重量化（给 vLLM 这类 GPU 引擎用），GGUF 是 llama.cpp 的格式（给 CPU/低显存用）。","投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。"],"a":2,"why":"面试失败的信息量比成功大。"}]},
  "D62":{"know":["共享前缀可复用已计算的完整 KV 块。","压测方法学决定数据可不可信：固定输入输出长度、先预热、多轮取中位、记录环境。","用命中统计和 TTFT 一起判断效果。"],"quiz":[{"q":"哪条说明直接对应「prefix caching 的适用场景与收益」？","o":["请求并发、调度上限和实际驻留 token 数分别记录。","共享前缀可复用已计算的完整 KV 块。","并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。"],"a":1,"why":"用命中统计和 TTFT 一起判断效果。"}]},
  "D63":{"know":["并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。","成本 = 卡时单价 × 耗时 / 产出 token 数，最终折算成「元 / 百万 token」。","拐点之前加并发是赚的，之后只是把延迟堆上去。"],"quiz":[{"q":"哪条说明直接对应「并发扫描与吞吐-延迟曲线的拐点」？","o":["并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。","requests 是「至少要给我多少」，limits 是「最多能用多少」。超 limits 会被限流或杀掉。","Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。"],"a":0,"why":"拐点之前加并发是赚的，之后只是把延迟堆上去。"}]},
  "D64":{"know":["OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","asyncio 是「单线程里同时等很多件事」。一个协程在等网络时会让出控制权，让别的协程先跑，所以 20 个请求不会变成 20 倍时间。","兼容它意味着任何现成客户端都能直接接你的服务。"],"quiz":[{"q":"哪条说明直接对应「OpenAI 兼容 API 与流式返回」？","o":["集合通信四个原语：all-reduce（求和后所有人都有）、all-gather（拼起来）、reduce-scatter（求和后分片）、broadcast。","训练显存 = 参数 + 梯度 + 优化器状态 + 激活值。前三个按参数量算，激活值按 batch × 序列长度算。","OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。"],"a":2,"why":"兼容它意味着任何现成客户端都能直接接你的服务。"}]},
  "D65":{"know":["HTTP 就是「发一个请求，收一个响应」。推理服务特殊在：响应不是一次给完，是一直流着给。","你的服务一上线，所有问题都会以状态码的形式出现；看不懂状态码，就只能瞎猜。"],"quiz":[{"q":"哪条说明直接对应「HTTP 细节：状态码语义、Content-Type、keep-alive」？","o":["排障不是靠灵感，是靠固定套路：现象 → 假设 → 验证 → 根因 → 预防。四类高频故障（端口冲突 / 权限 / 磁盘满 / OOM）各有一套标准命令。","Python 是后面所有工具的语言。这一步只要三样：类型注解让代码能读懂，dataclass 少写样板，venv + lock 让两台机器装出同样的环境。","HTTP 就是「发一个请求，收一个响应」。推理服务特殊在：响应不是一次给完，是一直流着给。"],"a":2,"why":"你的服务一上线，所有问题都会以状态码的形式出现；看不懂状态码，就只能瞎猜。"}]},
  "D66":{"know":["asyncio 是「单线程里同时等很多件事」。一个协程在等网络时会让出控制权，让别的协程先跑，所以 20 个请求不会变成 20 倍时间。","HTTP 就是「发一个请求，收一个响应」。推理服务特殊在：响应不是一次给完，是一直流着给。","压测脚本必须能并发，否则你测的是「串行速度」，不是服务能力。"],"quiz":[{"q":"哪条说明直接对应「asyncio：事件循环、gather、Semaphore —— 压测脚本的地基」？","o":["Compose 用一个 yaml 描述「这条服务要起几个容器、它们怎么连」。一条命令全起，一条命令全停。","asyncio 是「单线程里同时等很多件事」。一个协程在等网络时会让出控制权，让别的协程先跑，所以 20 个请求不会变成 20 倍时间。","容器默认看不到显卡。要让容器用上 GPU，得让 Docker 认识 nvidia runtime，并在启动时声明 --gpus all。"],"a":1,"why":"压测脚本必须能并发，否则你测的是「串行速度」，不是服务能力。"}]},
  "D67":{"know":["asyncio 是「单线程里同时等很多件事」。一个协程在等网络时会让出控制权，让别的协程先跑，所以 20 个请求不会变成 20 倍时间。","压测脚本必须能并发，否则你测的是「串行速度」，不是服务能力。"],"quiz":[{"q":"哪条说明直接对应「asyncio：事件循环、gather、Semaphore —— 压测脚本的地基」？","o":["asyncio 是「单线程里同时等很多件事」。一个协程在等网络时会让出控制权，让别的协程先跑，所以 20 个请求不会变成 20 倍时间。","KV 字节数 = 2 × 层数 × KV 头数 × 头维度 × 活跃 token 总数 × 元素字节数。","prefill 处理输入，decode 逐步生成。"],"a":0,"why":"压测脚本必须能并发，否则你测的是「串行速度」，不是服务能力。"}]},
  "D68":{"know":["高频问题有固定套路：KV cache、PagedAttention、量化、吞吐与延迟、显存核算、K8s GPU。","投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","这些是筛人用的，答不上来直接出局。"],"quiz":[{"q":"哪条说明直接对应「10 个高频问题：KV cache / PagedAttention / 量化 / 吞吐延迟 / 显存核算 / K8s GPU …」？","o":["continuous batching 是「不等整批做完就换人」：谁的请求结束了，立刻塞新请求进去，让 GPU 一直有活干。","共享前缀可复用已计算的完整 KV 块。","高频问题有固定套路：KV cache、PagedAttention、量化、吞吐与延迟、显存核算、K8s GPU。"],"a":2,"why":"这些是筛人用的，答不上来直接出局。"}]},
  "D69":{"know":["OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","兼容它意味着任何现成客户端都能直接接你的服务。"],"quiz":[{"q":"哪条说明直接对应「OpenAI 兼容 API 与流式返回」？","o":["压测方法学决定数据可不可信：固定输入输出长度、先预热、多轮取中位、记录环境。","OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","请求并发、调度上限和实际驻留 token 数分别记录。"],"a":1,"why":"兼容它意味着任何现成客户端都能直接接你的服务。"}]},
  "D70":{"know":["排障不是靠灵感，是靠固定套路：现象 → 假设 → 验证 → 根因 → 预防。四类高频故障（端口冲突 / 权限 / 磁盘满 / OOM）各有一套标准命令。","这是面试官最爱问、也最能证明「你真的干过」的部分。"],"quiz":[{"q":"哪条说明直接对应「排障四件套：端口冲突 / 权限 / 磁盘满 / OOM」？","o":["要让 Pod 用 GPU，集群必须有 NVIDIA device plugin，然后在 yaml 里声明 nvidia.com/gpu: 1。","排障不是靠灵感，是靠固定套路：现象 → 假设 → 验证 → 根因 → 预防。四类高频故障（端口冲突 / 权限 / 磁盘满 / OOM）各有一套标准命令。","requests 是「至少要给我多少」，limits 是「最多能用多少」。超 limits 会被限流或杀掉。"],"a":1,"why":"这是面试官最爱问、也最能证明「你真的干过」的部分。"}]},
  "D71":{"know":["Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。","没有监控，线上问题只能靠猜。"],"quiz":[{"q":"哪条说明直接对应「监控：Prometheus 抓指标 + 简单看板」？","o":["Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。","张量并行按 hidden 维切权重（层内切），流水并行按层切（层间切）。","集合通信四个原语：all-reduce（求和后所有人都有）、all-gather（拼起来）、reduce-scatter（求和后分片）、broadcast。"],"a":0,"why":"没有监控，线上问题只能靠猜。"}]},
  "D72":{"know":["Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。","没有监控，线上问题只能靠猜。"],"quiz":[{"q":"哪条说明直接对应「监控：Prometheus 抓指标 + 简单看板」？","o":["「服务起来了但外面访问不到」只有三种原因：绑错了地址、防火墙拦了、端口没映射到外面。","排障不是靠灵感，是靠固定套路：现象 → 假设 → 验证 → 根因 → 预防。四类高频故障（端口冲突 / 权限 / 磁盘满 / OOM）各有一套标准命令。","Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。"],"a":2,"why":"没有监控，线上问题只能靠猜。"}]},
  "D73":{"know":["Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。","没有监控，线上问题只能靠猜。"],"quiz":[{"q":"哪条说明直接对应「监控：Prometheus 抓指标 + 简单看板」？","o":["Docker 把「程序 + 它需要的所有东西」打包成一个镜像，跑到哪台机器都一样。镜像 = 只读模板，容器 = 它跑起来的一个实例。","Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。","Dockerfile 是「怎么造这个镜像」的菜谱。写的顺序决定了构建快不快、镜像大不大。"],"a":1,"why":"没有监控，线上问题只能靠猜。"}]},
  "D74":{"know":["Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。","分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。","没有监控，线上问题只能靠猜。"],"quiz":[{"q":"哪条说明直接对应「监控：Prometheus 抓指标 + 简单看板」？","o":["Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。","Transformer 是现在所有 LLM 的结构。它把一句话拆成 token，每个 token 都能「看到」其他所有 token（这就是 attention），然后一层层算下去。","KV cache 是把已经算过的 Key 和 Value 存起来，后面每生成一个 token 直接拿来用，不用把前面的上下文重算一遍。"],"a":0,"why":"没有监控，线上问题只能靠猜。"}]},
  "D75":{"know":["投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","面试失败的信息量比成功大。"],"quiz":[{"q":"哪条说明直接对应「投递节奏与面试复盘」？","o":["投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","PagedAttention 把 KV cache 切成固定大小的 block，像操作系统管理内存分页一样按需分配、用 block table 做映射。","continuous batching 是「不等整批做完就换人」：谁的请求结束了，立刻塞新请求进去，让 GPU 一直有活干。"],"a":0,"why":"面试失败的信息量比成功大。"}]},
  "D76":{"know":["Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。","显存峰值、GPU 利用率、是否降频——这三个决定你的数据是不是被硬件拖累的。","没有监控，线上问题只能靠猜。"],"quiz":[{"q":"哪条说明直接对应「监控：Prometheus 抓指标 + 简单看板」？","o":["SGLang 的 RadixAttention 用基数树管理 KV 前缀，比线性 prefix cache 更能复用「部分相同」的前缀。","分别统计首个有效输出延迟、平均生成间隔和相邻 token 间隔。","Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。"],"a":2,"why":"没有监控，线上问题只能靠猜。"}]},
  "D77":{"know":["并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。","Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。","拐点之前加并发是赚的，之后只是把延迟堆上去。"],"quiz":[{"q":"哪条说明直接对应「并发扫描与吞吐-延迟曲线的拐点」？","o":["kind 用 Docker 容器当 K8s 节点，几分钟就能在本机起一个真集群。","并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。","要让 Pod 用 GPU，集群必须有 NVIDIA device plugin，然后在 yaml 里声明 nvidia.com/gpu: 1。"],"a":1,"why":"拐点之前加并发是赚的，之后只是把延迟堆上去。"}]},
  "D78":{"know":["kind 用 Docker 容器当 K8s 节点，几分钟就能在本机起一个真集群。","学 K8s 不需要买云，本地就能练。"],"quiz":[{"q":"哪条说明直接对应「kind 起本地集群」？","o":["kind 用 Docker 容器当 K8s 节点，几分钟就能在本机起一个真集群。","ZeRO 把「优化器状态 / 梯度 / 参数」分片到各卡上，Stage 1/2/3 分别切这三样；FSDP 是 PyTorch 对 ZeRO-3 的实现。","张量并行按 hidden 维切权重（层内切），流水并行按层切（层间切）。"],"a":0,"why":"学 K8s 不需要买云，本地就能练。"}]},
  "D79":{"know":["K8s 用几个对象描述「跑什么、跑几个、怎么访问」：Pod（最小单位）、Deployment（管副本和滚动更新）、Service（稳定入口）、ConfigMap（配置）。","平台岗的第一道门槛；推理服务的扩缩容也在这里。"],"quiz":[{"q":"哪条说明直接对应「K8s 核心对象：Pod / Deployment / Service / ConfigMap」？","o":["Linux 里「服务」就是一个在后台跑的进程。排查任何服务问题，都是同一个四步：起服务 → 查端口 → 看日志 → 停服务。","「服务起来了但外面访问不到」只有三种原因：绑错了地址、防火墙拦了、端口没映射到外面。","K8s 用几个对象描述「跑什么、跑几个、怎么访问」：Pod（最小单位）、Deployment（管副本和滚动更新）、Service（稳定入口）、ConfigMap（配置）。"],"a":2,"why":"平台岗的第一道门槛；推理服务的扩缩容也在这里。"}]},
  "D80":{"know":["requests 是「至少要给我多少」，limits 是「最多能用多少」。超 limits 会被限流或杀掉。","不设 limits，一个 Pod 能把整台机器吃满，拖死其他服务。"],"quiz":[{"q":"哪条说明直接对应「requests / limits 与 QoS」？","o":["HTTP 就是「发一个请求，收一个响应」。推理服务特殊在：响应不是一次给完，是一直流着给。","Docker 把「程序 + 它需要的所有东西」打包成一个镜像，跑到哪台机器都一样。镜像 = 只读模板，容器 = 它跑起来的一个实例。","requests 是「至少要给我多少」，limits 是「最多能用多少」。超 limits 会被限流或杀掉。"],"a":2,"why":"不设 limits，一个 Pod 能把整台机器吃满，拖死其他服务。"}]},
  "D81":{"know":["K8s 用几个对象描述「跑什么、跑几个、怎么访问」：Pod（最小单位）、Deployment（管副本和滚动更新）、Service（稳定入口）、ConfigMap（配置）。","排障不是靠灵感，是靠固定套路：现象 → 假设 → 验证 → 根因 → 预防。四类高频故障（端口冲突 / 权限 / 磁盘满 / OOM）各有一套标准命令。","平台岗的第一道门槛；推理服务的扩缩容也在这里。"],"quiz":[{"q":"哪条说明直接对应「K8s 核心对象：Pod / Deployment / Service / ConfigMap」？","o":["tcpdump 把网卡上真实流动的包打印出来。抓一次请求，能亲眼看到 TCP 三次握手和 HTTP 报文。","K8s 用几个对象描述「跑什么、跑几个、怎么访问」：Pod（最小单位）、Deployment（管副本和滚动更新）、Service（稳定入口）、ConfigMap（配置）。","Transformer 是现在所有 LLM 的结构。它把一句话拆成 token，每个 token 都能「看到」其他所有 token（这就是 attention），然后一层层算下去。"],"a":1,"why":"平台岗的第一道门槛；推理服务的扩缩容也在这里。"}]},
  "D82":{"know":["要让 Pod 用 GPU，集群必须有 NVIDIA device plugin，然后在 yaml 里声明 nvidia.com/gpu: 1。","投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","不声明就永远调度不到有卡的节点。"],"quiz":[{"q":"哪条说明直接对应「GPU 调度：device plugin、nvidia.com/gpu、资源声明」？","o":["要让 Pod 用 GPU，集群必须有 NVIDIA device plugin，然后在 yaml 里声明 nvidia.com/gpu: 1。","MQA（多查询）和 GQA（分组查询）让多个 Query 头共享同一组 K/V，从而把 KV cache 按倍数砍小。","PagedAttention 把 KV cache 切成固定大小的 block，像操作系统管理内存分页一样按需分配、用 block table 做映射。"],"a":0,"why":"不声明就永远调度不到有卡的节点。"}]},
  "D83":{"know":["kind 用 Docker 容器当 K8s 节点，几分钟就能在本机起一个真集群。","学 K8s 不需要买云，本地就能练。"],"quiz":[{"q":"哪条说明直接对应「kind 起本地集群」？","o":["用相同请求对比完整部署方案。","SGLang 的 RadixAttention 用基数树管理 KV 前缀，比线性 prefix cache 更能复用「部分相同」的前缀。","kind 用 Docker 容器当 K8s 节点，几分钟就能在本机起一个真集群。"],"a":2,"why":"学 K8s 不需要买云，本地就能练。"}]},
  "D84":{"know":["项目 README 是面试官复现项目的入口：约束、方法、结论、复现方式。","没有文档的项目等于没做过。"],"quiz":[{"q":"哪条说明直接对应「项目 README 与实验复现路径」？","o":["成本 = 卡时单价 × 耗时 / 产出 token 数，最终折算成「元 / 百万 token」。","项目 README 是面试官复现项目的入口：约束、方法、结论、复现方式。","K8s 用几个对象描述「跑什么、跑几个、怎么访问」：Pod（最小单位）、Deployment（管副本和滚动更新）、Service（稳定入口）、ConfigMap（配置）。"],"a":1,"why":"没有文档的项目等于没做过。"}]},
  "D85":{"know":["并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。","拐点之前加并发是赚的，之后只是把延迟堆上去。"],"quiz":[{"q":"哪条说明直接对应「并发扫描与吞吐-延迟曲线的拐点」？","o":["DDP（数据并行）把同一个模型复制到每张卡，把 batch 切开，每步结束用 all-reduce 把梯度汇总。","并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。","ZeRO 把「优化器状态 / 梯度 / 参数」分片到各卡上，Stage 1/2/3 分别切这三样；FSDP 是 PyTorch 对 ZeRO-3 的实现。"],"a":1,"why":"拐点之前加并发是赚的，之后只是把延迟堆上去。"}]},
  "D86":{"know":["显存峰值、GPU 利用率、是否降频——这三个决定你的数据是不是被硬件拖累的。","笔记本用电池会降频，测出来的 tok/s 直接打七折。"],"quiz":[{"q":"哪条说明直接对应「显存峰值、GPU 利用率、是否降频的判断」？","o":["显存峰值、GPU 利用率、是否降频——这三个决定你的数据是不是被硬件拖累的。","Git 是版本控制系统：它记录你每次改了什么，让你能回到任何一个历史版本。两个仓库（notes 放文档、lab 放代码）靠 push/pull 同步，不靠拷贝文件。","Linux 里「服务」就是一个在后台跑的进程。排查任何服务问题，都是同一个四步：起服务 → 查端口 → 看日志 → 停服务。"],"a":0,"why":"笔记本用电池会降频，测出来的 tok/s 直接打七折。"}]},
  "D87":{"know":["成本 = 卡时单价 × 耗时 / 产出 token 数，最终折算成「元 / 百万 token」。","业务方只关心这个数，它比 tok/s 更能说明方案好坏。"],"quiz":[{"q":"哪条说明直接对应「成本核算：元 / 百万 token」？","o":["WSL 的 GPU 不是 Linux 装的驱动，而是 Windows 驱动通过 /dev/dxg 注入进去的。链路是：Windows 驱动 → WSL 内核 → 容器。","HTTP 就是「发一个请求，收一个响应」。推理服务特殊在：响应不是一次给完，是一直流着给。","成本 = 卡时单价 × 耗时 / 产出 token 数，最终折算成「元 / 百万 token」。"],"a":2,"why":"业务方只关心这个数，它比 tok/s 更能说明方案好坏。"}]},
  "D88":{"know":["云卡按小时计费，开机就烧钱；脚本先写好、跑完立刻关机，是基本纪律。","一次忘记关机，预算就没了。"],"quiz":[{"q":"哪条说明直接对应「云卡成本控制与「开机即用、跑完即关」纪律」？","o":["模型大小、量化等级、显存占用三者是一组换算关系。4B 模型用 4bit 量化大约 2.5GB 权重，6GB 卡能跑，但上下文一长就吃紧。","云卡按小时计费，开机就烧钱；脚本先写好、跑完立刻关机，是基本纪律。","tcpdump 把网卡上真实流动的包打印出来。抓一次请求，能亲眼看到 TCP 三次握手和 HTTP 报文。"],"a":1,"why":"一次忘记关机，预算就没了。"}]},
  "D89":{"know":["简历上的项目描述写「约束 → 方法 → 结论」，而不是「负责 XX 模块」。","投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","前者证明判断力，后者只证明你在场。"],"quiz":[{"q":"哪条说明直接对应「简历：约束 - 方法 - 结论 三段式」？","o":["简历上的项目描述写「约束 → 方法 → 结论」，而不是「负责 XX 模块」。","用模型配置估算容量，再看启动日志与实测。","MQA（多查询）和 GQA（分组查询）让多个 Query 头共享同一组 K/V，从而把 KV cache 按倍数砍小。"],"a":0,"why":"前者证明判断力，后者只证明你在场。"}]},
  "D90":{"know":["显存峰值、GPU 利用率、是否降频——这三个决定你的数据是不是被硬件拖累的。","笔记本用电池会降频，测出来的 tok/s 直接打七折。"],"quiz":[{"q":"哪条说明直接对应「显存峰值、GPU 利用率、是否降频的判断」？","o":["显存峰值、GPU 利用率、是否降频——这三个决定你的数据是不是被硬件拖累的。","OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","用相同请求对比完整部署方案。"],"a":0,"why":"笔记本用电池会降频，测出来的 tok/s 直接打七折。"}]},
  "D91":{"know":["并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。","拐点之前加并发是赚的，之后只是把延迟堆上去。"],"quiz":[{"q":"哪条说明直接对应「并发扫描与吞吐-延迟曲线的拐点」？","o":["成本 = 卡时单价 × 耗时 / 产出 token 数，最终折算成「元 / 百万 token」。","K8s 用几个对象描述「跑什么、跑几个、怎么访问」：Pod（最小单位）、Deployment（管副本和滚动更新）、Service（稳定入口）、ConfigMap（配置）。","并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。"],"a":2,"why":"拐点之前加并发是赚的，之后只是把延迟堆上去。"}]},
  "D92":{"know":["OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","兼容它意味着任何现成客户端都能直接接你的服务。"],"quiz":[{"q":"哪条说明直接对应「OpenAI 兼容 API 与流式返回」？","o":["云卡按小时计费，开机就烧钱；脚本先写好、跑完立刻关机，是基本纪律。","OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","DDP（数据并行）把同一个模型复制到每张卡，把 batch 切开，每步结束用 all-reduce 把梯度汇总。"],"a":1,"why":"兼容它意味着任何现成客户端都能直接接你的服务。"}]},
  "D93":{"know":["continuous batching 是「不等整批做完就换人」：谁的请求结束了，立刻塞新请求进去，让 GPU 一直有活干。","静态 batch 要等最慢的那个，GPU 大量时间空转；连续批处理能把吞吐提高数倍。"],"quiz":[{"q":"哪条说明直接对应「continuous batching（连续批处理）为什么提吞吐」？","o":["continuous batching 是「不等整批做完就换人」：谁的请求结束了，立刻塞新请求进去，让 GPU 一直有活干。","Shell 脚本就是把你在终端里敲的一串命令写进文件，让它一次跑完。关键是出错要停、变量缺省要有默认值，否则它会带着错误一路跑下去。","Git 是版本控制系统：它记录你每次改了什么，让你能回到任何一个历史版本。两个仓库（notes 放文档、lab 放代码）靠 push/pull 同步，不靠拷贝文件。"],"a":0,"why":"静态 batch 要等最慢的那个，GPU 大量时间空转；连续批处理能把吞吐提高数倍。"}]},
  "D94":{"know":["PagedAttention 把 KV cache 切成固定大小的 block，像操作系统管理内存分页一样按需分配、用 block table 做映射。","不这么做，KV cache 会因「预留 + 碎片」浪费一半以上显存，能跑的并发直接砍半。"],"quiz":[{"q":"哪条说明直接对应「vLLM 架构与 PagedAttention（分页 + block table 映射）」？","o":["HTTP 是客户端和服务端说话的方式：请求（方法 + 路径 + 头 + 体）→ 响应（状态码 + 头 + 体）。推理服务的特殊之处是流式返回。","WSL 的 GPU 不是 Linux 装的驱动，而是 Windows 驱动通过 /dev/dxg 注入进去的。链路是：Windows 驱动 → WSL 内核 → 容器。","PagedAttention 把 KV cache 切成固定大小的 block，像操作系统管理内存分页一样按需分配、用 block table 做映射。"],"a":2,"why":"不这么做，KV cache 会因「预留 + 碎片」浪费一半以上显存，能跑的并发直接砍半。"}]},
  "D95":{"know":["OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。","兼容它意味着任何现成客户端都能直接接你的服务。"],"quiz":[{"q":"哪条说明直接对应「OpenAI 兼容 API 与流式返回」？","o":["把镜像导出成一个 tar 文件，拷到没有网络的机器上再导入。这是给客户内网交付的标准动作。","模型大小、量化等级、显存占用三者是一组换算关系。4B 模型用 4bit 量化大约 2.5GB 权重，6GB 卡能跑，但上下文一长就吃紧。","OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。"],"a":2,"why":"兼容它意味着任何现成客户端都能直接接你的服务。"}]},
  "D96":{"know":["投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","张量并行按 hidden 维切权重（层内切），流水并行按层切（层间切）。","面试失败的信息量比成功大。"],"quiz":[{"q":"哪条说明直接对应「投递节奏与面试复盘」？","o":["上下文长度和 batch 是两个直接乘在 KV cache 上的因子，也是压测里最先撞墙的两个旋钮。","投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","用模型配置估算容量，再看启动日志与实测。"],"a":1,"why":"面试失败的信息量比成功大。"}]},
  "D97":{"know":["张量并行按 hidden 维切权重（层内切），流水并行按层切（层间切）。","集合通信四个原语：all-reduce（求和后所有人都有）、all-gather（拼起来）、reduce-scatter（求和后分片）、broadcast。","单卡放不下模型时，这是唯一出路；Megatron 的核心。"],"quiz":[{"q":"哪条说明直接对应「张量并行 / 流水并行：切哪一维、通信代价」？","o":["张量并行按 hidden 维切权重（层内切），流水并行按层切（层间切）。","量化的三角：精度、显存、速度。省显存是确定的，质量会略降，速度不一定更快。","OpenAI 兼容 API 是事实标准：/v1/chat/completions，请求体 messages，响应可以是流式。"],"a":0,"why":"单卡放不下模型时，这是唯一出路；Megatron 的核心。"}]},
  "D98":{"know":["PagedAttention 把 KV cache 切成固定大小的 block，像操作系统管理内存分页一样按需分配、用 block table 做映射。","continuous batching 是「不等整批做完就换人」：谁的请求结束了，立刻塞新请求进去，让 GPU 一直有活干。","不这么做，KV cache 会因「预留 + 碎片」浪费一半以上显存，能跑的并发直接砍半。"],"quiz":[{"q":"哪条说明直接对应「vLLM 架构与 PagedAttention（分页 + block table 映射）」？","o":["显存峰值、GPU 利用率、是否降频——这三个决定你的数据是不是被硬件拖累的。","成本 = 卡时单价 × 耗时 / 产出 token 数，最终折算成「元 / 百万 token」。","PagedAttention 把 KV cache 切成固定大小的 block，像操作系统管理内存分页一样按需分配、用 block table 做映射。"],"a":2,"why":"不这么做，KV cache 会因「预留 + 碎片」浪费一半以上显存，能跑的并发直接砍半。"}]},
  "D99":{"know":["项目 README 是面试官复现项目的入口：约束、方法、结论、复现方式。","高频问题有固定套路：KV cache、PagedAttention、量化、吞吐与延迟、显存核算、K8s GPU。","没有文档的项目等于没做过。"],"quiz":[{"q":"哪条说明直接对应「项目 README 与实验复现路径」？","o":["Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。","项目 README 是面试官复现项目的入口：约束、方法、结论、复现方式。","HPA 根据指标自动调整副本数，比如 CPU 超过 70% 就多起一个 Pod。"],"a":1,"why":"没有文档的项目等于没做过。"}]},
  "D100":{"know":["KV 字节数 = 2 × 层数 × KV 头数 × 头维度 × 活跃 token 总数 × 元素字节数。","prefill 处理输入，decode 逐步生成。","能解释为什么 GQA 要用 KV 头数。"],"quiz":[{"q":"哪条说明直接对应「KV 缓存容量估算」？","o":["Linux 里所有东西都是文件，每个文件都有「谁能读、谁能写、谁能执行」三组权限。不懂这一条，后面所有「读不到 / 写不了 / 跑不起来」的问题都无从下手。","KV 字节数 = 2 × 层数 × KV 头数 × 头维度 × 活跃 token 总数 × 元素字节数。","Shell 脚本就是把你在终端里敲的一串命令写进文件，让它一次跑完。关键是出错要停、变量缺省要有默认值，否则它会带着错误一路跑下去。"],"a":1,"why":"能解释为什么 GQA 要用 KV 头数。"}]},
  "D101":{"know":["asyncio 是「单线程里同时等很多件事」。一个协程在等网络时会让出控制权，让别的协程先跑，所以 20 个请求不会变成 20 倍时间。","压测脚本必须能并发，否则你测的是「串行速度」，不是服务能力。"],"quiz":[{"q":"哪条说明直接对应「asyncio：事件循环、gather、Semaphore —— 压测脚本的地基」？","o":["asyncio 是「单线程里同时等很多件事」。一个协程在等网络时会让出控制权，让别的协程先跑，所以 20 个请求不会变成 20 倍时间。","HTTP 是客户端和服务端说话的方式：请求（方法 + 路径 + 头 + 体）→ 响应（状态码 + 头 + 体）。推理服务的特殊之处是流式返回。","WSL 的 GPU 不是 Linux 装的驱动，而是 Windows 驱动通过 /dev/dxg 注入进去的。链路是：Windows 驱动 → WSL 内核 → 容器。"],"a":0,"why":"压测脚本必须能并发，否则你测的是「串行速度」，不是服务能力。"}]},
  "D102":{"know":["高频问题有固定套路：KV cache、PagedAttention、量化、吞吐与延迟、显存核算、K8s GPU。","这些是筛人用的，答不上来直接出局。"],"quiz":[{"q":"哪条说明直接对应「10 个高频问题：KV cache / PagedAttention / 量化 / 吞吐延迟 / 显存核算 / K8s GPU …」？","o":["容器默认看不到显卡。要让容器用上 GPU，得让 Docker 认识 nvidia runtime，并在启动时声明 --gpus all。","把镜像导出成一个 tar 文件，拷到没有网络的机器上再导入。这是给客户内网交付的标准动作。","高频问题有固定套路：KV cache、PagedAttention、量化、吞吐与延迟、显存核算、K8s GPU。"],"a":2,"why":"这些是筛人用的，答不上来直接出局。"}]},
  "D103":{"know":["简历上的项目描述写「约束 → 方法 → 结论」，而不是「负责 XX 模块」。","推理/平台/训练三条线的岗位画像不同：推理看 KV cache 与工程权衡，平台看 K8s 与稳定性，训练看并行与显存。","前者证明判断力，后者只证明你在场。"],"quiz":[{"q":"哪条说明直接对应「简历：约束 - 方法 - 结论 三段式」？","o":["prefill 处理输入，decode 逐步生成。","简历上的项目描述写「约束 → 方法 → 结论」，而不是「负责 XX 模块」。","上下文长度和 batch 是两个直接乘在 KV cache 上的因子，也是压测里最先撞墙的两个旋钮。"],"a":1,"why":"前者证明判断力，后者只证明你在场。"}]},
  "D104":{"know":["高频问题有固定套路：KV cache、PagedAttention、量化、吞吐与延迟、显存核算、K8s GPU。","这些是筛人用的，答不上来直接出局。"],"quiz":[{"q":"哪条说明直接对应「10 个高频问题：KV cache / PagedAttention / 量化 / 吞吐延迟 / 显存核算 / K8s GPU …」？","o":["高频问题有固定套路：KV cache、PagedAttention、量化、吞吐与延迟、显存核算、K8s GPU。","量化家族三条线：AWQ、GPTQ 是权重量化（给 vLLM 这类 GPU 引擎用），GGUF 是 llama.cpp 的格式（给 CPU/低显存用）。","量化的三角：精度、显存、速度。省显存是确定的，质量会略降，速度不一定更快。"],"a":0,"why":"这些是筛人用的，答不上来直接出局。"}]},
  "D105":{"know":["投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","面试失败的信息量比成功大。"],"quiz":[{"q":"哪条说明直接对应「投递节奏与面试复盘」？","o":["投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","请求并发、调度上限和实际驻留 token 数分别记录。","并发从 1 扫到 32，画出「吞吐 vs 并发」和「延迟 vs 并发」两条曲线，找拐点。"],"a":0,"why":"面试失败的信息量比成功大。"}]},
  "D106":{"know":["项目 README 是面试官复现项目的入口：约束、方法、结论、复现方式。","没有文档的项目等于没做过。"],"quiz":[{"q":"哪条说明直接对应「项目 README 与实验复现路径」？","o":["requests 是「至少要给我多少」，limits 是「最多能用多少」。超 limits 会被限流或杀掉。","Prometheus 定时来抓你暴露的 /metrics，把时间序列存下来，再用 Grafana 画图。","项目 README 是面试官复现项目的入口：约束、方法、结论、复现方式。"],"a":2,"why":"没有文档的项目等于没做过。"}]},
  "D107":{"know":["项目 README 是面试官复现项目的入口：约束、方法、结论、复现方式。","没有文档的项目等于没做过。"],"quiz":[{"q":"哪条说明直接对应「项目 README 与实验复现路径」？","o":["集合通信四个原语：all-reduce（求和后所有人都有）、all-gather（拼起来）、reduce-scatter（求和后分片）、broadcast。","项目 README 是面试官复现项目的入口：约束、方法、结论、复现方式。","训练显存 = 参数 + 梯度 + 优化器状态 + 激活值。前三个按参数量算，激活值按 batch × 序列长度算。"],"a":1,"why":"没有文档的项目等于没做过。"}]},
  "D108":{"know":["项目 README 是面试官复现项目的入口：约束、方法、结论、复现方式。","没有文档的项目等于没做过。"],"quiz":[{"q":"哪条说明直接对应「项目 README 与实验复现路径」？","o":["项目 README 是面试官复现项目的入口：约束、方法、结论、复现方式。","Python 是后面所有工具的语言。这一步只要三样：类型注解让代码能读懂，dataclass 少写样板，venv + lock 让两台机器装出同样的环境。","asyncio 是「单线程里同时等很多件事」。一个协程在等网络时会让出控制权，让别的协程先跑，所以 20 个请求不会变成 20 倍时间。"],"a":0,"why":"没有文档的项目等于没做过。"}]},
  "D109":{"know":["简历上的项目描述写「约束 → 方法 → 结论」，而不是「负责 XX 模块」。","前者证明判断力，后者只证明你在场。"],"quiz":[{"q":"哪条说明直接对应「简历：约束 - 方法 - 结论 三段式」？","o":["Compose 用一个 yaml 描述「这条服务要起几个容器、它们怎么连」。一条命令全起，一条命令全停。","容器默认看不到显卡。要让容器用上 GPU，得让 Docker 认识 nvidia runtime，并在启动时声明 --gpus all。","简历上的项目描述写「约束 → 方法 → 结论」，而不是「负责 XX 模块」。"],"a":2,"why":"前者证明判断力，后者只证明你在场。"}]},
  "D110":{"know":["投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","面试失败的信息量比成功大。"],"quiz":[{"q":"哪条说明直接对应「投递节奏与面试复盘」？","o":["KV 字节数 = 2 × 层数 × KV 头数 × 头维度 × 活跃 token 总数 × 元素字节数。","prefill 处理输入，decode 逐步生成。","投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。"],"a":2,"why":"面试失败的信息量比成功大。"}]},
  "D111":{"know":["高频问题有固定套路：KV cache、PagedAttention、量化、吞吐与延迟、显存核算、K8s GPU。","这些是筛人用的，答不上来直接出局。"],"quiz":[{"q":"哪条说明直接对应「10 个高频问题：KV cache / PagedAttention / 量化 / 吞吐延迟 / 显存核算 / K8s GPU …」？","o":["共享前缀可复用已计算的完整 KV 块。","高频问题有固定套路：KV cache、PagedAttention、量化、吞吐与延迟、显存核算、K8s GPU。","量化家族三条线：AWQ、GPTQ 是权重量化（给 vLLM 这类 GPU 引擎用），GGUF 是 llama.cpp 的格式（给 CPU/低显存用）。"],"a":1,"why":"这些是筛人用的，答不上来直接出局。"}]},
  "D112":{"know":["投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","面试失败的信息量比成功大。"],"quiz":[{"q":"哪条说明直接对应「投递节奏与面试复盘」？","o":["投递不是一次性动作，是持续漏斗：投→面→复盘→改简历→再投。","压测方法学决定数据可不可信：固定输入输出长度、先预热、多轮取中位、记录环境。","请求并发、调度上限和实际驻留 token 数分别记录。"],"a":0,"why":"面试失败的信息量比成功大。"}]}
};
/* kid -> {text, level, stage, learnDay, useDays} */
function knowledgeMap(){
  const map = {};
  ROADMAP.forEach(s=>{
    s.know.forEach((k,i)=>{
      const kid = s.code + '-' + (i+1);
      map[kid] = {kid, stage:s.code, level:k[0], text:k[1], learnDay:null, useDays:[]};
    });
  });
  DAYS.forEach(d=>{
    const seen = [];
    d.tasks.forEach(t=>{
      (TASK_K[t.id] || []).forEach(kid=>{
        if(!map[kid] || seen.includes(kid)) return;
        seen.push(kid);
        const m = map[kid];
        if(!m.learnDay) m.learnDay = d;
        else if(m.learnDay !== d) m.useDays.push(d);
      });
    });
  });
  return map;
}
let KMAP = null;
function kmap(){ if(!KMAP) KMAP = knowledgeMap(); return KMAP; }

function dayKids(day){
  const set = [];
  day.tasks.forEach(t=>(TASK_K[t.id]||[]).forEach(k=>{ if(!set.includes(k)) set.push(k); }));
  return set;
}


