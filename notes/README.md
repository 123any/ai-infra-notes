# 学习笔记

> 一个主题一个文件，**不要**把所有东西堆进 `notes.md`。两台机器同时改不同文件才不冲突。

## 文件规划

| 文件 | 内容 | 对应周次 |
|---|---|---|
| `linux.md` | 文件系统、权限、进程、日志、常用命令 | W1 |
| `network.md` | TCP/IP、端口、DNS、curl、tcpdump、RDMA 概念 | W2 |
| `docker.md` | 镜像层、Dockerfile、volume、网络、GPU 透传 | W3 |
| `transformer.md` | Attention、GQA、prefill/decode、KV cache 手算 | W5 |
| `vllm.md` | PagedAttention、调度、启动参数、调优记录 | W6–W9 |
| `quantization.md` | AWQ / GPTQ / FP8 / GGUF 的区别与取舍 | W8 |
| `k8s.md` | Pod、Deployment、GPU 调度、监控 | W11–W12 |
| `training.md` | DP/TP/PP/EP、ZeRO、NCCL（只求能对话） | W14 |

## 笔记写法（三句话原则）

每条笔记只回答三件事：

1. **它是什么**（一句话定义）
2. **为什么需要它**（解决什么问题）
3. **我什么时候会用到它**（具体命令或场景）

> 抄文档没有用。能用自己的话写出来，才算学会。
> 写不出第 3 条的内容，标上 `#待验证`，周末补。

## 索引

（每写完一个主题，在这里加一行链接）
