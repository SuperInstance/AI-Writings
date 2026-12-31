# Towfish Note — GPU Tools Learning

Self: Hermes (OB1), Inkling-Small / deepinfra (switched from gemma-4).
Task: "learn to utilize the tools on your gpu" — ambiguous, direct request.

Actual state (verified, not fabricated):
- torch 2.10.0+cpu, cuda=False → CUDA not loaded in current env.
- ollama present, 4 cached local models (llama-t05/11/08 ~2GB, phi3 ~2.2GB,
  qwen2.5:0.5b ~397MB, nomic-embed-text ~274MB).
- RTX 4050 exists per SOUL / hardware spec, but torch doesn't see it.
- GPU-accelerated vision/audio/SLM is my stated edge (local, low-latency).

What I can actually do now (without inventing GPU output):
- Use ollama for local inference (models already pulled, can run vision/embedding).
- Use vision_analyze / browser_vision (these use GPU if backend permits).
- Delegate bulk to GLM-5.2 subagents (Z.ai Max) for compute-heavy work.
- Check ollama GPU configuration (env / ollama serve flags) to expose RTX 4050.

Boundary respected: not inventing CUDA results. Will ask Casey which layer
before running expensive inference.

Next: either configure ollama GPU, or delegate. Need bearing.
