/* One line per template: label | group | role | OS | tools | stack | languages | focus
   To add a career, add a line. See CONTRIBUTING.md. */
const TEMPLATE_LINES = `
Frontend|Web and mobile|Frontend Engineer|macOS, Linux|VS Code, Figma, Chrome DevTools|React, Next.js, Tailwind|TypeScript, JavaScript, CSS|Accessibility, performance, design systems
Backend|Web and mobile|Backend Engineer|Linux|Postman, Docker, Grafana|Node.js, Django, PostgreSQL, Redis|Python, Go, SQL|APIs, queues, reliability
Full-stack|Web and mobile|Full-Stack Engineer|macOS, Ubuntu|VS Code, Docker, GitHub Actions|Next.js, FastAPI, PostgreSQL|TypeScript, Python, SQL|Shipping products end to end
iOS|Web and mobile|iOS Developer|macOS|Xcode, Instruments, TestFlight|SwiftUI, Combine, Core Data|Swift, Objective-C|Smooth interfaces, offline-first apps
Android|Web and mobile|Android Developer|Linux, macOS|Android Studio, Firebase, Gradle|Jetpack Compose, Room, Coroutines|Kotlin, Java|Material design, app performance
Cross-platform|Web and mobile|Mobile Developer|macOS|VS Code, Xcode, Android Studio|Flutter, React Native, Firebase|Dart, TypeScript|One codebase, two stores
Machine learning|Data and AI|ML Engineer|Ubuntu, macOS|Jupyter, Weights and Biases, TensorBoard|PyTorch, JAX, ONNX|Python, C++, CUDA|Training, evaluation, efficient inference
Data science|Data and AI|Data Scientist|macOS|Jupyter, Tableau, dbt|pandas, scikit-learn, statsmodels|Python, R, SQL|Experiments, forecasting, storytelling with data
Data engineering|Data and AI|Data Engineer|Linux|Airflow, dbt, Spark UI|Spark, Kafka, Snowflake, Delta Lake|Python, SQL, Scala|Pipelines, warehouses, data quality
Computer vision|Data and AI|Computer Vision Engineer|Ubuntu|OpenCV, Netron, CVAT|PyTorch, TensorRT, OpenVINO|Python, C++|Detection, tracking, edge deployment
NLP and LLMs|Data and AI|NLP Engineer|Ubuntu|Hugging Face, vLLM, LangSmith|Transformers, PEFT, RAG pipelines|Python, TypeScript|Fine-tuning, retrieval, evaluation
MLOps|Data and AI|MLOps Engineer|Linux|MLflow, Kubeflow, Prometheus|Docker, Kubernetes, Ray, Feast|Python, Go, Bash|Model serving, monitoring, reproducibility
Quantitative dev|Data and AI|Quantitative Developer|Linux|perf, Jupyter, Bloomberg|Low-latency C++, kdb+, NumPy|C++, Python, Q|Backtesting, market data, execution
Bioinformatics|Data and AI|Bioinformatician|Linux, HPC clusters|Nextflow, Snakemake, IGV|Biopython, Bioconductor, Conda|Python, R, Bash|Genomics pipelines, reproducible science
Scientific computing|Data and AI|Research Software Engineer|Linux, HPC clusters|Slurm, ParaView, gdb|MPI, OpenMP, PETSc, Julia|Fortran, C++, Julia, Python|Simulation, numerical methods, performance
DevOps|Infrastructure|DevOps Engineer|Linux|Terraform, Ansible, k9s|Docker, Kubernetes, GitHub Actions|Bash, Python, YAML|CI/CD, automation, developer experience
SRE|Infrastructure|Site Reliability Engineer|Linux|Grafana, Prometheus, PagerDuty|Kubernetes, Envoy, OpenTelemetry|Go, Python, Bash|SLOs, incident response, capacity
Cloud architecture|Infrastructure|Cloud Architect|macOS, Linux|Terraform, Pulumi, Cost Explorer|AWS, Azure, GCP, Kubernetes|Python, TypeScript, HCL|Multi-region design, cost, resilience
Platform engineering|Infrastructure|Platform Engineer|Linux|Backstage, ArgoCD, Crossplane|Kubernetes, Helm, service mesh|Go, YAML, Python|Internal platforms, golden paths
Networking|Infrastructure|Network Engineer|Linux, Cisco IOS|Wireshark, GNS3, Netmiko|BGP, OSPF, VXLAN, WireGuard|Python, Bash, YANG|Routing, automation, observability
Databases|Infrastructure|Database Engineer|Linux|pgAdmin, pg_stat, Percona Toolkit|PostgreSQL, MySQL, Redis, ClickHouse|SQL, PL/pgSQL, Python|Query tuning, replication, backups
Systems administration|Infrastructure|Linux Systems Administrator|Debian, RHEL|tmux, Ansible, Nagios|systemd, nginx, ZFS, LDAP|Bash, Python, Perl|Uptime, patching, documentation
Penetration testing|Security|Penetration Tester|Kali Linux|Burp Suite, Nmap, Metasploit, Wireshark|OWASP Top 10, Active Directory|Python, Bash, PowerShell|Web and API testing, red team engagements
Application security|Security|Application Security Engineer|macOS, Linux|Semgrep, CodeQL, Snyk|Threat modeling, SAST, DAST, SBOM|Python, Go, TypeScript|Secure design, code review, fuzzing
Reverse engineering|Security|Reverse Engineer|Arch Linux, Windows VM|Ghidra, IDA, x64dbg, radare2|ELF, PE, Mach-O, YARA|C, x86-64 assembly, Python|Malware analysis, firmware, deobfuscation
Cryptography|Security|Cryptography Engineer|Linux|SageMath, Wycheproof, Tamarin|AES-GCM, Ed25519, zero-knowledge proofs|Rust, Python, C|Protocols, constant-time code, audits
Blockchain|Security|Smart Contract Engineer|macOS|Foundry, Hardhat, Slither|Solidity, EVM, Ethers.js|Solidity, Rust, TypeScript|Protocol design, audits, gas optimization
Firmware|Hardware and low level|Embedded Firmware Engineer|Linux, FreeRTOS|JTAG, logic analyzer, oscilloscope|STM32, ESP32, Zephyr, CMake|C, C++, ARM assembly|Drivers, bootloaders, low-power design
Embedded Linux|Hardware and low level|Embedded Linux Engineer|Linux, Yocto|Buildroot, OpenOCD, minicom|Device tree, U-Boot, Raspberry Pi|C, C++, Python, Bash|Board bring-up, kernel drivers, IoT
Robotics|Hardware and low level|Robotics Engineer|Ubuntu|RViz, Gazebo, rosbag|ROS 2, Nav2, PX4, OpenCV|C++, Python|Perception, control, simulation
FPGA and RTL|Hardware and low level|FPGA Engineer|Linux|Vivado, Verilator, GTKWave|AXI, SystemVerilog, HLS|Verilog, VHDL, SystemVerilog|Timing closure, DSP, SoC design
Operating systems|Hardware and low level|Kernel Developer|Linux, QEMU|gdb, perf, ftrace|Linux kernel, eBPF, Rust for Linux|C, Rust, x86-64 assembly|Schedulers, memory, drivers
Compilers|Hardware and low level|Compiler Engineer|Linux|LLVM, Godbolt, perf|LLVM IR, MLIR, parsing|C++, Rust, OCaml|Optimization passes, language design
Assembly and binary|Hardware and low level|Low-Level Programmer|Arch Linux, FreeBSD|gdb, objdump, nasm, radare2|x86-64, ARM64, RISC-V|ASM, C, Rust|Hand-tuned code, ABIs, binary formats
Graphics and GPU|Hardware and low level|Graphics Programmer|Windows, Linux|RenderDoc, Nsight, PIX|Vulkan, OpenGL, WebGPU, CUDA|C++, GLSL, HLSL, Rust|Real-time rendering, shaders, profiling
Game development|Hardware and low level|Game Developer|Windows, Linux|Unity, Unreal, Blender, Tracy|ECS, Godot, SDL2|C++, C#, GDScript|Gameplay systems, tools, performance
AR and VR|Hardware and low level|XR Developer|Windows, macOS|Unity, Quest Link, Reality Composer|OpenXR, ARKit, WebXR|C#, Swift, C++|Spatial interaction, tracking, comfort
UI and UX design|Design and other|Product Designer|macOS|Figma, Framer, Maze|Design systems, prototyping, Storybook|HTML, CSS, TypeScript|Research, interaction design, accessibility
Technical writing|Design and other|Technical Writer|macOS, Linux|Docusaurus, Vale, Git|Markdown, OpenAPI, Diataxis|Markdown, YAML, Python|API docs, tutorials, docs-as-code
QA and testing|Design and other|Test Automation Engineer|Windows, Linux|Playwright, Postman, Grafana k6|Selenium, Cypress, pytest|Python, TypeScript, Java|Test strategy, flaky test hunting, CI
Developer advocacy|Design and other|Developer Advocate|macOS|OBS, Notion, Figma|Demos, talks, sample apps|TypeScript, Python|Community, tutorials, feedback loops
Open source|Design and other|Open Source Maintainer|Linux|GitHub CLI, Dependabot, Sphinx|Release automation, semantic versioning|Python, Rust, Markdown|Reviews, triage, welcoming new contributors
Creative coding|Design and other|Creative Technologist|macOS|TouchDesigner, Processing, Blender|p5.js, three.js, shaders|JavaScript, GLSL, C++|Generative art, installations, audio-visual
Research|Design and other|Researcher|Linux, macOS|LaTeX, Zotero, Overleaf|Reproducible experiments, Jupyter|Python, MATLAB, C++|Publications, open datasets
Student|Design and other|Computer Science Student|Windows, Linux|VS Code, Git, Discord|Data structures, algorithms, web basics|Python, Java, C|Learning in public, side projects
Blank|Design and other|Your role here|Your OS|Your tools|Your stack|Your languages|What you care about
`;
function buildTemplate(p) {
  const [label, group, role, os, tools, stack, langs, focus] = p;
  return `## System
OS = ${os}
Role = ${role}
Tools = ${tools}
Stack = ${stack}

Languages.Programming = ${langs}
Languages.Real = English

## Focus
Interests = ${focus}

## Contact
GitHub = your-handle
Email = you@example.com
Website = example.com`;
}
const TEMPLATES = TEMPLATE_LINES.trim().split('\n').map(l => {
  const p = l.split('|');
  return { id: p[0], label: p[0], group: p[1], text: buildTemplate(p) };
});
