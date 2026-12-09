# TODO

> 只放"下一步具体到一条命令"的任务。做完打勾并移入历史。
> 长期规划看 `README.md` 的进度表，这里只看眼前。

## 现在做（W1 启动周，逐日细节见 `docs/05-W1逐日执行手册.md`）

- [x] 2026-12-03 两个远端已建好并 push（notes `386f429` / lab `9dbb3ba`，`ls-remote` 已验证）
- [ ] D1（12/03 四）：本地 git 身份用 `--local` 改成个人邮箱（不要动 global）；补 `core.autocrlf false`
- [ ] D1（12/03 四）：`wsl -d Ubuntu-24.04` 里 `git clone <lab> ~/ai-infra-lab`（**不要拷贝 `D:\infra-lab`，会带回 CRLF**）
- [ ] D1（12/03 四）：建 `notes/blocked.md`，写 `lab/env-check.sh` v0.1（4 行）
- [ ] D2（12/04 五）：`find` / `xargs` / `tar` / `chmod` 练完，产出 `notes/linux.md` §1 + `lab/scripts/biggest-files.sh`
- [ ] D3（12/05 六，家里）：`wsl --install -d Ubuntu-24.04` + `.wslconfig`（memory/processors/swap）+ `nvidia-smi` 6144MiB
- [ ] D4（12/06 日，家里）：起停查六行 + `env-check.sh` 8 行定稿
- [ ] D5（12/07 一）：网络三种原因，产出 `notes/network.md` §1 + `lab/scripts/port-who.sh`
- [ ] D6（12/08 二）：端口冲突演练，产出 `troubleshooting/001-port-conflict.md`
- [ ] D7（12/09 三）：env-check 无 GPU 机器也能退出码 0；写 `notes/weekly/W01.md`；README 勾 W1

## 待办池（不着急）

- [ ] 用 `--local` 在两个学习仓库里设个人邮箱（不做 global，避免污染公司仓库）
- [ ] 决定 lab 仓库是否需要 `uv` 或 `pip-tools` 做版本锁定
- [ ] 给 lab 仓库加一条 CI：检查脚本语法（`bash -n`、`python -m compileall`）

## 已完成

- [x] 2026-11-27 建单仓库骨架与文档（后被拆分）
- [x] 2026-12-03 拆成 `ai-infra-notes` + `ai-infra-lab` 两个仓库
