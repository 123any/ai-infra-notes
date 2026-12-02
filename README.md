# ai-infra-journey

> 从软件开发转向 AI Infra（推理与模型服务方向）的训练仓库。
> 目标岗位：模型部署工程师 / 推理服务工程师 / AI 交付工程师。

## 我在学什么

| 项 | 内容 |
|---|---|
| 主攻方向 | 推理与模型服务（Inference Serving） |
| 硬件约束 | RTX 3060 Laptop 6GB（家里）+ 无 GPU 工作电脑 + 少量云卡 |
| 节奏 | 工作日 1.5–2h（公司，写代码和文档）+ 周末 8–10h（家里，跑实验） |
| 目标周期 | 15–18h/周 × 约 20 周 |

## 环境

| 机器 | 用途 | 配置 |
|---|---|---|
| 工作电脑 | 读文档、写代码、写脚本、画图、K8s(kind) | WSL2 Ubuntu 22.04 + Docker，无 GPU |
| Y9000P | 跑模型、采集数据、量化对比 | WSL2 Ubuntu 22.04 + CUDA + Docker + vLLM |

> 两台机器不追求环境一致，只要求仓库一致。环境用 `requirements-*.txt` 与 `Dockerfile` 重建。

> **仓库位置**：主副本在每台环境的 WSL 内部 `~/ai-infra-journey`（ext4）。Windows 侧的 `D:\infra` 只是镜像，**不在那里跑 Docker 或 Python**。原因见 `docs/03-双机同步手册.md` 第 2.0 节。

## 进度

| 周 | 主题 | 状态 |
|---|---|---|
| W1 | 环境打通 + Linux 基础 | [ ] |
| W2 | 故障排查 + Python + 最小服务 | [ ] |
| W3 | HTTP + Docker + GPU 透传 | [ ] |
| W4 | 离线部署 + 首个模型 + Gate 1 | [ ] |
| W5 | Transformer 原理 + KV cache 手算 | [ ] |
| W6 | vLLM 部署 + OpenAI API | [ ] |
| W7 | 压测脚本 + 引擎对比 E1 | [ ] |
| W8 | 量化对比 E2 + 数据采集 | [ ] |
| W9 | 参数调优 E3 + 故障排查记录 | [ ] |
| W10 | 并发扫描 E4 + 曲线分析 | [ ] |
| W11 | K8s 基础 + kind 集群 | [ ] |
| W12 | GPU 调度 + 监控 + HPA | [ ] |
| W13 | 云卡补基线 + 场景化 E5 | [ ] |
| W14 | 训练侧补充（并行策略） | [ ] |
| W15 | 项目 README 定稿 | [ ] |
| W16 | 简历重写 | [ ] |
| W17 | 10 个高频问题自测 | [ ] |
| W18 | 投递开始 | [ ] |
| W19 | 面试复盘与补漏 | [ ] |
| W20 | 复盘与持续优化 | [ ] |

## 目录说明

| 目录 | 放什么 | 会不会进简历 |
|---|---|---|
| `docs/` | 学习路线、项目设计稿、双机同步手册 | 间接 |
| `notes/` | 按主题的学习笔记（linux / network / docker / k8s） | 间接 |
| `troubleshooting/` | 故障复盘：现象 / 命令 / 根因 / 修复 / 预防 | **会，面试可讲** |
| `lab/` | 阶段 0–1 的小练习（env-check、FastAPI mock） | 间接 |
| `bench/` | 压测脚本、实验矩阵执行脚本、GPU 采样 | **会** |
| `deploy/` | Dockerfile、compose、启动脚本 | **会** |
| `experiments/` | 一次实验一份记录，含结论与疑问 | **会** |
| `data/` | 测试集 prompts、原始 CSV（小文件入库）、汇总表 | **会**（可复现证据） |
| `figures/` | 图表 PNG + 生成脚本 | **会** |
| `templates/` | 实验记录、周复盘模板 | 不会 |

## 怎么用这个仓库

1. 开工前 `git pull --rebase`，读 `SESSION_LOG.md` 最后三条。
2. 干活，产出写进对应目录。
3. 收工写 `SESSION_LOG.md` 四行 → `git push`。
4. 具体任务看 `TODO.md`。

## 复现

```bash
git clone <repo>
pip install -r requirements-base.txt      # 两台通用
pip install -r requirements-gpu.txt       # 仅 GPU 机器
```

详见 `docs/03-双机同步手册.md`。
