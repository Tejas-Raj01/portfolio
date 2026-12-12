export interface CareerNode {
  hash: string;
  date: string;
  tag?: string;
  summary: string;
  detail: string;
  repoRef?: string;
  repoUrl?: string;
}

export const careerLog: CareerNode[] = [
  {
    hash: "e4a901f",
    date: "2026",
    tag: "vLLM (80/20 Core)",
    summary: "Eliminated silent preemption drops & unblocked production FP8 speculative decoding",
    detail: "Accomplished 0 skipped priority requests in pytest preemption suites (#49206 Merged) and validated FP8 DFlash2 speculative decoding in production at Dataport AöR sm121 (#53122) by re-engineering policy.py queue offsets, MoRIIO preemption cancellation (#69728), Triton CUDA/ROCm kernels (#49199), and memfd_create syscall fallbacks (#69731).",
    repoRef: "vllm-project/vllm",
    repoUrl: "https://github.com/vllm-project/vllm/pulls?q=is%3Apr+author%3ATejas-Raj01"
  },
  {
    hash: "c190034",
    date: "2026",
    tag: "PyTorch",
    summary: "Cut ~2-2.5x H100 dynamic-shape torch.cat regressions & patched C++ sparse crashes",
    detail: "Eliminated ~2-2.5x H100 ALU-bound slowdowns vs. eager ATen (#190034) by bypassing TorchInductor's pointwise_cat symint modulo/division, and fixed C++ division-by-zero FPE (#190191) and ASan out-of-bounds std::fill (#190067) in ATen sparse conversions.",
    repoRef: "pytorch/pytorch",
    repoUrl: "https://github.com/pytorch/pytorch/pulls?q=is%3Apr+author%3ATejas-Raj01"
  },
  {
    hash: "b7218ac",
    date: "2026",
    tag: "Tejas-DB",
    summary: "Sustained 16,132 req/sec at ~6ms latency in a C++17 distributed KV store",
    detail: "Benchmarked across 100 concurrent threads via Apache ab by building a masterless KV store from scratch with Consistent Hashing (100 vNodes), Gossip failure detection, Quorum replication (W=2, R=2), std::shared_mutex, and disk-backed WAL.",
    repoRef: "Tejas-Raj01/distributed-system",
    repoUrl: "https://github.com/Tejas-Raj01/distributed-system"
  },
  {
    hash: "1805c27",
    date: "2023–26",
    tag: "NIT Durgapur",
    summary: "B.Tech CSE (JEE Main Top 0.15%) & CodeChef 4★ (1805 peak)",
    detail: "Ranked Top 0.15% among 1.2M+ candidates in JEE Main and Top 1.9% globally on CodeChef (Global Rank 4 in Starters 203, Rank 7 in Starters 199, Rank 25 in Starters 238).",
    repoRef: "codechef.com/users/tejas_2341",
    repoUrl: "https://www.codechef.com/users/tejas_2341"
  }
];
