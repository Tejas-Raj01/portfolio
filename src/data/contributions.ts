export interface DiffLine {
  type: 'context' | 'add' | 'remove';
  text: string;
}

export interface Contribution {
  id: string;
  repo: string;
  fullRepo: string;
  category: string;
  prNumber: string;
  title: string;
  status: 'merged' | 'open';
  problem: string;
  solution: string;
  outcome: string;
  url: string;
  hunkHeader: string;
  diffLines: DiffLine[];
  featured: boolean;
}

// 80/20 Rule: Top 5 highest-impact AI Infrastructure PRs in XYZ format
export const featuredContributions: Contribution[] = [
  {
    id: "vllm-49206",
    repo: "vLLM",
    fullRepo: "vllm-project/vllm",
    category: "LLM Inference Engine",
    prNumber: "49206",
    title: "fix: resolve silent request skipping in PRIORITY scheduling",
    status: "merged",
    problem: "Under peak KV-cache pressure, PRIORITY preemption shifted queue indices without re-indexing, silently skipping subsequent requests.",
    solution: "Re-engineered req_index queue offset calculations in vllm/core/policy.py during preemption eviction.",
    outcome: "Eliminated silent priority request starvation, verified by 0 skipped requests across automated pytest preemption regression suites.",
    url: "https://github.com/vllm-project/vllm/pull/49206",
    hunkHeader: "@@ -184,8 +184,10 @@ def _preempt_by_priority(self, waiting_queue):",
    featured: true,
    diffLines: [
      { type: "context", text: "     for idx, req in enumerate(waiting_queue):" },
      { type: "remove",  text: "-        if req.priority < victim.priority:" },
      { type: "remove",  text: "-            self._evict_block(req)" },
      { type: "add",     text: "+        if req.priority < victim.priority and req.is_scheduled:" },
      { type: "add",     text: "+            self._evict_and_reindex(waiting_queue, idx)" },
      { type: "add",     text: "+            break" },
      { type: "context", text: "     return self._rebalance_budget(waiting_queue)" }
    ]
  },
  {
    id: "vllm-53122",
    repo: "vLLM",
    fullRepo: "vllm-project/vllm",
    category: "Speculative Decoding",
    prNumber: "53122",
    title: "fix: populate draft model quant mapping and guard DFlash fused KV",
    status: "open",
    problem: "Quantized DFlash2 draft models left packed_modules_mapping empty and crashed slicing transposed qkv_proj weights.",
    solution: "Routed draft configs through configure_quant_config and added dtype/dequant guards in DFlashQwen3Model.",
    outcome: "Unblocked FP8 speculative decoding, validated in production at Dataport AöR (sm121), 13 DGX Spark GB10 cases, and Intel Arc B70.",
    url: "https://github.com/vllm-project/vllm/pull/53122",
    hunkHeader: "@@ -82,6 +82,9 @@ def get_draft_quant_config(...):",
    featured: true,
    diffLines: [
      { type: "context", text: "     quant_cfg = resolve_quant_config(draft_model_config)" },
      { type: "remove",  text: "-    return quant_cfg" },
      { type: "add",     text: "+    return configure_quant_config(quant_cfg, draft_arch)" },
      { type: "context", text: " def _build_context_kv_buffers(self):" },
      { type: "add",     text: "+    if qkv_weight.dtype != norm_dtype:" },
      { type: "add",     text: "+        return self._dequant_kv_slice(qkv_weight)" }
    ]
  },
  {
    id: "vllm-69728",
    repo: "vLLM",
    fullRepo: "vllm-project/vllm",
    category: "Disaggregated KV-Cache",
    prNumber: "69728",
    title: "[KVConnector][MoRIIO] Cancel deferred write tasks on request preemption",
    status: "open",
    problem: "Preempted MoRIIO WRITE requests left deferred WriteTasks active, risking stale block submissions after block reallocation.",
    solution: "Cancelled deferred WriteTasks on preemption and reset _scheduled_layers and _scheduled_writes in MoRIIOWriter.",
    outcome: "Prevented stale KV block corruption on resume, validated across 1,149+ MoRIIO unit tests and scheduler preemption repros.",
    url: "https://github.com/vllm-project/vllm/pull/69728",
    hunkHeader: "@@ -142,6 +142,9 @@ def handle_preemption(self, req_id):",
    featured: true,
    diffLines: [
      { type: "context", text: "     for task in self._deferred_writes.pop(req_id, []):" },
      { type: "add",     text: "+        task.transfer_state.cancelled = True" },
      { type: "add",     text: "+    self._scheduled_layers.pop(req_id, None)" },
      { type: "add",     text: "+    self._scheduled_writes.pop(req_id, None)" }
    ]
  },
  {
    id: "vllm-69731",
    repo: "vLLM",
    fullRepo: "vllm-project/vllm",
    category: "Linux Syscalls & CPU Offload",
    prNumber: "69731",
    title: "[Bugfix][CPU Offload] Fall back to libc/syscall when os.memfd_create is unavailable",
    status: "open",
    problem: "Python builds compiled against older glibc headers omit os.memfd_create, crashing CPU KV offloading and Engram pool startup.",
    solution: "Implemented a tiered fallback to host libc.memfd_create, direct __NR_memfd_create syscall, and anonymous mmap.",
    outcome: "Eliminated CPU KV-offload startup crashes in portable Linux environments, verified via monkeypatched unit tests.",
    url: "https://github.com/vllm-project/vllm/pull/69731",
    hunkHeader: "@@ -28,6 +28,9 @@ def create_shared_memfd(name: str, size: int):",
    featured: true,
    diffLines: [
      { type: "context", text: "     if hasattr(os, 'memfd_create'):" },
      { type: "context", text: "         return os.memfd_create(name)" },
      { type: "add",     text: "+    return _libc_or_syscall_memfd_create(name) or _anon_mmap(size)" }
    ]
  },
  {
    id: "pytorch-190034",
    repo: "PyTorch",
    fullRepo: "pytorch/pytorch",
    category: "ML Compiler (TorchInductor)",
    prNumber: "190034",
    title: "inductor: Fall back to ATen for torch.cat with symbolic non-leading dims",
    status: "open",
    problem: "TorchInductor lowered symbolic non-leading torch.cat into pointwise_cat with runtime symint modulo/division (xindex % ks0).",
    solution: "Routed symbolic non-leading torch.cat ops to eager ATen instead of Inductor's ALU-bound pointwise_cat kernel.",
    outcome: "Eliminated ~2-2.5x H100 latency regressions on dynamic-shape workloads compared to eager ATen baselines.",
    url: "https://github.com/pytorch/pytorch/pull/190034",
    hunkHeader: "@@ -714,6 +714,8 @@ def can_codegen_cat_dim(node):",
    featured: true,
    diffLines: [
      { type: "context", text: "     if node.dim != 0 and node.has_symbolic_shapes:" },
      { type: "remove",  text: "-        raise CodegenError('Unsupported symbolic cat')" },
      { type: "add",     text: "+        return False  # Avoid ALU-bound symint modulo/div in pointwise_cat" },
      { type: "context", text: "     return True" }
    ]
  }
];

export const allContributions: Contribution[] = [
  ...featuredContributions,
  {
    id: "vllm-69720",
    repo: "vLLM",
    fullRepo: "vllm-project/vllm",
    category: "Disaggregated KV-Cache",
    prNumber: "69720",
    title: "[KVConnector] Fall back to legacy IPC when extensible KV cache is unavailable",
    status: "open",
    problem: "Connectors declaring EXPORTS_FD crashed with ValueError when paired with memory overrides or elastic EP.",
    solution: "Added OPTIONAL_EXPORTS_FD capability bit composition and LEGACY_IPC fallback hooks.",
    outcome: "Unblocked connector startup across constrained configurations, verified on RTX 4090 D via EngineArgs.create_engine_config().",
    url: "https://github.com/vllm-project/vllm/pull/69720",
    hunkHeader: "@@ -76,6 +76,8 @@ def resolve_kv_cache_access(connector):",
    diffLines: [
      { type: "context", text: "     if not extensible_kv_supported:" },
      { type: "add",     text: "+        if connector.supports_legacy_ipc_fallback():" },
      { type: "add",     text: "+            return KVCacheAccess.LEGACY_IPC" },
      { type: "context", text: "         raise ValueError('Extensible KV cache unavailable')" }
    ],
    featured: false
  },
  {
    id: "vllm-49199",
    repo: "vLLM",
    fullRepo: "vllm-project/vllm",
    category: "Triton GPU Kernels",
    prNumber: "49199",
    title: "[Bugfix] Fix MiniMax M3 index_topk kernel for non-power-of-2 num_idx_heads",
    status: "open",
    problem: "The index_topk Triton kernel failed compilation and threw OOB memory accesses for non-power-of-2 num_idx_heads.",
    solution: "Replaced tl.math.next_power_of_2 with triton.next_power_of_2 and bounded q_mask across CUDA and ROCm paths.",
    outcome: "Enabled arbitrary head counts for MiniMax M3 on CUDA and ROCm, verified with num_idx_heads=6 regression tests.",
    url: "https://github.com/vllm-project/vllm/pull/49199",
    hunkHeader: "@@ -45,6 +45,8 @@ @triton.jit def index_topk_kernel(...):",
    diffLines: [
      { type: "context", text: "     BLOCK_SIZE_HQ = triton.next_power_of_2(num_idx_heads)" },
      { type: "add",     text: "+    q_mask = (h_offsets < num_idx_heads) & (q_offsets < total_q)" }
    ],
    featured: false
  },
  {
    id: "vllm-52935",
    repo: "vLLM",
    fullRepo: "vllm-project/vllm",
    category: "LLM Inference Engine",
    prNumber: "52935",
    title: "fix: resolve memory profiler under-prediction for GDN/Mamba hybrid models",
    status: "open",
    problem: "Static profiling bypassed GDN/Mamba intermediate allocations (skip_attn=True), causing silent startup OOMs.",
    solution: "Disabled skip_attn during profile_run for hybrid models and lowered default max_num_batched_tokens.",
    outcome: "Eliminated startup OOMs for hybrid SSM/Attention models by capturing worst-case activation memory.",
    url: "https://github.com/vllm-project/vllm/pull/52935",
    hunkHeader: "@@ -210,6 +210,8 @@ def profile_run_memory(...):",
    diffLines: [
      { type: "context", text: "     total_peak = base_weights + kv_cache_overhead" },
      { type: "add",     text: "+    if model.has_state_space_layers:" },
      { type: "add",     text: "+        total_peak += model.get_state_space_peak_bytes()" },
      { type: "context", text: "     return total_peak" }
    ],
    featured: false
  },
  {
    id: "vllm-49278",
    repo: "vLLM",
    fullRepo: "vllm-project/vllm",
    category: "LLM Inference Engine",
    prNumber: "49278",
    title: "[Core] Fix EngineDeadError on late KV transfer completion",
    status: "open",
    problem: "Orphaned KV transfer completions arriving after request removal triggered AssertionError and EngineDeadError crashes.",
    solution: "Replaced strict assertions with guarded lookups and warning logs in LMCacheMPWorkerAdapter.",
    outcome: "Prevented full-engine crashes on late external KV transfers, verified via unit tests simulating orphaned completions.",
    url: "https://github.com/vllm-project/vllm/pull/49278",
    hunkHeader: "@@ -88,6 +88,8 @@ async def handle_kv_transfer(...):",
    diffLines: [
      { type: "context", text: "     req = self.requests.get(req_id)" },
      { type: "add",     text: "+    if req is None:" },
      { type: "add",     text: "+        logger.warning('Ignoring orphaned KV completion for %s', req_id); return" }
    ],
    featured: false
  },
  {
    id: "vllm-53118",
    repo: "vLLM",
    fullRepo: "vllm-project/vllm",
    category: "Model Loader Safety",
    prNumber: "53118",
    title: "fix: surface clear error for missing parameters in LinearBase weight loader",
    status: "open",
    problem: "Unexpected checkpoint tensors caused LinearBase.load_weights to fall back to self and crash later with AttributeError.",
    solution: "Added an explicit isinstance(param, torch.nn.Parameter) guard raising a descriptive ValueError.",
    outcome: "Surfaced immediate checkpoint mismatch diagnostics (matching the exact issue hit on Intel XPU GPTQ MoE).",
    url: "https://github.com/vllm-project/vllm/pull/53118",
    hunkHeader: "@@ -945,6 +945,8 @@ def load_weights(self, weights):",
    diffLines: [
      { type: "context", text: "     param = params_dict.get(name, self)" },
      { type: "add",     text: "+    if not isinstance(param, torch.nn.Parameter):" },
      { type: "add",     text: "+        raise ValueError(f'Missing Parameter {name}; got {type(param)}')" }
    ],
    featured: false
  }
];
