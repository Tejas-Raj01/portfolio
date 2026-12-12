export interface Project {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  problemSolved: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  stats: {
    label: string;
    value: string;
  }[];
  commitSparkline: number[]; // Activity counts for sparkline SVG
  lastCommit: string;
}

export const projects: Project[] = [
  {
    id: "tejas-db",
    name: "Tejas-DB",
    subtitle: "Distributed Key-Value Storage Engine in C++17",
    description: "Sustained 16,132 req/sec at ~6ms average latency across 100 concurrent threads (Apache ab) by engineering a masterless C++17 KV store with Consistent Hashing (100 vNodes/node), Gossip failure detection, Quorum replication (W=2, R=2), std::shared_mutex concurrency, and disk-backed WAL recovery.",
    problemSolved: "Eliminates centralized coordination bottlenecks while guaranteeing crash safety and high concurrent throughput under simulated node failures.",
    tech: ["C++17", "Consistent Hashing", "Gossip Protocol", "Quorum Consensus", "WAL Engine", "std::shared_mutex"],
    githubUrl: "https://github.com/Tejas-Raj01/distributed-system",
    liveUrl: "https://distributed-system-phi.vercel.app/",
    stats: [
      { label: "Throughput", value: "16,132 req/s" },
      { label: "Avg Latency", value: "~6 ms" },
      { label: "Concurrency", value: "100 threads (ab)" }
    ],
    commitSparkline: [4, 9, 14, 22, 38, 45, 30, 52, 68, 41, 55, 33],
    lastCommit: "commit 8a2f1b4: tune quorum consensus write barrier"
  },
  {
    id: "ai-job-platform",
    name: "AI Job Matching Platform",
    subtitle: "Asynchronous FastAPI & Redis Evaluation Pipeline",
    description: "Preserved non-blocking API gateway latency under concurrent document parsing loads by building a stateless FastAPI + SQLAlchemy/Alembic service backed by async Redis workers, Pydantic validation, and multi-model LLM fallback chains.",
    problemSolved: "Offloads heavy evaluation workloads to async workers to preserve non-blocking API gateway latency under sustained request loads.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "SQLAlchemy", "PyTest", "Docker"],
    githubUrl: "https://github.com/Tejas-Raj01/ai-job-platform",
    liveUrl: "https://ai-job-platofrm.vercel.app",
    stats: [
      { label: "API Layer", value: "Stateless FastAPI" },
      { label: "Queue", value: "Async Redis" },
      { label: "Testing", value: "PyTest + CI" }
    ],
    commitSparkline: [5, 11, 16, 24, 20, 31, 27, 36, 22, 18, 25, 19],
    lastCommit: "commit 2f901cb: optimize async worker fallback"
  }
];
