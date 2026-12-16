// D1–14 双操作练习，D15–42 操作与验证，D43–112 实验及求职推演。序号与 DAYS 对齐。
const LESSONS = [
  /* D1 */ ["打开 PowerShell，找到 Ubuntu","先确认电脑上装了哪套 Linux，再用自检脚本记录它能运行哪些工具。","WSL 能让你在 Windows 里运行 Linux，Ubuntu 是其中一种 Linux 系统。按下 Windows 键，搜索并打开 PowerShell。把下面这行粘贴进去，按回车。","PowerShell","wsl -l -v","找到名字带 Ubuntu 的那一行。Stopped 表示还没启动，Running 表示正在运行。","如果只看到 docker-desktop，不要用它做练习。在 PowerShell 运行 wsl --status 查看状态，记录提示。","核对仓库并自检","在 PowerShell 输入 wsl -d Ubuntu-24.04，把名称换成上一步显示的 Ubuntu。出现带 $ 的提示符后再执行下面的命令。~ 是 Linux 用户的主目录，/mnt/d 对应 Windows 的 D 盘。","WSL · Bash","git -C ~/ai-infra-lab status -sb\nif [ -f ~/ai-infra-lab/lab/env-check.sh ]; then\n  bash ~/ai-infra-lab/lab/env-check.sh\nelse\n  bash /mnt/d/infra-lab/lab/env-check.sh\nfi\necho \"exit=$?\"","git 显示分支和改动。自检里 OS 是系统，KERNEL 是内核，MEM_AVAILABLE 是可用内存。工作机 GPU 为 none 且 exit=0 就正常。","提示 not a git repository 时，先在 PowerShell 用 git -C D:\\infra-lab status -sb 核对 Windows 副本。可先跑 /mnt/d 下的脚本，在笔记标明 WSL 副本待同步，不要覆盖现有目录。"],
  /* D2 */ ["创建两个练习文件","配置文件谁能读？两个文件哪个更大？用同一对文件练习看权限、排大小，最后用自己的话解释结果。","打开 Ubuntu，在同一个窗口完成两步。先复制运行下面四行，找到 a 和 b，再对照下方的拆解读每一行。","WSL · Bash","work=$(mktemp -d)\nprintf 'demo\\n' > \"$work/a\"\nprintf 'model config\\n' > \"$work/b\"\nls -l \"$work\"","a 有 5 字节，b 有 13 字节。保持这个窗口打开，让下一步能继续使用 $work。","如果只粘贴了后几行，先从 work= 开始重新运行整段。work 是这个窗口里的变量，换窗口后需要重新创建。","查权限，再按大小排序","继续用上一步的 Ubuntu 窗口。先只改 a 的权限，再把 a 和 b 按字节数排序。换过窗口就先回第一步重新创建文件。","WSL · Bash","chmod 600 \"$work/a\"\nstat -c '%a %A' \"$work/a\"\nchmod 644 \"$work/a\"\nstat -c '%a %A' \"$work/a\"\nfind \"$work\" -type f -printf '%s %p\\n' | sort -rn","你能指出 600 变成 644 后哪两组多了 r，也能解释 b 为什么排在 a 前面。把 -rn 改成 -n，再看第一行是否变成 a。","提示找不到文件时，回第一步在同一窗口重建练习目录。权限看起来没变时，对照两次 stat 的后六个字符。顺序不对时，确认 %s 在最前面，且 -rn 里的 n 没有漏掉。"],
  /* D3 */ ["启动你的第一个本地服务","服务是一段持续等待请求的程序。今天用 Python 模拟一个推理服务，学会判断它是否真的在工作。","打开 Ubuntu 终端 A。用一个空目录提供测试页面，只允许本机连接。运行后保持这个窗口打开。","WSL · 终端 A","python3 -m http.server 8000 --bind 127.0.0.1 --directory \"$(mktemp -d)\"","出现 Serving HTTP on 127.0.0.1。没有回到命令提示符，说明服务仍占着前台。","报 Address already in use 就换 8001，后面的检查也改成相同端口。","从另一个窗口访问","再开一个同一发行版的终端 B。ss 查有没有程序在听，curl 发一条真实的 HTTP 请求。","WSL · 终端 B","ss -lntp 'sport = :8000'\ncurl -i http://127.0.0.1:8000/","看到 LISTEN 和 200 OK。回 A 按 Ctrl+C，再次检查，监听行应消失。","如果 curl 拒绝连接，确认 A 还在运行，两边端口相同，且 B 也在 Ubuntu 内。"],
  /* D4 */ ["把连接问题分成三层","地址解析、建立连接、收到 HTTP 响应是三件事。逐层确认，比遇到报错就重启更有用。","在终端 A 重启昨天的本地服务。127.0.0.1 只指向当前机器。","WSL · 终端 A","python3 -m http.server 8000 --bind 127.0.0.1 --directory \"$(mktemp -d)\"","终端停在 Serving HTTP 一行。","如果昨天的服务还在运行，可直接用它。","读懂请求过程","在 B 中先查询 localhost 能解析到什么地址，再指定 IPv4 请求首页。","WSL · 终端 B","getent hosts localhost\nss -lntp 'sport = :8000'\ncurl -4 -v http://localhost:8000/","把解析出的地址、Connected to 和 HTTP 200 各记一行。结束后回 A 按 Ctrl+C。","localhost 可能优先显示 ::1，这是 IPv6 回环地址。用 127.0.0.1 复查 IPv4。"],
  /* D5 */ ["复现一次端口冲突","同一地址和端口通常只能由一个服务监听。今天练习通过证据找到冲突，不随意停止其他人的进程。","先用 ss 确认 8000 没有监听者，再启动自己的服务。若已有其他进程，两步都换到空闲端口。","WSL · 终端 A","ss -lntp 'sport = :8000'\npython3 -m http.server 8000 --bind 127.0.0.1 --directory \"$(mktemp -d)\"","先只有表头，随后看到 Serving HTTP。","若端口已被别人使用，换一个端口重新开始。","验证根因并恢复","在另一个窗口启动第二个服务。比较报错和 ss 的 users 字段。只在终端 A 按 Ctrl+C，再重试第二个服务。","WSL · 终端 B","python3 -m http.server 8000 --bind 127.0.0.1 --directory \"$(mktemp -d)\"\nss -lntp 'sport = :8000'","第二个服务首次报 Address already in use。释放后能启动，说明是监听冲突。最后按 Ctrl+C 收尾。","若看不到 PID，确认两个终端属于同一发行版和同一用户。记录错误原文，不要猜 PID。"],
  /* D6 */ ["确认家里的显卡能被识别","先在 Windows 确认 3060，再在 Ubuntu 确认 WSL 能看到同一设备，以便定位以后模型启动失败的原因。","给 Y9000P 插电，在 PowerShell 查询设备名、总显存、空闲显存和驱动。空闲显存才是此刻可用于实验的参考值。","PowerShell","nvidia-smi --query-gpu=name,memory.total,memory.free,driver_version --format=csv\nwsl -l -v","记录 GPU 名称和总量，确认 Ubuntu 版本列为 2。","若 Windows 都无法识别，记录驱动状态，先做无卡练习。","在 Linux 内交叉验证","打开 Ubuntu，同样查询显卡。/dev/dxg 是 WSL 暴露给 Linux 的 GPU 设备接口。","WSL · Bash","ls -l /dev/dxg\nnvidia-smi --query-gpu=name,memory.total,memory.free,driver_version --format=csv","两边型号和总显存应一致，空闲值可能因桌面程序变化。","如果只在 WSL 找不到命令，试 /usr/lib/wsl/lib/nvidia-smi。不要在 WSL 里另装 Linux 显卡驱动。"],
  /* D7 */ ["对照两台机器的自检结果","同一个脚本在有卡和无卡机器上都能退出，才方便在工作日开发、周末验证。","找到 D1 工作机的记录。在家用 WSL 查看当前脚本版本并做语法检查，必要时改用 D 盘副本。","WSL · Bash","cd ~/ai-infra-lab && git log -1 --oneline\nbash -n lab/env-check.sh","没有语法报错。记下仓库版本，以免把脚本差异误认为机器差异。","找不到脚本时按 D1 核对两个工作副本。","读懂退出码","运行脚本后立刻查看上一条命令的退出状态，0 表示脚本正常结束。","WSL · Bash","bash lab/env-check.sh\necho \"exit=$?\"","列出系统、Python、GPU 三项差异，标记工作机缺 GPU 为预期，写下下周第一次操作。","退出码只能说明脚本是否跑完。GPU 为 query failed 时继续按 D6 排查。"],
  /* D8 */ ["隔离 Python 依赖","虚拟环境把本项目的第三方库放在独立目录里，避免不同项目互相覆盖版本。","在 WSL 的实验仓库根目录创建并进入 .venv。每次新开终端都需要重新执行 source 那一行。","WSL · Bash","cd ~/ai-infra-lab && python3 -m venv .venv\nsource .venv/bin/activate\npython -c \"import sys; print(sys.executable)\"","路径应包含 ai-infra-lab/.venv/bin/python。","若出现 ensurepip unavailable，先确认已安装与 Python 版本匹配的 venv 组件，暂不在系统 Python 安装依赖。","安装并记录版本","确认环境路径正确后，用当前解释器安装 requirements 中列出的基础包。freeze 输出实际解析出的版本。","WSL · 已激活 .venv","python -m pip install -r requirements-base.txt && python -m pip check\npython -m pip freeze","看见 fastapi、uvicorn、httpx。确认无冲突后把 freeze 输出保存到交付文件。","安装失败时先读第一条错误，核对网络和 Python 版本。GPU 服务以后使用单独环境。"],
  /* D9 */ ["让请求并发执行","并发让等待时间重叠。信号量控制有多少任务可以同时占用资源，防止一次发出过多请求。","把下面代码保存到实验仓库的 lab/asyncio_demo.py。asyncio.sleep 模拟等待网络，async with 会自动归还名额。","Python · 文件内容","import asyncio, time\n\nasync def run(limit):\n    gate = asyncio.Semaphore(limit)\n    async def one():\n        async with gate:\n            await asyncio.sleep(0.5)\n    start = time.perf_counter()\n    await asyncio.gather(*(one() for _ in range(20)))\n    print(limit, round(time.perf_counter()-start, 2))\n\nasyncio.run(run(20))\nasyncio.run(run(5))","每次 run 创建 20 个任务，任务进入等待区前需先获得一个名额。","不要把文件命名为 asyncio.py，否则可能覆盖标准库的导入。","比较两组墙钟时间","在实验仓库根目录执行。先预测 20 个名额和 5 个名额各要分几批。","WSL · Bash","python3 lab/asyncio_demo.py","第一组约 0.5 秒，第二组约 2 秒。写出 20 ÷ 5 = 4 批的原因。","若两组都接近 10 秒，检查是否用了阻塞式 time.sleep，或在循环中逐个 await。"],
  /* D10 */ ["写一个能报告状态的服务","健康检查告诉调用方服务是否可访问。指标接口可以回答刚才到底有几次请求到达，暂时不需要 GPU。","在实验仓库新建 lab/app.py。装饰器把 URL 和处理函数关联起来，计数器只在当前进程内有效。","Python · lab/app.py","from fastapi import FastAPI\nfrom fastapi.responses import PlainTextResponse\n\napp = FastAPI()\ncalls = 0\n\n@app.get(\"/health\")\ndef health():\n    global calls\n    calls += 1\n    return {\"ok\": True}\n\n@app.get(\"/metrics\")\ndef metrics():\n    return PlainTextResponse(f\"demo_health_total {calls}\\n\")","保存后，从实验仓库根目录运行 .venv/bin/python -m uvicorn lab.app:app --port 8000。","报找不到 lab.app 时检查当前目录和文件名，冒号后面是实例名 app。","验证两次请求","保留服务窗口。在另一个 Ubuntu 终端依次查询健康状态和指标。","WSL · 终端 B","curl -s http://127.0.0.1:8000/metrics\ncurl -s http://127.0.0.1:8000/health\ncurl -s http://127.0.0.1:8000/health\ncurl -s http://127.0.0.1:8000/metrics","健康接口返回 ok，最后的计数比最初多 2。","若数字归零，检查服务是否在两次请求中间重启过。"],
  /* D11 */ ["让回答逐段出现","SSE 在一次 HTTP 响应里连续发送事件。先模拟两个有间隔的片段，才能看懂首个输出延迟。","将示例追加到 D10 的 lab/app.py。yield 每次发出一个事件，空行标记事件结束。保存后重启 uvicorn。","Python · 追加到 lab/app.py","import asyncio, json\nfrom fastapi.responses import StreamingResponse\n\n@app.post(\"/v1/chat/completions\")\nasync def chat():\n    async def stream():\n        for text in [\"你\", \"好\"]:\n            await asyncio.sleep(0.4)\n            part = {\"choices\":[{\"delta\":{\"content\":text}}]}\n            yield \"data: \" + json.dumps(part, ensure_ascii=False) + \"\\n\\n\"\n        yield \"data: [DONE]\\n\\n\"\n    return StreamingResponse(stream(), media_type=\"text/event-stream\")","服务启动后在另一个终端测试。这个 mock 只演示传输，不读取模型。","如果有重复路由，先检查是否追加了两次。","关闭客户端缓冲","curl 的 -N 要求立即显示收到的数据。观察两条事件之间的停顿。","WSL · 终端 B","curl -N -X POST http://127.0.0.1:8000/v1/chat/completions","先出现“你”，再出现“好”，最后 [DONE]。事件块不等同于模型 token。","404 检查路径，405 检查是否用 POST，输出一次出现时先查客户端或代理缓冲。"],
  /* D12 */ ["固定第一组测试问题","相同模型对不同输入的生成耗时可能不同。给每个问题一个编号，后续每轮都能重放同一批输入。","在 data/prompts.jsonl 保存五行独立 JSON。前两行如下，另外三行分别写分类、摘要和格式转换问题。","JSONL · 每行一条","{\"id\":\"p01\",\"prompt\":\"只回答数字，12 加 7 等于多少？\"}\n{\"id\":\"p02\",\"prompt\":\"用一句话解释什么是端口。\"}","每行都带不同的 id，不要把各行包成数组，不要放私人或公司数据。","文本中出现双引号时要转义。空行也不能当作 JSON。","检查输入可重放","在项目根目录运行。先给这组请求约定相同的输出上限 128 和思考开关，在实验记录中注明。","WSL · Bash","python3 -c \"import json; a=[json.loads(x) for x in open('data/prompts.jsonl')]; print(len(a),len({x['id'] for x in a}))\"","两个数字都为 5。第一个是行数，第二个是不同 ID 的数量。","若数量不同，先排除重复 ID，不要静默丢掉一行。"],
  /* D13 */ ["让本地模型回答第一个问题","今天只验证本地推理链路。Q4 表示低位宽量化，能降低权重占用，实际还要为上下文和运行时留显存。","在家用机打开已安装 Ollama 的终端，先看版本及本地列表。若未安装，先用下方官方入口安装，确认磁盘和下载条件。","Ollama 所在终端","ollama --version\nollama list\nnvidia-smi","知道 Ollama 可用、服务正在运行，并记下加载前的空闲显存。","若连接失败，先启动 Ollama 应用。Windows 和 WSL 不要同时启动两个实例。","发送并核对模型","第一次运行可能要下载权重。请求后立即检查模型详情与 CPU/GPU 分配，按实际标签登记量化。","Ollama 所在终端","ollama run qwen3:4b \"只回答数字，12 加 7 等于多少？ /no_think\"\nollama show qwen3:4b\nollama ps\nnvidia-smi","得到回答，记录实际量化、设备分配、显存和耗时。不能凭 4b 名称判断是 Q4。","若显存不足，先关闭自己的其他模型进程，改用 qwen3:1.7b 验证流程，并将 4B 标待测。"],
  /* D14 */ ["分开记录冷启动和热请求","第一次请求可能包含加载权重的耗时。把这部分分开，才能公平比较模型已经驻留时的速度。","确认模型已经下载。若是自己的独占测试实例，用 ollama stop 卸载当前模型，再发请求，保留详细输出。","Ollama 所在终端","ollama stop qwen3:4b\nollama run qwen3:4b --verbose \"只回答数字，12 加 7 等于多少？ /no_think\"","记录 load duration、total duration、eval count 和 eval rate。","若 D13 使用了小模型，替换两步中全部的模型名。","立即复测同一请求","不再卸载，连跑两次。把三组数据对照，确认模型仍然驻留。","Ollama 所在终端","ollama run qwen3:4b --verbose \"只回答数字，12 加 7 等于多少？ /no_think\"\nollama ps","将第一轮单列成冷启动，后两轮标为热请求。保存版本、问题 ID 和一条待验证猜想。","热请求较慢也要保留实测数值，先查生成长度、后台负载和是否发生卸载。"],
  /* D15 */ ["镜像是打包好的文件，容器是运行中的实例。端口映射把本机入口接到容器。","WSL 运行 docker version，确认同时显示 Client 和 Server。建一个空目录后在里面执行。","左侧 8080 是宿主端口，右侧 80 是容器端口。启动后读取一次日志，最后只停止本次实验。","Bash","mkdir -p web\necho hello > web/index.html\ndocker run --rm -d --name infra-demo -p 127.0.0.1:8080:80 -v \"$PWD/web:/usr/share/nginx/html:ro\" nginx:alpine\ncurl http://127.0.0.1:8080\ndocker logs infra-demo\ndocker stop infra-demo","看到 hello，访问日志中有 GET。停容器后本地文件仍在。","若提示容器名已用，换新名字并同步修改 logs 和 stop。拒绝连接时先等启动完成。"],
  /* D16 */ ["把应用、依赖和启动命令封进同一镜像，就能在另一台电脑上重建服务。","从实验仓库根目录操作，确认 lab/app.py 已通过 D11 测试。镜像里只安装 mock 需要的依赖。","保存为 deploy/Dockerfile，随后在根目录执行 docker build -f deploy/Dockerfile -t infra-mock:v1 .","Dockerfile","FROM python:3.11-slim\nWORKDIR /app\nRUN pip install --no-cache-dir fastapi uvicorn\nCOPY lab/app.py lab/app.py\nCMD [\"python\",\"-m\",\"uvicorn\",\"lab.app:app\",\"--host\",\"0.0.0.0\",\"--port\",\"8000\"]","用 docker run --rm -p 127.0.0.1:8080:8000 infra-mock:v1 启动，另开窗口 curl http://127.0.0.1:8080/health 能读到 ok。","COPY 找不到文件时检查最后的点是否代表仓库根目录。把实际依赖版本固定后再做交付。"],
  /* D17 */ ["Compose 把一长串启动参数变成可复用的 YAML。健康检查能区分进程存在和接口可用。","使用 D16 的镜像。先关闭昨天占用 8080 的学习服务，运行 docker compose version。","以下内容保存到 deploy/compose.yml。从仓库根目录执行 docker compose -f deploy/compose.yml up -d。","YAML","services:\n  mock:\n    image: infra-mock:v1\n    ports: [\"127.0.0.1:8080:8000\"]\n    environment:\n      APP_ENV: study\n    healthcheck:\n      test: [\"CMD\",\"python\",\"-c\",\"import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/health')\"]\n      interval: 10s\n      timeout: 3s\n      retries: 3","用 docker compose -f deploy/compose.yml ps 看到 healthy；进入容器用 printenv APP_ENV 核对 study。","starting 时等一轮。若持续 unhealthy，先查容器内部端口是否为 8000。"],
  /* D18 */ ["容器的内存上限可以隔离一次故障。系统内存不足与 CUDA 显存不足需要分开判断。","只在自己的 Docker 练习环境做。先用 docker info 确认支持内存限制。不支持就只读下面的实验案例，别在宿主直接运行 Python 片段。","给独立容器设 64 MiB 的内存和同额的内存加交换上限，再申请 96 MiB。只查看这个容器。","Bash","docker run --name infra-oom-demo --memory=64m --memory-swap=64m python:3.11-slim python -c 'x=bytearray(96*1024*1024)'\ndocker inspect infra-oom-demo --format '{{.State.ExitCode}} {{.State.OOMKilled}}'","记录退出码、OOMKilled 和限制值。若看到 137 与 true，就有进程被内存限制终止的证据。","单看 137 无法确定根因。若报 MemoryError 但标志为 false，按实际结果记录。"],
  /* D19 */ ["离线交付要把镜像和启动配置一起带走。save 保留镜像层与标签，load 用于恢复。","在有 D16 镜像的环境检查 docker image inspect infra-mock:v1。选一个没有同名归档的目录。","导出后记录摘要，在单独的测试环境核验摘要再导入。","Bash","docker save -o infra-mock-v1.tar infra-mock:v1\nsha256sum infra-mock-v1.tar\n# 下面两行只在独立测试环境使用\ndocker load -i infra-mock-v1.tar\ndocker image inspect --format '{{.Id}}' infra-mock:v1","对照镜像 ID，启动后能访问 /health。不要把 tar 文件提交进仓库。","没有第二个环境时先记录导出和校验，将导入标成待验证。无需清空本机镜像。"],
  /* D20 */ ["WSL 能看见显卡，还需单独验证容器运行时能传递设备。","在家用 WSL 先看 nvidia-smi。确保容器环境支持 NVIDIA GPU，选择驱动兼容的 CUDA 镜像。","先检查容器能否查询显卡，再用已安装 CUDA 版 torch 的环境验证张量加法。","Bash","docker run --rm --gpus all nvidia/cuda:12.4.1-base-ubuntu22.04 nvidia-smi\npython -c \"import torch; print(torch.cuda.is_available()); print(torch.ones(2,device='cuda')+1)\"","设备名称匹配，张量输出两个 2。注明 Python 命令运行的位置，宿主张量成功不能替代容器内验证。","镜像与驱动不兼容时先更换版本。找不到 torch 就用已有的 GPU PyTorch 容器进行第二步。"],
  /* D21 */ ["复现能发现文档漏写的前提，例如当前目录、端口和版本。","在独立练习目录准备 Dockerfile 与 lab/app.py，先读文档，计时从第一条命令开始。","使用独立标签和端口重新构建。另开窗口请求 /health。","Bash","docker build -f deploy/Dockerfile -t infra-mock:rehearsal .\ndocker run --rm -p 127.0.0.1:18080:8000 infra-mock:rehearsal","curl http://127.0.0.1:18080/health 得到成功响应，记录真实耗时、缓存状态和漏写的步骤。","失败时记录第一个出错步骤，检查构建上下文和依赖。无需清理其他镜像。"],
  /* D22 */ ["张量可以理解成带形状和数据类型的多维表。维度依次为批量、头、序列、头维。","在单独的 CPU PyTorch 环境运行 python -c \"import torch; print(torch.__version__)\"。后续 Python 片段保存到当天 .py 文件再运行。","Q 表示查询，K 是匹配用的键，V 是要取出的内容。先计算一个张量的字节数。","Python","import torch\nq,k,v = [torch.randn(1,2,4,8) for _ in range(3)]\nprint(q.shape, q.dtype, q.numel()*q.element_size())","默认 float32，每个元素 4 字节。1×2×4×8 共 64 个元素，单个张量占 256 字节。","不要把 Q、K、V 三者总量当作单个张量。用 q.element_size() 核对字节数。"],
  /* D23 */ ["注意力把每个位置对历史位置的相关程度转成权重，再用权重混合 V。","复用 D22 的 q、k、v。自回归模型预测下一个词时看不到未来位置，所以要遮住主对角线右上方。","最后两维做矩阵乘法，按头维开方缩放。softmax 沿最后一维归一化。","Python","import torch\nq,k,v = [torch.randn(1,2,4,8) for _ in range(3)]\ns = q @ k.transpose(-1,-2) / (8**0.5)\nmask = torch.ones(4,4,dtype=torch.bool).triu(1)\na = s.masked_fill(mask,float('-inf')).softmax(-1)\nprint(a[0,0], a.sum(-1), (a @ v).shape)","概率每行之和约为 1，右上角为 0，输出形状与 q 一致。","如果每列和为 1，核对 softmax 维度；若有 NaN，检查是否把整行都遮住。"],
  /* D24 */ ["先处理整段输入叫 prefill，之后利用已保存的键和值逐个生成叫 decode。","在纸上给输入的四个 token 标号 1–4。把 KV cache 视为按层保存的历史 K 和 V。","按下表补出下一步的输入和缓存长度。首个输出来自预填充阶段末尾的预测。","推演表","阶段       本轮处理       本轮后 KV 长度    预测\nprefill    1 2 3 4         4               5\ndecode 1   5               5               6\ndecode 2   ?               ?               ?","第三行应为 6、6、7。用自己的话解释每步为什么仍需要读取历史。","区分已经预测出来的 token 和已经送入模型计算过的 token。"],
  /* D25 */ ["每层要保存 K 和 V 两份历史。GQA 里多个查询头共享一组 KV 头，算显存时只数 KV 头。","从 Qwen3-4B 配置找到层数 36、KV 头 8、头维 128。16 位缓存每个元素占 2 字节。","写成函数，先算单条 2048 token，再算八条互不共享的满长序列。","Python","def kv_mib(tokens, seqs=1, heads=8):\n    return 2*36*heads*128*tokens*seqs*2/1024**2\nprint(kv_mib(2048))\nprint(kv_mib(4096,8)/1024)","分别为 288 MiB 与 4.5 GiB。第二种情况还未计入权重和工作区。","量化权重为 4 位不说明 KV 也为 4 位，先核实缓存 dtype。"],
  /* D26 */ ["分组查询注意力让多组查询共用键和值。今天只变 KV 头数，观察比例。","在 D25 的同一个文件末尾追加下面两行，输入长度保持一致。","用同一个函数比较 8 个与 32 个 KV 头。","Python","for heads in (8,32):\n    print(heads,kv_mib(2048,heads=heads))","288 对 1152 MiB，后者是前者 4 倍。只说明 KV 占用比，不能推出整个模型显存减少四倍。","如果输出一样，检查公式里是否写死了 8。"],
  /* D27 */ ["理论缓存按 token 增长，进程总显存还包含权重和预先划好的空间，可能几乎不变。","家用机开两个窗口。在 A 中开始采样，在 B 用 D13 的同一模型分别输入短句和一段较长的公开文本。","发请求前后各保留几个采样点。在 B 使用 --verbose 获取 prompt eval count，保持生成上限一致。","终端 A","nvidia-smi --query-gpu=timestamp,memory.used,temperature.gpu --format=csv -l 1","按 Ctrl+C 结束，保存输入 token 数、生成长度、采样最大值和请求时间。","若字段不支持就写 N/A。每秒采样可能遗漏更短的峰值。"],
  /* D28 */ ["理论值和实测值的差异也是实验结果。先说明测量对象，再决定哪些数字能相减。","把 D25 的理论值和 D27 的两组采样并排，标明模型格式、缓存精度和运行时。","按下面问题写一段三句话复盘，只有测过的地方填数字。","笔记提纲","理论 KV 计算假设了哪些条件？\n采样记录的是设备总量还是单个进程？\n下一次只改变哪一个量，预计会看见什么？","能解释为什么用总显存减权重文件大小无法得到精确 KV 占用。","输出长度不同就标记这项混杂因素，避免硬凑线性关系。"],
  /* D29 */ ["API 接收请求，调度器选择这轮处理谁，执行器负责在设备上计算。","先用 D11 的 mock 服务读一条请求。它只有 HTTP 层，真实推理还需要在后面增加队列与计算。","按请求 ID 在纸上串起事件。画两根箭头区分请求进入和内容返回。","链路示意","用户 → HTTP 接口 → 等待队列 → 调度器 → GPU 执行器\n用户 ← SSE 数据块 ← 输出处理 ← 新 token","能指出网络慢、排队久、计算慢分别可能出现在什么位置。","首字时间包含多段耗时，只凭客户端一个数无法判断瓶颈。"],
  /* D30 */ ["分页把不定长的 KV 历史拆成定长块，逻辑相邻的 token 可以放在不相邻的物理块里。","假设每块能放 4 个 token，请求 A 有 6 个，B 有 3 个。不考虑共享。","照示例画出逻辑到物理块的对应关系，并划掉 A 结束后可回收的块。","纸上实验","空闲物理块  2、5、9、11\n请求 A      逻辑 0 → 5，逻辑 1 → 2\n请求 B      逻辑 0 → 9","A 结束后可回收 5 和 2。B 的映射不需要移动。A 最后一块原有 2 个空位。","先忽略前缀共享；被其他请求引用的块不会随一个请求结束立即释放。"],
  /* D31 */ ["连续批处理允许每轮重新安排请求，减少等待整批结束造成的空闲。","设单轮最多处理两个请求，A、B、C 分别还需生成 1、3、2 个 token，三者已准备好。","比较静态批处理与连续批处理。每轮每条序列生成一个 token，忽略预填充成本。","轮次推演","轮次    静态分批    连续批处理\n1       A B         A B\n2       B           B C\n3       B           B C\n4       C           —\n5       C           —","本例从五轮变成三轮。指出 C 在第二轮加入的原因。","真实服务还有输入处理和显存限制，不能把这里的轮数直接当成性能提升。"],
  /* D32 */ ["上下文上限管一条请求能有多长，调度上限管一轮最多处理多少条，显存预算限制引擎可用空间。","在 lab 根目录读启动脚本。用 bash -n 只检查语法，今天无须启动 GPU。","找到参数的环境变量和默认值，写下缩减顺序。","Bash","bash -n deploy/scripts/serve.sh\ngrep -E 'MAX_LEN|MAX_SEQS|GPU_UTIL|MODEL' deploy/scripts/serve.sh","读出 2048、2、0.80。输入连同模板和预留输出不能超过 2048。","显存不足先看空闲量与启动日志，再尝试 1024 和 1。不要盲目把预算拉满。"],
  /* D33 */ ["接口契约规定调用方发送什么，服务端返回什么。HTTP 错误和模型生成失败是两层问题。","在终端 A 运行 D11 的 mock，终端 B 向同一个地址分别发送 POST 和 GET。","比较状态码、Content-Type 和流结束标记。","Bash","url=http://127.0.0.1:8000/v1/chat/completions\ncurl -iN -X POST \"$url\"\ncurl -i \"$url\"","POST 得到 200 和 text/event-stream，GET 得到 405。","连接拒绝先查服务是否监听。404 表示 URL 路径不对，和 405 不同。"],
  /* D34 */ ["启动 vLLM 前要把模型服务和基础依赖分开。今天以收到模型列表为第一目标。","家用 WSL 进入实验仓库，运行 nvidia-smi。按仓库 README 创建独立 .venv-gpu，装好 requirements-gpu.txt。不要在工作机执行。","激活服务环境后检查版本，再用保守配置启动。首次下载需网络和可用磁盘。","WSL · Bash","source .venv-gpu/bin/activate\npython -m pip show vllm torch\nMAX_LEN=2048 MAX_SEQS=2 GPU_UTIL=0.80 bash deploy/scripts/serve.sh","另开终端运行 curl -fsS http://127.0.0.1:8000/v1/models，记录实际模型 ID 和启动日志里的 KV 容量。","若启动 OOM，先清理自己闲置的推理进程，再用 MAX_LEN=1024 MAX_SEQS=1 重试。4B 仍不可用就标记原因，用小模型验证流程。"],
  /* D35 */ ["流式服务会先发送角色信息或空增量，第一条事件不一定是首个有效输出。","保持 D34 服务运行。查 /v1/models，把示例 model 替换成返回的实际 ID。","在另一窗口发送短请求，留意 choices、delta、content 和结束事件。","Bash","curl -N http://127.0.0.1:8000/v1/chat/completions -H 'Content-Type: application/json' -d '{\"model\":\"Qwen/Qwen3-4B-AWQ\",\"messages\":[{\"role\":\"user\",\"content\":\"12+7 等于几？ /no_think\"}],\"max_tokens\":64,\"stream\":true,\"stream_options\":{\"include_usage\":true}}'","能辨认第一条非空内容和 [DONE]，从 usage 记录实际生成数。","模型名不匹配先核对 ID。若只看到思考片段，核实思考模式和输出预算。"],
  /* D36 */ ["用单调时钟量同一客户端内的间隔，可以避免系统时间校准带来的跳变。","在纸上列出请求发出、收到首个非空内容、最后内容和流关闭四个时刻。","设时刻单位是秒，实际输出 4 个 token，计算首字耗时和平均生成间隔。","算例","发送 0.00    首内容 0.30    末内容 0.45    关闭 0.48\nTTFT = 0.30 - 0.00\nTPOT = (0.45 - 0.30) / (4 - 1)","首字 300 ms，平均间隔 50 ms。关闭时间另算端到端耗时。","事件可能包含多个 token。没有真实 token 数时保留块间隔，不估算 TPOT。"],
  /* D37 */ ["解析 SSE 时要忽略空事件、角色和结束信号。传输分块可能切断 JSON，因此先按行重组。","用 D11 mock 的 data 行在本地做纯函数测试。下面的版本适用于每事件只有一行 JSON 的模型流。","把函数放进 bench/load_test.py。传入已完成解码的整行，后面再接 httpx 的 aiter_lines。","Python","import json\ndef content(line):\n    if not line.startswith(\"data:\"): return \"\"\n    data = line[5:].strip()\n    if not data or data == \"[DONE]\": return \"\"\n    choices = json.loads(data).get(\"choices\") or []\n    if not choices: return \"\"\n    return choices[0].get(\"delta\",{}).get(\"content\") or \"\"\nassert content(\"data: [DONE]\") == \"\"","再加角色、空 choices 和中文内容用例，只有内容行能触发首字计时。","JSONDecodeError 时保存脱敏后的事件结构，确认收到完整行。多行 data 需按空行分组。"],
  /* D38 */ ["限制并发是为了让每档负载可复现。失败也要有记录，否则最慢的请求反而消失。","基于 D9 的信号量和 D37 的 content 函数。在终端 A 启动 mock，B 使用基础虚拟环境。","在同一文件添加协程。用一个共享 AsyncClient 和 Semaphore，在 gather 中传入多个 one 调用。","Python","import httpx, asyncio, time\nasync def one(client, gate, url, payload):\n    async with gate:\n        start = time.perf_counter()\n        times = []\n        try:\n            async with client.stream(\"POST\",url,json=payload,timeout=20) as r:\n                r.raise_for_status()\n                async for line in r.aiter_lines():\n                    if content(line): times.append(time.perf_counter()-start)\n            return {\"ok\":bool(times),\"times\":times}\n        except httpx.HTTPError as e:\n            return {\"ok\":False,\"error\":type(e).__name__}","正常请求保留时间列表，错误 URL 也返回一条失败记录。","若真实流中途断开，额外检查是否收到了 [DONE]，未完整结束的请求单列。"],
  /* D39 */ ["先用确定的数字测试统计函数。只有一个输出时没有相邻间隔，填零会让平均值偏低。","新建 bench/test_metrics.py。把秒转成毫秒后再比较，浮点数允许极小误差。","保存并运行 python3 bench/test_metrics.py。","Python","import math\ndef tpot(first,last,n):\n    return (last-first)*1000/(n-1) if n>1 else None\nassert math.isclose(tpot(.30,.45,4),50)\nassert tpot(.3,.3,1) is None\nassert tpot(.3,.3,0) is None\nprint(\"ok\")","三个断言通过。再测达标数 8、耗时 2 秒时 Goodput 应为 4 req/s。","断言失败先核对单位和分母 n-1。"],
  /* D40 */ ["预热让初始化在计时窗口外完成。先在无卡 mock 上验证脚本，再占用周末 GPU 时间。","把 D38 的 one 和 content 保留在 bench/load_test.py。在基础环境运行 D11 的服务。","将以下入口加到同一文件，运行 python bench/load_test.py。真实模型阶段再替换 payload 和端点。","Python","async def run(n):\n    url=\"http://127.0.0.1:8000/v1/chat/completions\"\n    gate=asyncio.Semaphore(n)\n    async with httpx.AsyncClient() as c:\n        await one(c,gate,url,{})\n        start=time.perf_counter()\n        rows=await asyncio.gather(*(one(c,gate,url,{}) for _ in range(10)))\n        print(n,len(rows),sum(r[\"ok\"] for r in rows),time.perf_counter()-start)\n        with open(f\"data/raw/mock-{n}-{time.time_ns()}.jsonl\",\"w\") as f:\n            for row in rows: print(json.dumps(row),file=f)\n\nfor n in (1,2): asyncio.run(run(n))","两组各统计 10 条，预热未计入。并发 2 的耗时通常比并发 1 短。","若两组都迅速结束但成功数为 0，先检查 URL、服务状态和错误字段。"],
  /* D41 */ ["在真实服务上验证一小批请求，先排除协议不一致，再跑大规模实验。","启动 D34 服务，核对 D35 单请求。在 D40 的 run 中，把两处空字典参数都替换成 payload，文件名前缀改成 smoke。","在调用 one 前定义如下字典。先只测并发 1，检查数据再加 2。","Python · run 内","payload = {\"model\":\"Qwen/Qwen3-4B-AWQ\",\n           \"messages\":[{\"role\":\"user\",\"content\":\"用一句话介绍上海 /no_think\"}],\n           \"stream\":True,\"max_tokens\":64,\n           \"stream_options\":{\"include_usage\":True}}","逐请求保存时间和错误。另解析最后 usage 中的 completion_tokens，转换为 CSV；没有 token 数时 TPOT 留空。","重复同一提示会影响前缀缓存，筛选阶段应关闭缓存或明确记录缓存模式。"],
  /* D42 */ ["将设备采样和请求时间放到同一时间轴，才看得出延迟升高是否伴随资源变化。","在请求记录中补 time.time() 起始时间，耗时仍用 perf_counter。两个终端使用同一台家用机。","先启动采样，再在另一终端跑 D41，结束后按 Ctrl+C。用表格按时间画折线。","Bash","nvidia-smi --query-gpu=timestamp,memory.used,utilization.gpu,temperature.gpu --format=csv -l 1 > \"data/raw/gpu-$(date +%s).csv\"","折线图覆盖请求前、中、后，标清 MiB 与采样周期。","时间对不上时确认时区和秒/毫秒单位。不能用单调时钟值直接和日历时间相减。"],
  /* D43 */ ["同时换引擎和量化方式会引入两个变量。","列出 E1 的两个方案，固定基础模型、输入和设备，圈出不能保持一致的列。","方案 A　vLLM / AWQ / 4B\n方案 B　llama.cpp / GGUF Q4 / 4B","把结论限定在完整方案。模板、卸载或实际输出长度不一致时单列说明。"],
  /* D44 */ ["性能样本测速度，质量样本要有预先确定的答案或规则。","从 D12 取五个问题，先写评分标准再看回答，每题单独一行。","{\"id\":\"p01\",\"expected\":\"19\",\"rule\":\"去掉首尾空白后完全相等\"}","每题能判对错并附原因。五题只能作抽检，不能推断普遍精度。"],
  /* D45 */ ["E2 只比较量化等级。设备分配不同会让 CPU 速度混入结果。","查两份权重是否来自同一基础版本，固定 llama.cpp 版本、GPU 层数和上下文。","条件　Q4 / Q8 × short / medium\n记录　实际设备分配、输入数、输出数、显存采样、耗时","四个条件各有位置。Q8 无法同条件运行时记为受限，不能当作零吞吐。"],
  /* D46 */ ["一张图只回答一个问题。先用两个假数据点检查横轴和单位。","在基础环境将示例保存到 figures/plot.py，从仓库根目录运行。真实数据另存。","Python~import matplotlib.pyplot as plt\nplt.plot([1,2],[10,15],\"o-\")\nplt.xlabel(\"Concurrency\"); plt.ylabel(\"Output tok/s\")\nplt.title(\"Example only\"); plt.savefig(\"figures/example.png\")","横轴是并发数，纵轴是输出速度。图片保留 Example only，不放入真实结论。"],
  /* D47 */ ["预演只检查参数，不启动服务。先排除编号重复和输出文件覆盖。","用现有矩阵脚本查看每一行，逐个读出测试编号、方案、负载、并发和重复数。","Bash~python3 bench/matrix.py","有表头以及 28 行配置，重复 3 次共 84 轮。只选择本周 E1、E2 的 8 个点。"],
  /* D48 */ ["E1 用相同请求比较两种完整部署方式。","先跑 D34，再停止自己的 vLLM 服务。另用已安装的 llama-server 启动本地 GGUF，替换路径；通过 /v1/models 核对实际 ID。","Bash~llama-server -m ~/ai-infra/models/qwen3-4b-q4.gguf -c 2048 --port 8000","两套服务分别以短输入跑并发 1、2。记录三轮中位数和范围。工具没装时先看下方官方入口，别把 mock 当成实测。"],
  /* D49 */ ["更高精度可能提高显存占用，未必更快。","沿用 D48 的 llama-server，逐次更换同版本的 Q4、Q8 文件，按矩阵顺序发送相同的问题。","Q4　短输入 → 中输入\nQ8　短输入 → 中输入\n每轮　生成速度 / 显存最大值 / 卸载层数 / 正确题数","同一条件下才能比较；若 Q8 启动失败，保存错误和可用显存，标记该点未完成。"],
  /* D50 */ ["筛岗位先看每天要做什么，有些岗位同名但偏向底层开发。","选择五条真实招聘描述，把每个要求拆成动作、工具和可展示的证据。","岗位 / 地点 / 年限 / 必需技能 / 我的证据 / 缺口\n示例　部署服务 → Docker → D16 复现命令","五行都有来源和日期。个人记录只留在私有目录。"],
  /* D51 */ ["项目经历要让读者知道约束、选择和结果。","选 E1 的一个观察，用原始 CSV 核对，删掉未验证的比较级。","在 6GB 单卡上，固定＿＿，比较＿＿。\n观察到＿＿，因此在＿＿场景选用＿＿。\n证据文件与限制　＿＿","能从每个数字找到一行原始证据。没有结果时只写已完成的工作。"],
  /* D52 */ ["小批投递可以检验你的材料是否能说明岗位所需能力。","从 D50 选出最匹配的一至三个岗位。逐项核对年限、地点、附件和联系方式，自己决定是否提交。","日期 / 岗位 / 简历版本 / 渠道 / 实际状态 / 跟进日期","区分待投、已提交和已回复。没有提交回执就保留待确认状态。"],
  /* D53 */ ["客户端并发是外面同时发多少请求，调度上限是里面一轮最多处理多少条。","分别找出矩阵的 E3 和 E4。圈出每组只改变的那一列。","Bash~python3 bench/matrix.py | grep -E 'E3|E4'","E3 固定客户端 4，E4 在每个上限下改变客户端并发。两列不要混用。"],
  /* D54 */ ["吞吐和首字延迟的单位不同，拆成两张图更容易看清代价。","把各并发档的聚合值整理成 summary.csv。用 D46 的 matplotlib 脚本分别绘制两列。","concurrency,output_tps,ttft_ms,n\n每档三轮保留原始结果，汇总表写中位数","两图沿用同一并发轴，注明样本数和单位。没有可靠 P99 时先用中位数并标明。"],
  /* D55 */ ["同一客户端并发下改变调度上限，可以观察等待如何变化。","保持发压端并发 4。先执行下方第一档，结束并保存数据后再停止自己的服务，将 MAX_SEQS 改为 2、3、4。","Bash~MAX_SEQS=1 MAX_LEN=2048 PREFIX_CACHE=0 bash deploy/scripts/serve.sh","每档记录成功、失败、等待请求和吞吐。显存不足立即记下边界，不继续加压。"],
  /* D56 */ ["拐点是并发增加后吞吐收益变小、延迟代价明显上升的位置。","固定上限为 1，按 1、2、4、8 逐档发送，再把上限改为 2 重复。把 D54 两张图换成真实数据。","每档　并发 / 请求数 / 失败数 / 输出 tok/s / TTFT 分位\n比较　相邻吞吐增幅 与 延迟增幅","写出相邻档变化。曲线没有明显拐点就如实说明测量范围。"],
  /* D57 */ ["前缀缓存只能复用相同开头的完整块。相似语义不等于相同 token。","先构造两个只改末尾问题的请求和两个从开头就不同的请求。用模型 tokenizer 把长度校准到同一档。","共享组　同一段长文章 + 问题甲 / 问题乙\n独立组　等长文章甲 + 问题甲 / 等长文章乙 + 问题乙","检查真实模板后的 token 序列，保留独立后缀，避免把重复整条请求当作前缀效果。"],
  /* D58 */ ["达成率表示所有请求中满足条件的比例，Goodput 表示每秒完成多少达标请求。","先按成功、首字小于 800 ms、平均间隔小于 50 ms 判断单条请求。少于两个输出 token 单列。","Python~good, sent, seconds = 80,100,10\nprint(good/sent,good/seconds)","结果为 0.8 和 8。超时请求仍算在发送总数中，不能删除失败行。"],
  /* D59 */ ["计数器累计到现在。比较实验窗口时应读取结束值减开始值。","服务预热后查询一次，正式压测结束再查一次。不同版本以实际输出名为准。","Bash~curl -s http://127.0.0.1:8000/metrics | grep -E 'prefix_cache_(hits|queries)'","用命中增量除以查询增量。分母为零写 N/A；服务重启导致计数回退时重做窗口。"],
  /* D60 */ ["整批吞吐要用最早发送到最后结束的实际时长，不能把并行请求耗时相加。","从两条并发请求开始计算。只累加成功输出，窗口仍然包含超时等待。","Python~tokens=[80,120]\nstarts=[0,1]; ends=[4,5]\nprint(sum(tokens)/(max(ends)-min(starts)))","答案 40 tok/s。用同一个公式复核自己的 summary。"],
  /* D61 */ ["简历中的技术词要能关联到可复现的证据。","从私有投递表找一条反馈，选出一个含糊描述，换成自己的操作和验证办法。","原句　熟悉模型部署\n改写　用＿＿启动＿＿，通过＿＿检查服务，并记录＿＿","只写实测过的内容。无反馈时用招聘需求逐项自查。"],
  /* D62 */ ["比较四种组合可以区分缓存收益与负载差异。","使用 D57 的两类输入。每个组合重新起同版本服务、统一预热，再按 D59 对齐命中率和 TTFT。","Bash~PREFIX_CACHE=1 MAX_LEN=2048 bash deploy/scripts/serve.sh","分别改为 0、1，记录四个点的查询增量、命中增量和 TTFT。没有命中时先看实际前缀长度。"],
  /* D63 */ ["在线请求在意首字和持续输出，离线批量更在意总耗时。","从前序配置中选 A、B，先写死参数和负载，再各跑短、长场景。","A 短 / B 短　达成率、Goodput、失败数\nA 长 / B 长　总耗时、输出 tok/s、峰值采样","给出推荐和适用条件。两套都不达标时给出失败边界，不降低事先设定的目标。"],
  /* D64 */ ["网关接收客户端请求，再逐块转发上游内容。先用 mock 练习，不必每次运行模型。","把示例写入 deploy/gateway.py。保持 D11 在 8000，另开窗口运行 .venv/bin/python -m uvicorn deploy.gateway:app --port 9000。","Python~from fastapi import FastAPI, Request\nfrom fastapi.responses import StreamingResponse\nimport httpx, uuid\napp=FastAPI()\n@app.post(\"/chat\")\nasync def chat(req:Request):\n    body=await req.body()\n    rid=uuid.uuid4().hex\n    async def chunks():\n        async with httpx.AsyncClient() as c:\n            async with c.stream(\"POST\",\"http://127.0.0.1:8000/v1/chat/completions\",content=body,headers={\"Content-Type\":\"application/json\",\"X-Request-ID\":rid}) as r:\n                r.raise_for_status()\n                async for chunk in r.aiter_bytes(): yield chunk\n    return StreamingResponse(chunks(),media_type=\"text/event-stream\",headers={\"X-Request-ID\":rid})","用 curl -iN -X POST http://127.0.0.1:9000/chat 能逐段收到内容和请求 ID。这是本地练习，生产前还需处理上游错误。"],
  /* D65 */ ["连接超时发生在建立连接时，读取超时发生在等待下一块内容时。","在 D64 的客户端构造位置加入以下超时。D11 每块间隔约 0.4 秒，先设读取为 0.1 秒再改为 2 秒。","Python~timeout=httpx.Timeout(2.0,connect=1.0,read=0.1)\n# 使用 httpx.AsyncClient(timeout=timeout)","记录 ReadTimeout 和成功对照。对连接超时可用测试替身抛 httpx.ConnectTimeout；端口拒绝不是超时。"],
  /* D66 */ ["排队也有代价。给等待设置上限，过载时可明确拒绝新请求。","在网关模块创建一个信号量，请求进入时尝试获取。拿到后要在流结束或异常时释放。","Python~import asyncio\nfrom fastapi import HTTPException\ngate=asyncio.Semaphore(1)\nasync def admit():\n    try: await asyncio.wait_for(gate.acquire(),timeout=0.1)\n    except asyncio.TimeoutError: raise HTTPException(429,\"busy\")","在返回流前 await admit()，在生成器 finally 中 gate.release()。并发发两条 mock 请求，第二条应有可解释的拒绝。"],
  /* D67 */ ["客户端提前离开时，上游连接和并发名额都要释放。","保持 D66 的限流，向本地网关发送一条短超时请求，然后再发一条完整请求。","Bash~curl --max-time 0.2 -N -X POST http://127.0.0.1:9000/chat\ncurl -iN -X POST http://127.0.0.1:9000/chat","第一条主动断开，第二条应能完成。只记录请求 ID、耗时和状态，若持续 429 就检查释放路径。"],
  /* D68 */ ["排障案例要能从现象追到原因，并提供修复后的证据。","选 D65 的一条超时，按四个问题录一段 90 秒讲解，再看遗漏。","现象有多频繁？哪条日志定位？改了哪个参数？复测结果怎样？","区分自己制造的练习故障与真实线上经历，跟进私有申请表。"],
  /* D69 */ ["真实模型的首字延迟不同于 mock，网关还可能引入缓冲。","停止自己的 mock，改用 D34 的上游。把 D35 请求 URL 换成下面的入口，其他请求体保持一致。","直连　http://127.0.0.1:8000/v1/chat/completions\n网关　http://127.0.0.1:9000/chat","两种路径都有增量和结束信号。若整段一次出来，先查转发端是否先读取了整个响应。"],
  /* D70 */ ["恢复验证能证明故障已被解决。","把 D65 到 D69 的结果整理为一张时间线，固定同一请求比较网关前后。","时刻 → 请求 ID → 状态或异常 → 恢复动作 → 复测结果","有一次失败和一次成功的可核验记录。没有检测到差异就说明采样限制。"],
  /* D71 */ ["计数器只增或重置，仪表可升可降，直方图记录落入各范围的样本数。","先在 D10 请求两次 /health，对比两次 /metrics。把候选指标按类型分组。","计数器　请求总数、失败总数\n仪表　当前等待数\n直方图　请求延迟分布","能解释为什么速率用计数器的增量算，等待数直接看瞬时值。"],
  /* D72 */ ["Prometheus 定时读取服务暴露的指标，这个过程叫抓取。","在同一个 WSL 环境启动 D10 和本地 Prometheus。以下配置保存到 deploy/prometheus.yml，再执行 prometheus --config.file=deploy/prometheus.yml。","YAML~global:\n  scrape_interval: 5s\nscrape_configs:\n  - job_name: mock\n    static_configs:\n      - targets: [\"127.0.0.1:8000\"]","浏览器打开 http://127.0.0.1:9090/targets 看 UP。如果 Prometheus 在容器里，容器自己的回环地址不能代表宿主。"],
  /* D73 */ ["Grafana 读取 Prometheus 中的时间序列。查询窗口需要覆盖多次抓取。","在 Grafana 的 Connections 添加本机 Prometheus 地址，创建 Time series 面板。持续请求 /health，在查询框输入第一行。","PromQL~rate(demo_health_total[1m])\n# 失败率需要额外的失败计数器\nsum(rate(demo_errors_total[1m])) / sum(rate(demo_health_total[1m]))","请求增加时速率上升。没有失败指标不等于零失败，无请求时比例标 N/A。用 Export 导出面板 JSON。"],
  /* D74 */ ["分位数告诉你多少请求能在某个时间内完成。不同实例的 P95 不能直接平均。","先在 /metrics 查找以 _bucket 结尾的延迟直方图。将示例中的名称替换成实际指标。","PromQL~histogram_quantile(0.95, sum by (le) (rate(request_duration_seconds_bucket[5m])))","保留 le 桶边界，再求分位。D10 只有计数器时先用纸上累积桶 50、95、100 对应 0.1、0.5、1 秒练习，等 D76 验证。"],
  /* D75 */ ["监控的价值在于触发下一步排查。","选一条要求监控能力的岗位，把你做过的查询翻译成故障定位步骤。","观察　首字变慢\n验证　等待数是否增加？吞吐是否趋平？\n行动　固定并发复测并查看缓存","能说清一个指标能证明什么、不能证明什么，更新申请状态。"],
  /* D76 */ ["等待请求表示还没进入执行的任务，KV 使用比例反映缓存池压力。","启动 vLLM，先空载采样，再运行 D41。在同一窗口比较以下指标。","Bash~curl -s http://127.0.0.1:8000/metrics | grep -E 'num_requests_waiting|kv_cache_usage_perc|time_to_first_token_seconds_bucket'","记录指标原名和版本。比例 0.8 代表 80%，不能解释成整卡显存用了 80%。"],
  /* D77 */ ["首字变慢可能发生在排队、输入处理或网络上。","按相同时间段对齐 D76 的队列和 D41 的客户端耗时，找出一段上升和一段恢复。","时间窗 / 并发 / 等待数 / TTFT / 输出速度 / 其他负载","提出一个可复测的解释，再列一个替代解释。相关性不足以直接判断因果。"],
  /* D78 */ ["kind 用容器模拟 Kubernetes 节点，适合无卡机器验证发布流程。","确认 docker、kind、kubectl 已可用，先用 kind get clusters 查看名称。只在个人实验集群执行。","Bash~kind create cluster --name infra-study\nkubectl --context kind-infra-study get nodes\nkubectl --context kind-infra-study create namespace practice","看到 Ready 节点和 practice。已有同名学习集群时复用，所有后续操作明确指定上下文。"],
  /* D79 */ ["Deployment 管副本，Service 给副本提供固定访问入口。","使用 D16 的本地镜像。把它载入 kind 后，生成一个部署清单并暴露服务。","Bash~kind load docker-image infra-mock:v1 --name infra-study\nmkdir -p deploy/k8s\nk() { kubectl --context kind-infra-study -n practice \"$@\"; }\nk create deployment mock --image=infra-mock:v1 --dry-run=client -o yaml > deploy/k8s/mock.yaml\nk apply -f deploy/k8s/mock.yaml\nk expose deployment mock --port=80 --target-port=8000\nk port-forward service/mock 18080:80","另开终端 curl http://127.0.0.1:18080/health。若无端点，查 Pod Ready 状态与选择器。保留 k 函数供后几天使用。"],
  /* D80 */ ["就绪探针决定能否接收流量，资源限制约束进程使用量。","在 D79 的 YAML 中找到 containers 下含 image 的条目，将下面两项与 image 对齐。用 D79 的 k 函数应用修改。","YAML~readinessProbe:\n  httpGet: {path: /health, port: 8000}\n  periodSeconds: 5\nresources:\n  requests: {cpu: 50m, memory: 64Mi}\n  limits: {cpu: 500m, memory: 256Mi}","k apply -f deploy/k8s/mock.yaml 后执行 k get pods 和 k get endpoints mock。资源值只是练习起点。"],
  /* D81 */ ["发布错误时要能找出失败版本并恢复。","确认 D79 的 k 函数指向 kind-infra-study 的 practice。只对该学习副本临时发布不存在的镜像标签，观察后回滚。","Bash~k rollout history deployment/mock\nk set image deployment/mock '*=infra-mock:missing-demo'\nk get pods\nk get events --sort-by=.lastTimestamp\nk rollout undo deployment/mock\nk rollout status deployment/mock --timeout=90s","保存失败事件与回滚版本，再用端口转发复查健康接口。未建立稳定版本前不要开始演练。"],
  /* D82 */ ["调度器只会把 Pod 安排到满足资源请求的节点。","在 CPU kind 查询可分配资源，找是否有 nvidia.com/gpu。无需申请真卡。","Bash~kubectl --context kind-infra-study get nodes -o jsonpath='{.items[0].status.allocatable}'","若没有 GPU 资源，解释声明 1 张卡的 Pod 为什么会等待。不能把无卡调度练习写成已部署 GPU 集群。"],
  /* D83 */ ["干净命名空间能检验说明里有没有隐含依赖。","在同一学习集群创建另一个命名空间。先检查清单中没有固定 namespace，再独立部署。","Bash~kubectl --context kind-infra-study create namespace rehearsal\nkubectl --context kind-infra-study -n rehearsal apply -f deploy/k8s/mock.yaml\nkubectl --context kind-infra-study -n rehearsal get pods","能重建并通过探针。补记镜像载入、Service 暴露和端口转发步骤，不动其他工作负载。"],
  /* D84 */ ["读者应能从一条结论找到原始数据，也能从空环境完成最小复现。","挑两张实测图，为每张补一条证据链。","硬件与版本 → 启动参数 → 负载 → CSV 路径 → 绘图命令 → 结论","按 README 顺序走一遍。若某个数字只能从截图读到，先补原始记录。"],
  /* D85 */ ["瓶颈假设必须能被证据推翻。","从 E4 选出一个延迟上升的配置和一个对照，写下两种不同机制的预期表现。","假设 A　队列增加，等待数上升\n假设 B　设备降频，时钟下降且单请求生成变慢","两个假设各有一个可观测信号和一种排除条件。"],
  /* D86 */ ["采样本身占用资源。对照组有助于判断测量是否影响结果。","同一负载先不开额外采样，再启用每秒一次的设备采样。保持预热次数一致。","Bash~nvidia-smi --query-gpu=timestamp,clocks.sm,temperature.gpu,power.draw --format=csv -l 1","记录开始和停止时刻，比较两轮吞吐。WSL 不支持的字段单独注明。"],
  /* D87 */ ["成本只在计费条件和有效输出量明确时才有意义。","先用假设数字验证单位换算。正式报告只填真实账单。","Python~hourly, seconds, output = 3,600,100000\nprint(hourly*seconds/3600*1_000_000/output)","例子为每百万输出 token 5 元。计费时间包含准备和空闲时段，输出为零时不做除法。"],
  /* D88 */ ["云端只补本地不能验证的问题。准备清单可以减少等待下载时的计费。","默认先做本地重复实验。若要比较精度，需要在同一云卡上同时具备可比配置，今天不需要创建实例。","准备　脚本版本、模型权限、预计时间、预算 150 元\n运行　同卡同负载，留原始记录\n结束　取回数据，检查实例、存储和账单","写清什么时候放弃云实验。没有预算或无法控制变量时保留本地报告即可。"],
  /* D89 */ ["一条可核验的结果比多个形容词容易让面试官理解。","选择一条岗位要求，用 D85 的假设和已有实测说明判断依据。","问题 → 基线样本 → 调整项 → 复测区间 → 未验证条件","给每个数字附来源。私有简历更新版本和投递日期。"],
  /* D90 */ ["复测要保持模型、版本、负载、设备模式一致，才知道结果是否稳定。","选一个 E4 的配置点，复用请求集。先检查 GPU 状态，然后预热，重复三轮。","Bash~nvidia-smi --query-gpu=name,memory.free,temperature.gpu --format=csv\npython3 bench/matrix.py | grep E4","写下三次原始数值、中位数、范围和失败数。设备条件变化要另成一组。"],
  /* D91 */ ["一份定位报告既要给出推断，也要说明还不能排除什么。","把 D85 两个假设分别与 D90 的测量对照，按证据强度排序。","症状 / 假设 / 支持证据 / 反例 / 下一步验证","能够指出至少一个仍有不确定性的环节，不把推测写成已证实根因。"],
  /* D92 */ ["不同版本的目录结构会变化。先定版本，引用代码时别只写 main。","在安装 vLLM 的环境查版本和包目录。无卡机可用 D34 保存的版本配合官方仓库对应标签。","Bash~python -m pip show vllm\npython -c \"import importlib.util as u;print(u.find_spec('vllm').origin)\"","记下版本、标签和找到的聊天接口函数。无本地源码时使用下方源码入口，先核对标签。"],
  /* D93 */ ["调度器每轮根据等待队列、token 预算和缓存空间选任务。","在对应版本的源码根目录搜索调度入口，沿一次请求记录加入队列、选中、暂缓的条件。","Bash~git grep -n 'def schedule(' -- '*.py' | head","指出一条请求即使到达仍可能等待的代码分支。多个同名函数要核对具体调用者。"],
  /* D94 */ ["缓存分配器负责为新增 token 找块，并在请求结束后回收引用。","从 D93 的调度入口向下追踪分配调用，记录申请失败后的处理分支。","Bash~git grep -n 'allocate_slots' -- '*.py' | head","写出实际版本的文件、函数、输入和返回结果。没有该符号就从调度器中的 cache 对象继续寻找。"],
  /* D95 */ ["请求正常结束和客户端取消都应停止无用工作。","搜索流式返回与中止路径，把发现的代码与 D67 的网关取消演练对照。","Bash~git grep -n -E 'is_disconnected|abort_request' -- '*.py' | head","各画一条正常结束与主动取消路径，标注在哪里释放资源。"],
  /* D96 */ ["多卡方案先问模型是否能放下，再问时延、吞吐和互联条件。","针对一个含多卡要求的岗位，写出单卡、多副本和拆分单模型三种选择的适用条件。","模型能单卡容纳 → 优先评估多副本吞吐\n单卡放不下 → 评估切分与通信开销","只写设计推演，明确没有做过的多机测试。跟进一条真实申请。"],
  /* D97 */ ["张量并行拆一层内部的计算，流水并行按层分段。","假设有四层和两张卡。把每层拆成左右两半，再尝试把前后两层交给不同卡。","TP　每层两卡各算部分结果，然后通信\nPP　卡 0 算层 1–2 → 激活传给卡 1 算层 3–4","能指出 TP 的层内通信和 PP 的阶段间传递。说明为什么只有一个微批时会有空闲。"],
  /* D98 */ ["生命周期图要能同时解释计算和等待。","用 D92–D95 的实际函数名替换下面的角色名，给每个节点附一个可观察信号。","入口 → 等待 → 调度 → KV 分配 → 执行 → 输出 → 回收\n取消路径　客户端断开 → 中止 → 回收","沿图说清 TTFT 覆盖哪些阶段，能追到具体版本和代码位置。"],
  /* D99 */ ["三分钟讲解要让听者先理解为什么要做这个项目。","先录一遍，不看稿。回放时圈出所有数字和无法解释的专业术语。","30 秒约束 + 60 秒方法 + 60 秒结果 + 30 秒局限","每个数字能定位到一份记录，删掉没有证据的提升比例。"],
  /* D100 */ ["显存估算的关键是知道每个乘数代表什么。","先不看 D25，写出 36 层、8 KV 头、128 头维、16 位缓存下的单 token 字节数，再展开到 4096。","自检　2 × 36 × 8 × 128 × 2 = 147456 字节\n4096 token × 144 KiB = 576 MiB","能区分 KV、权重和工作区，并解释小批量 decode 为什么常受带宽限制。"],
  /* D101 */ ["有限并发池需要在任务失败或取消时归还名额。","闭卷复写 D9 的 Semaphore，再把一个任务改成主动抛错。以下是检查多任务结果的方式。","Python~# 写在 async 函数内，jobs 是待执行的协程列表\nresults = await asyncio.gather(*jobs, return_exceptions=True)\nprint([type(x).__name__ for x in results])","一条请求失败后其余请求仍能完成。取消时用 finally 清理并继续传递取消信号。"],
  /* D102 */ ["系统设计先定业务目标和容量，再决定请求到哪里排队。","画出 D64 网关和 D76 监控，分别推演正常、超时和过载。","入口 → 限流 → 有界队列 → 推理 → 流式响应\n监控　拒绝数 / 等待时长 / 首字延迟 / 错误率","解释队列满时返回什么、怎样重试，以及为什么不让所有请求无限等待。"],
  /* D103 */ ["同一项目投不同岗位，应调整证据展示顺序。","选部署和性能两个岗位，对照最近简历，把最匹配的一项提前。","部署版　交付、探针、回滚\n性能版　负载、曲线、拐点与不确定性","两份材料的事实一致，记录各自投递去向。"],
  /* D104 */ ["追问能暴露背熟了结论却没有掌握的条件。","开十分钟计时，分别回答三个问题。每个回答至少引用一条证据。","为什么选这个模型？\n怎样排除量化和引擎的混杂？\n显存翻倍后你先测哪个变量？","记录回答不完整的位置、具体缺少的实验或知识点。"],
  /* D105 */ ["补漏优先修正会影响判断的误解。","从 D104 选一个薄弱问题，先写旧答案，再用一条原始记录或最小算例核对。","旧说法 → 被忽略的条件 → 可验证证据 → 新答案","能在一分钟内重新回答并说明修正原因。"],
  /* D106 */ ["图表可追溯意味着第三方能用同一组输入得到同一方向的结果。","从两张图各选一个点，逆向查到 summary、逐请求记录和生成命令。","图号 / 并发档 / run_id / 原始文件 / 版本 / 重算结果","数值一致或差异可解释。缺原始记录的数字不进入最终材料。"],
  /* D107 */ ["独立复现检验的是文档完整度。","在新的临时工作目录或隔离命名空间只按 README 操作。优先复现不依赖 GPU 的 mock。","检查顺序　版本 → 依赖 → 启动 → 健康请求 → 退出","记录真实用时与每条隐含前提。不要清空原环境。"],
  /* D108 */ ["项目首页要让读者快速找到结论和复现入口。","把已验证的三条事实放到开头，每条都指向数据或文档。","约束与目标\n实测结果和对应图表\n最短复现步骤\n已知局限与待测项","新读者能判断哪些是本地 3060 结果、哪些是推演。"],
  /* D109 */ ["真实经历、个人练习和设计推演应清晰区分。","核对每段经历的时间、个人工作和公开范围。检查分享版本是否去掉私人联系方式以外的敏感信息。","实际执行 / 模拟演练 / 设计推演 → 各举一例并核对措辞","简历数字都能追溯。公开材料不含内部业务数据、账号或日志原文。"],
  /* D110 */ ["跟进表用于决定下一步行动，不用追求投递数量。","按最后联系日期排序，筛出需要跟进的岗位，自己决定是否联系。","岗位 / 当前状态 / 最近日期 / 下一步 / 下次检查日期","每条活跃申请都有明确动作，关闭不再匹配的条目。"],
  /* D111 */ ["最后一轮技术练习只解决反馈最高频的一个问题。","从私有复盘挑一个有反复追问的点，写一个最小案例。没有面试时复用 D104。","问题 → 输入 → 预期 → 实际 → 一句话解释","能独立重复验证，并说明为什么之前的解释不充分。"],
  /* D112 */ ["总结用来决定缓冲期做什么。以能复现的成果和实际反馈判断。","回看四个月的项目记录。分别列出能演示、需要复测和暂不投入的事项。","项目证据 / 剩余风险 / 求职反馈\n4 月 5–14 日只排两个关键动作和各自截止日","完成最后一次周复盘，导出进度备份，私人求职数据仍留在仓库外。"]
];

// Topic keys also link quiz questions to the exact explanation used in class.
// A topic uses the whole step unless it specifies a zero-based line range.
const serverTopic = {
  title:'在本机开一个服务', lead:'让 Python 留在终端 A，等另一个窗口来访问它。',
  parts:[
    ['python3 -m http.server','启动 Python 3。-m 表示按模块名运行，http.server 是它自带的简易网页服务。'],
    ['8000','端口号用来区分同一台机器上的不同服务。访问时也要写这个数字。'],
    ['--bind 127.0.0.1','把服务限制在本机的回环地址。另一台电脑访问它自己的 127.0.0.1，只会回到它自己。'],
    ['--directory "$(mktemp -d)"','先按 D2 的方法创建空目录，再把它作为网页目录，避免把当前目录的文件展示出来。'],
    ['Serving HTTP','看到这行后保留窗口，服务正在等待请求。回到这个窗口按 Ctrl+C 可以停止自己的前台服务。']
  ]
};
const listenParts = [
  ['ss -lntp','ss 查看网络连接。-l 只看监听，-n 用数字显示地址和端口，-t 只看 TCP 连接，-p 尝试显示所属进程。字母的含义取决于命令，ss 的 -n 和 sort 的 -n 用途不同。'],
  ["'sport = :8000'",'把这个筛选条件作为一个整体交给 ss，只看本地端口为 8000 的记录。LISTEN 表示有程序在等连接，users 里的 pid 是进程编号。只有表头就没有找到匹配的监听。']
];
const gpuPart = ['nvidia-smi --query-gpu=…','用 NVIDIA 的查询工具读取显卡状态。等号后列出要看的字段，用逗号隔开。name 是型号，driver_version 是驱动版本。'];
const memoryPart = ['memory.total / memory.free','前者是总显存，后者是查询这一刻的空闲显存。估算能否放下模型先看空闲值，还要给推理过程留空间。'];
const GUIDES = {
  D1:{
    list:{step:0,title:'辨认 Ubuntu 和 WSL 版本',lead:'确认要进入的 Linux 系统叫什么。',parts:[
      ['wsl -l -v','wsl 管理 Windows 上的 Linux 环境。-l 列出已安装的发行版，-v 展开状态和版本。'],
      ['NAME / STATE / VERSION','依次是发行版名称、运行状态和 WSL 版本。Ubuntu-24.04 中的数字属于 Ubuntu，最右边的 2 才表示 WSL 2。'],
      ['wsl -d Ubuntu-24.04','-d 选择要进入的发行版。将后面的名字换成 NAME 一列的实际值。']
    ]},
    check:{step:1,title:'找到脚本并确认退出状态',lead:'先确认看的是哪一份代码，再读自检结果。',parts:[
      ['git -C … status -sb','-C 指定仓库路径，status 查看改动，-s 用简短格式，-b 同时显示分支。~ 代表 Linux 家目录。'],
      ['if [ -f … ]; then','检查指定路径是否有普通文件。条件成立就运行 then 后的命令，否则运行 else 后的命令。fi 表示判断结束。'],
      ['bash …/env-check.sh','用 Bash 执行自检脚本。优先用 Linux 家目录里的副本，找不到时用 /mnt/d 下的 D 盘副本。'],
      ['echo "exit=$?"','echo 打印文字，$? 取刚才那段判断最后执行的命令的退出码。0 表示执行成功。工作电脑没有显卡，GPU 为 none 也可以成功。']
    ]}
  },
  D2:{
    files:{step:0,title:'造出 5 和 13 两个数字',lead:'给 a 和 b 写入不同长度的文字。先看懂大小从哪来，下一步再试着把大的排到前面。',parts:[
      ['work=$(mktemp -d)','mktemp 创建临时文件，-d 改为创建目录。Bash 先运行 $(…) 里面的命令，把输出的路径存到变量 work。等号两边不加空格。'],
      ['"$work/a"','假设 $work 的值是 /tmp/tmp.X，这里就会变成 /tmp/tmp.X/a。双引号允许取变量值，又能让有空格的路径保持完整。'],
      ["printf 'demo\\n'",'printf 按给定格式输出文字。单引号让 Bash 原样交给 printf，printf 再把 \\n 解释成一个换行。在这里 4 个英文字母加换行，共 5 字节。'],
      ['>','把左边的输出写进右边的文件。没有就创建，有就覆盖，所以只用刚创建的练习目录。第二行文字 model config 含空格共 12 字节，加换行是 13。'],
      ['ls -l "$work"','ls 列出目录内容，-l 显示详细信息。从右侧文件名找到 a 和 b，再向左看日期前的字节数。最左侧是权限，下一步会改变它。']
    ],output:'-rw-r--r--  1  me  me   5  …  a\n-rw-r--r--  1  me  me  13  …  b',caption:'示例省略了日期。用户名和初始权限可以不同。先预测一下，按大小从大到小排列，谁在第一行？'},
    mode:{step:1,lines:[0,4],title:'chmod 修改，stat 复查',lead:'对同一个文件做两次“改完再查”。先看数字，再用右边的字母验证。',parts:[
      ['chmod 600 "$work/a"','chmod 是 change mode，修改文件的权限位。三位数从左到右分别管文件所有者（属主）、所属组、其他用户。成功时通常不打印内容。'],
      ['6 / 0 / 0','每组把允许的操作相加。读 r 算 4，写 w 算 2，执行 x 算 1。6 = 4 + 2，写成 rw-。0 没有权限，写成 ---。'],
      ["stat -c '%a %A'",'stat 查看文件状态，如大小和权限，不会修改文件。-c 指定显示格式。%a 显示八进制权限数字，%A 显示类型和权限字符。大小写有区别，中间的空格把两列隔开。'],
      ['chmod 644 "$work/a"','只改变后两组。4 表示只读，所以每组从 --- 变成 r--。再运行同一条 stat，就能看出变化。']
    ],output:'600 -rw-------\n644 -rw-r--r--',caption:'把第二行拆成「- | rw- | r-- | r--」。首个 - 表示普通文件，后面才是三组权限。属主始终能读写。这里只看文件权限位，别人还需要能进入父目录才能实际读取。'},
    order:{step:1,lines:[4],title:'find 列清单，sort 排大小',lead:'先读竖线左边，想象它生成一张两列清单。再读右边，决定清单里哪一行排第一。',parts:[
      ['find "$work" -type f','find 从指定目录往下查找。-type 按类型筛选，f 是普通文件，所以练习目录本身不会被列出。'],
      ["-printf '%s %p\\n'",'让 Ubuntu 的 GNU find 为每个文件打印一行。%s 是字节数，空格分隔两列，%p 是路径，\\n 换行。把数字放在开头是为了让下一条命令直接比较。'],
      ['|','这根竖线叫管道。它把左边的标准输出接到右边的标准输入。传过去的是“大小和路径”这几行文字，文件内容没有被移动或改写。'],
      ['sort -n','sort 对整行排序，-n 是 numeric，按行首的数值比较。默认小的在前，5 先于 13。'],
      ['sort -rn','-r 是 reverse，反转比较结果。-rn 和 -r -n 等价，合起来就是按数值从大到小。与数字在同一行的路径会一起移动。']
    ],output:'13 /tmp/tmp.X/b\n5 /tmp/tmp.X/a',caption:'读第一行就知道最大的文件是 b，大小为 13 字节。tmp.X 是示例目录名。想亲手验证，可以只运行竖线左边的命令，再接上 | sort -n 比较。'}
  },
  D3:{
    serve:{...serverTopic,step:0},
    request:{step:1,title:'监听和响应有什么区别',lead:'先检查有没有程序在等连接，再试着请求一次首页。',parts:[...listenParts,
      ['curl -i http://127.0.0.1:8000/','curl 发起请求，-i 让响应头和正文一起显示。http 是协议，冒号后是端口，最后的 / 表示首页。'],
      ['200 OK','这是 HTTP 的成功响应，说明这次请求得到了正常处理。只看到 LISTEN 无法判断网页能否正常返回。']
    ]}
  },
  D4:{
    serve:{...serverTopic,step:0},
    layers:{step:1,title:'沿着一次请求找证据',lead:'按名称解析、连接、响应的顺序读输出，找到最后一个成功的环节。',parts:[
      ['getent hosts localhost','查询系统如何把 localhost 这个名字映射到地址。::1 和 127.0.0.1 分别是 IPv6 和 IPv4 的本机回环地址。'],
      ...listenParts,
      ['curl -4 -v','-4 要求使用 IPv4，-v 显示请求过程。Connected to 表示连接已建立，接下来才开始看 HTTP。'],
      ['> GET / 和 < HTTP/… 200','这里的 > 表示发出去的请求，< 表示收到的响应。200 是成功状态码。即便收到 404，也说明已经连上并收到了 HTTP 回复。']
    ]}
  },
  D5:{
    port:{step:0,title:'确认端口空闲再启动',lead:'先检查端口，再启动 D3 的本机服务。',parts:[...listenParts,...serverTopic.parts]},
    conflict:{step:1,title:'用一次重试验证冲突',lead:'第二个程序报错后，查清是谁在使用端口。',parts:[
      ['Address already in use','第二个服务想用相同地址和端口，原来的监听者还在。先记下原文，不要反复启动。'],
      ...listenParts,
      ['Ctrl+C','确认是自己的练习服务后，在 A 中停止它。回到 B 重新执行第一行。若变成 Serving HTTP，就验证了冲突的原因。最后在 B 也按 Ctrl+C。']
    ]}
  },
  D6:{
    gpu:{step:0,title:'在 Windows 读显存',lead:'先记录宿主机能读到什么，留给 Ubuntu 做对照。',parts:[
      gpuPart,memoryPart,['--format=csv','让输出按逗号分列。对着第一行的列名读取下一行的值，记录数值时带上单位。'],
      ['wsl -l -v','列出已安装的系统，找 Ubuntu 那一行最右侧的 VERSION，确认是 2。']
    ]},
    compare:{step:1,title:'在 WSL 对照同一块显卡',lead:'按相同的字段再查一遍，先看型号和总量，再看空闲值。',parts:[
      ['ls -l /dev/dxg','列出 WSL 提供的 GPU 设备接口的详细信息。看到这个路径后还要查询显卡，确认能否读到设备信息。'],
      gpuPart,memoryPart,['两次读数','型号与总量应相符。应用和桌面也会用显存，两次空闲值有差异很正常。若查询失败，先对照 Windows 和 WSL 的结果。']
    ]}
  },
  D7:{
    version:{step:0,title:'先核对版本和语法',lead:'两台机器要用同一份脚本，比较环境才有意义。',parts:[
      ['cd ~/ai-infra-lab && …','cd 切换到仓库目录，~ 是家目录。&& 让右边的命令只在左边成功时执行。若切换目录失败，先停下来核对路径。'],
      ['git log -1 --oneline','查看提交历史。-1 只看最近一次，--oneline 用一行显示短提交号和标题。'],
      ['bash -n lab/env-check.sh','让 Bash 检查脚本语法，不执行里面的自检操作。没有报错也还需要实际运行。']
    ]},
    exit:{step:1,title:'区别运行成功和设备可用',lead:'对照脚本输出和退出码，它们回答不同的问题。',parts:[
      ['bash lab/env-check.sh','真正运行仓库里的自检脚本。和 D1 对照系统、Python 版本及 GPU 一栏。'],
      ['echo "exit=$?"','echo 打印文字，$? 是刚执行完的命令的退出码。中间插入其他命令，就会读到另一条命令的结果。'],
      ['exit=0','脚本正常结束。是否识别到显卡还要看 GPU 字段。工作电脑显示 none 符合预期，家用机查询失败则回 D6 复查。']
    ]}
  }
};
