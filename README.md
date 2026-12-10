# ai-infra-notes

> 文档仓库：学习路线、笔记、故障复盘、周复盘、跨设备日志。
> 代码与实验在另一个仓库 **`ai-infra-lab`**（放在 WSL 内部）。

## 两个仓库

| 仓库 | 主副本位置 | 放什么 | 为什么分开 |
|---|---|---|---|
| **ai-infra-notes**（本仓库） | Windows 侧，`D:\infra` | 路线、手册、笔记、故障复盘、跨设备日志 | 纯文本，Windows 工具直接改 |
| **ai-infra-lab** | WSL 内 `~/ai-infra-lab`（ext4） | 代码、数据、图、实验记录 | 要跑 Docker 和 Python，必须在 ext4 |

> 文档仓库不跑任何代码；代码仓库不存计划和笔记。跨仓库只靠一个约定：**实验记录放 lab，因为它必须和原始数据在一起。**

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

> **文件系统**：代码仓库的主副本必须放在 WSL 的 ext4 上，不要放在 `/mnt/d`。原因见 `docs/03-双机同步手册.md` 第 2.0 节。

## 进度

| 周 | 主题 | 状态 |
|---|---|---|
| W1 | 环境打通 + Linux 基础 | [~] 进行中（12/10 起，见 `docs/05`） |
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

## 本仓库目录

| 目录 | 放什么 | 会不会进简历 |
|---|---|---|
| `docs/` | 学习路线、项目设计稿、双机同步手册、结构说明 | 间接 |
| `notes/` | 按主题的学习笔记（linux / network / docker / k8s） | 间接 |
| `troubleshooting/` | 故障复盘：现象 / 命令 / 根因 / 修复 / 预防 | **会，面试可讲** |
| `templates/` | 周复盘模板 | 不会 |

`ai-infra-lab` 的目录（详情看那个仓库的 README）：

| 目录 | 放什么 |
|---|---|
| `lab/` | 阶段 0 练习：env-check、FastAPI mock |
| `bench/` | 压测脚本、GPU 采样 |
| `deploy/` | Dockerfile、compose、`serve.sh` |
| `experiments/` | 一次实验一份记录（模板 `_template.md`） |
| `data/` | 测试集、原始 CSV |
| `figures/` | 图表与生成脚本 |

## 怎么用

```bash
# 文档仓库（Windows 侧）
cd D:\infra
git pull --rebase
# ...改文档...
git add -A && git commit -m "notes: ..." && git push
```

```bash
# 代码仓库（WSL 内）
cd ~/ai-infra-lab
git pull --rebase
# ...跑实验...
git add -A && git commit -m "exp: ..." && git push
```

收工三件事：更新 `SESSION_LOG.md`、两个仓库都 push、写下明天第一条命令。

## 复现

代码仓库的安装与启动说明在 `ai-infra-lab/README.md`。
路线与阶段验收在 `docs/01-W1-W4每日任务表.md`；**W1 的逐日执行细节（哪台机器、哪个文件、哪条命令）在 `docs/05-W1逐日执行手册.md`**；**长期阶段、知识点清单与毕业标准（Gate）在 `docs/06-长期路线图.md`**。
