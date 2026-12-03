# TODO

> 只放"下一步具体到一条命令"的任务。做完打勾并移入历史。
> 长期规划看 `README.md` 的进度表，这里只看眼前。

## 现在做（拆仓库收尾）

- [ ] GitHub 或 Gitee 建空仓库 `ai-infra-notes`
- [ ] GitHub 或 Gitee 建空仓库 `ai-infra-lab`
- [ ] 文档仓库：`cd D:\infra; git remote add origin <notes 地址>; git push -u origin main`
- [ ] 代码仓库：`cd D:\infra-lab; git remote add origin <lab 地址>; git push -u origin main`
- [ ] 装好 WSL 后：`git clone <lab 地址> ~/ai-infra-lab`（**不要拷贝 D:\infra-lab，会带回 CRLF**）
- [ ] 两台机器：`git config --global core.autocrlf false`

## 本周待办（W1）

- [ ] W1D1：家里的 Y9000P `wsl --install -d Ubuntu-22.04`，验证 `nvidia-smi` 显示 6144MiB
- [ ] W1D2：Linux 文件与查找，产出 `notes/linux.md` 第一版
- [ ] W1D3：进程与服务，产出"起停查"六行命令笔记
- [ ] W1D4：网络基础，产出"访问不到三种原因"笔记
- [ ] W1D5：定位三板斧，制造并排掉端口冲突
- [ ] W1D6：Git 实操，两个仓库各完成 ≥3 个 commit
- [ ] W1D7：写 `~/ai-infra-lab/lab/env-check.sh`，输出 8 行环境报告

## 待办池（不着急）

- [ ] 把 global git 邮箱从公司邮箱改成个人邮箱
- [ ] 决定 lab 仓库是否需要 `uv` 或 `pip-tools` 做版本锁定
- [ ] 给 lab 仓库加一条 CI：检查脚本语法（`bash -n`、`python -m compileall`）

## 已完成

- [x] 2026-11-27 建单仓库骨架与文档（后被拆分）
- [x] 2026-12-03 拆成 `ai-infra-notes` + `ai-infra-lab` 两个仓库
