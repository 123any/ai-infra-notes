# SESSION_LOG

> 跨设备交接的唯一入口。换机器时先读最后三条，不要先翻代码。
> 每次收工写四行，缺一行就补上。**这个文件比代码重要。**

## 格式

```
## YYYY-MM-DD 哪台机器（投入时长）

- **做了什么**：
- **卡在哪**：
- **下一步**：
- **需要另一台机器做的**：
```

---

## 2026-12-03 工作电脑（0.5h）

- **做了什么**：把单仓库拆成两个：本文档仓库 `ai-infra-notes`（`D:\infra`）+ 代码仓库 `ai-infra-lab`（`D:\infra-lab`，待推远端）。lab 骨架已提交：`requirements-*.txt`、`deploy/scripts/serve.sh`（100755）、`experiments/_template.md`。
- **卡在哪**：无。
- **下一步**：建两个远端仓库并 push；然后 WSL 装好后在 ext4 里 `git clone` lab 仓库，**不要用拷贝的方式搬家**。
- **需要另一台机器做的**：Y9000P 的 WSL 里同样 clone 两个仓库；确认 `core.autocrlf false`。

## 2026-11-27 工作电脑（0.5h）

- **做了什么**：建好仓库骨架，确定目录职责，写入 README / TODO / 模板。
- **卡在哪**：无。
- **下一步**：在家里的 Y9000P 上执行 W1D1：装 WSL2 Ubuntu 22.04，验证 `nvidia-smi`。
- **需要另一台机器做的**：验证 GPU 直通；同时在两台机器上确认 `git config --global core.autocrlf false` 已设置。
