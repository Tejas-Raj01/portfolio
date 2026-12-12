export interface BlameStatement {
  id: string;
  hash: string;
  author: string;
  date: string;
  fileGutter: string;
  sentence: string;
  contextNote: string;
  sourceUrl?: string;
}

export const blameStatements: BlameStatement[] = [
  {
    id: "blame-1",
    hash: "49206ea",
    author: "Tejas",
    date: "2026-07-20",
    fileGutter: "vllm/core/policy.py:184",
    sentence: "Eliminated silent priority request starvation across pytest preemption suites by re-engineering queue index offsets in policy.py.",
    contextNote: "vLLM #49206 (Merged): priority requests were skipped during preemption without emitting a single log line.",
    sourceUrl: "https://github.com/vllm-project/vllm/pull/49206"
  },
  {
    id: "blame-2",
    hash: "53122fb",
    author: "Tejas",
    date: "2026-08-21",
    fileGutter: "vllm/model_executor/models/qwen3_dflash.py:82",
    sentence: "Unblocked FP8 speculative decoding for a production sm121 deployment and 13 DGX Spark test cases by fixing draft quant mapping and fused KV guards.",
    contextNote: "vLLM #53122: validated in production at Dataport AöR (sm121), DGX Spark GB10, and Intel Arc B70.",
    sourceUrl: "https://github.com/vllm-project/vllm/pull/53122"
  },
  {
    id: "blame-3",
    hash: "69731ec",
    author: "Tejas",
    date: "2026-11-24",
    fileGutter: "vllm/utils/system_utils.py:28",
    sentence: "Eliminated CPU KV-offload startup crashes on older-glibc Linux builds by implementing libc, __NR_memfd_create syscall, and mmap fallbacks.",
    contextNote: "vLLM #69731: preserves kernel memfd semantics when os.memfd_create is missing.",
    sourceUrl: "https://github.com/vllm-project/vllm/pull/69731"
  },
  {
    id: "blame-4",
    hash: "190034d",
    author: "Tejas",
    date: "2026-07-14",
    fileGutter: "torch/_inductor/lowering.py:714",
    sentence: "Eliminated ~2-2.5x H100 latency regressions on dynamic-shape torch.cat by routing symbolic non-leading dims back to eager ATen.",
    contextNote: "PyTorch #190034: avoids ALU-bound runtime symint modulo/division in pointwise_cat.",
    sourceUrl: "https://github.com/pytorch/pytorch/pull/190034"
  },
  {
    id: "blame-5",
    hash: "8a2f1b4",
    author: "Tejas",
    date: "2026-06-16",
    fileGutter: "tejas_db/consensus/quorum.cpp:92",
    sentence: "Sustained 16,132 req/sec at ~6ms latency across 100 concurrent threads in C++17 by combining Consistent Hashing, Gossip, std::shared_mutex, and WAL.",
    contextNote: "Tejas-DB: benchmarked with Apache ab under concurrent workloads and simulated node failures.",
    sourceUrl: "https://github.com/Tejas-Raj01/distributed-system"
  },
  {
    id: "blame-6",
    hash: "1805f02",
    author: "Tejas",
    date: "2026-05-01",
    fileGutter: "codechef/tejas_2341:rating",
    sentence: "Achieved CodeChef 4★ (1805 peak, Top 1.9% globally) and Global Rank 4 in Starters 203 by drilling C++ algorithms under strict time/memory limits.",
    contextNote: "CodeChef Starters 203 (Rank 4), Starters 199 (Rank 7), Starters 238 (Rank 25).",
    sourceUrl: "https://www.codechef.com/users/tejas_2341"
  }
];
