# Enterprise admission/queue FAQ:80% utilization is not zero waiting

[中文](enterprise-admission-queue-headroom-faq.md) | **English** · [Interactive H5](../enterprise-admission-queue-headroom.html?lang=en)

> 2026-12-20. **Synthetic** ideal M/M/1 teaching, `independently_reproduced=false`; not real continuous batching, cloud throttling or GPU performance.

## 1. Executive Summary

Assumeλ=8arrivals/s,μ=10services/s,one server,Poisson arrivals,exponential service,infinite queue:

| Result | Default | Excludes |
|---|---:|---|
|Utilizationρ|80%|Not GPU hardware utilization|
|Mean queue wait|0.4s|Service/network|
|QueueP95|1.3863s|TTFT/TPOT/joint SLO|
|Fraction above0.5s queue budget|29.43%|Quality,errors,service,retries|

ρ≥1 has no finite stationary queue metrics. H5 displays **N/A**, not zero waiting.

## 2. Q&A: why not fix a “safe utilization”?

**Can70%/80% directly size GPUs?** No. LLM service depends on lengths,cache,batching,precision,communication and model; bursts need not be Poisson. This only illustrates stochastic tail amplification near saturation.

**Is PTU429 equivalent?** No. Microsoft documents immediate429 at saturation, input/cache/max_tokens estimation and post-completion correction. Gateway retries add user waits. This is an infinite-queue model,not cloud throttling.[S1]

**Does queueP95+serviceP95 equal E2ELP95?** No. Paired request records are needed; marginal quantiles cannot be added. Service timing and quality also affect joint goodput.

## 3. Architecture: admission is not unlimited retry

```mermaid
flowchart LR
  A["Business arrivals/length strata"] --> G["Gateway: admission/deadline"]
  G --> Q["Bounded queue or explicit rejection"]
  Q --> S["Calibrated inference capacity"]
  S --> U["Joint request SLO/errors"]
  G --> R["Bounded retry/overflow routing"]
  R --> U
```

Validate gateway budgets,retry amplification,queue limits,backpressure and overflow quality consistency. Cloud PTU throttling,gateway queues and engine queues are distinct timing boundaries.

## 4. Calculator

\[
\rho=\lambda/\mu<1,\quad E[W_q]=\rho/(\mu-\lambda),\quad
P(W_q>t)=\rho e^{-(\mu-\lambda)t}
\]

Waiting has mass \(1-\rho\) at zero:
\[
P95(W_q)=
\begin{cases}0,&\rho\le0.05\\
\ln(\rho/0.05)/(\mu-\lambda),&\rho>0.05
\end{cases}
\]

Defaultρ=.8,μ−λ=2 gives mean.4s,P95=ln16/2=1.386294s,and late fraction above.5s=.8exp(−1)=.294304.

H5 fixesμ and shows20/40/60/80/90/95/99% utilization. Coordinates are not GPU benchmarks or protocol/cloud SLAs.

## 5. Selection/validation matrix

| Workload | Admission target | Observe |
|---|---|---|
|Interactive|Short deadlines,explicit rejection/overflow|User first response,retry waits|
|Long reasoning|Output budgets/concurrency|Decode queues,KV,tails|
|Batch|Completion/retry budgets|Throughput,cost,retry amplification|
|PTU+PAYGO|Equivalent-quality/state overflow|429,Retry-After,residency,cost|

vLLM distinguishes feature/regression benchmarks from production-serving validation.[S2] Open-loop arrivals help avoid coordinated omission,where client waiting suppresses offered load. Real distributions,warm-up,sufficient samples and errors remain necessary.

## 6. Checklist and evidence

- [ ] Declare server count,arrival/service distributions and queue assumptions.
- [ ] Keepρ≥1N/A; queue quantiles are not full-request quantiles.
- [ ] Stratify lengths,caches,bursts,errors,bounded queues and retries.
- [ ] Separate gateway,engine and cloud boundaries; validate user joint goodput.

[S1: Microsoft PTU operation](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/provisioned-get-started) · [S2: vLLM benchmarking](https://docs.vllm.ai/en/stable/benchmarking/cli/). Sources support system boundaries,not the M/M/1 model.

[Examples](../evidence/examples.json) · [Reproduction](../evidence/README.md). Methodological study,not a new release or measured performance.
