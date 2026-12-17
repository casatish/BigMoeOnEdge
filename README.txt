BigMoeOnEdge desktop v0.57.1, windows-x86_64

Start bmoe-server.exe (double-click it on Windows, or run ./bmoe-server.exe --open) and use the page it opens
at http://127.0.0.1:8765/. Download a model from the Models page or point it at a gguf you
have. Everything runs on this machine; the server listens on this machine only.

Settings and downloaded models live in your user data folder; ./bmoe-server.exe --help lists the
options. The HTTP API (OpenAI-compatible chat included) is documented in docs/server-api.md
in the repository. Keep this folder together: the libraries beside the program are its
compute backends, loaded at start-up; a GPU backend loads only where its driver is
installed, and the Plan page says which devices were found.

NVIDIA GPU: the CUDA backend is a pack of its own, for its size. The app installs it from
Settings when it finds an NVIDIA driver; bmoe-cli loads it when its files sit beside the
program: extract bmoe-pack-cuda-v0.57.1-windows-x86_64 from the same release page into
this folder.
