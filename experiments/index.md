# 实验索引

> 每次实验跑完在下面加一行。README 的结论必须能追溯到这里，这里必须能追溯到原始 CSV。

| 编号 | 主题 | 机器 | 结论一句话 | 原始数据 | 日期 |
|---|---|---|---|---|---|
| exp-001 | Ollama 基线：Qwen3-4B Q4_K_M vs Q8_0 | Y9000P | 待填 | `data/raw/` | |
| exp-002 | vLLM vs llama.cpp 引擎对比（E1） | Y9000P | 待填 | `data/raw/` | |
| exp-003 | 量化对比 FP16 / AWQ / Q4 / Q8（E2） | Y9000P + 云卡 | 待填 | `data/raw/` | |
| exp-004 | max-num-seqs 与并发拐点（E3/E4） | Y9000P | 待填 | `data/raw/` | |
| exp-005 | 场景化配置与 SLA 达成率（E5） | Y9000P | 待填 | `data/raw/` | |

## 命名规则

```
experiments/exp-001-ollama-baseline.md
data/raw/exp-001-<配置>-<并发>.csv
figures/fig1-throughput-vs-concurrency.png
```

## 记录要求

- 每份实验必须有"结论"和"疑问"两节。
- 每个结论数字必须能在 `data/raw/` 找到来源。
- 同一条曲线至少 3 次采样取中位数，并在记录里注明。
