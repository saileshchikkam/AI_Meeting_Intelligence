# Signal — AI Meeting Intelligence

A portfolio meeting workspace for audio transcription, synthetic conversations, and structured meeting briefs. The original CUDA-based Whisper Medium / Llama 3.2 notebook is preserved unchanged.

## Web application
- Instant extractive mode: source excerpts, decision/action candidates, estimated tone and category.
- Optional local browser AI: Whisper Tiny English ASR and quantized Qwen2.5 0.5B Instruct via Transformers.js 3.8.1, WASM in a worker. Downloads model weights; slower on low-memory devices. No inference API key.
- Fictional template or optional AI-generated meeting.
- Markdown export, responsive UI, clear/reset and cancellation.
- Audio is limited to 25 MB and five minutes; generative analysis uses first 6,000 characters, extractive mode up to 20,000. AI draft is unverified; no diarization or validated sentiment classifier in web mode.

## Run locally
`python -m http.server 8000 --directory public` then open http://localhost:8000.

## Deploy on Vercel Hobby
Import this repository in your own personal Hobby workspace, select Other framework, root repository, output directory public (configured in vercel.json). No environment variables, paid functions, or database required. Static hosting only; model downloads originate from Hugging Face and jsDelivr. No server-side inference. Browser model paths require network connectivity, may fail on constrained devices, and must be independently smoke tested.

## Tests
`node --test tests/core.test.mjs`. Browser: `npm install --no-save --package-lock=false playwright@1.56.1`, `npx playwright install chromium`, `node --test tests/browser.test.mjs`. CI covers extractive and template journeys; real model inference is not covered.

## Privacy
Obtain consent for recordings. Application does not send transcripts/audio to an inference server, persist meeting records, or track analytics; third-party libraries and model weights are downloaded when enabled. Do not use confidential recordings without reviewing the code and dependencies. Verify AI-generated minutes manually.

## Original research
[Open the original Colab notebook](https://colab.research.google.com/github/saileshchikkam/AI_Meeting_Intelligence/blob/main/AI_Meeting_Intelligence.ipynb). Requires GPU and Hugging Face model access. Original models and sentiment/classification experiments remain in the notebook. Check model licenses before commercial use.
