# SHRI KAVIN D K // AI & Data Science Portfolio
### 3D Scrollytelling Developer Portfolio & Research HUD (Awwwards SOTD Standard)

Designed and engineered for **Shri Kavin D K** — AI & Data Science Engineer / Trustworthy & Safety AI Researcher (Sri Krishna College of Engineering and Technology, CGPA: 8.40, Coimbatore, Tamil Nadu).

---

## 🌟 Key Features & Architectural Highlights

### 1. 3D WebGL Canvas Architecture (Three.js)
- **Scrollytelling Waypoints**:
  - **Zone 0 (Origin / Hero)**: Camera `[0, 1.5, 7]` looking at `[0, 0, 0]` — Wireframe icosahedron central reactor with glowing inner core and multi-axis orbital rings.
  - **Zone 1 (Featured Work / Lab)**: Camera `[-4.5, 2.5, 4.5]` looking at `[-1.5, 0.5, 0]` — Angled isometric flight path onto 4 floating holographic project prisms.
  - **Zone 2 (Skills & Arsenal)**: Camera `[4.0, -1.2, 5.0]` looking at `[1.0, -0.5, 0]` — Lateral sweep into a glowing 3D constellation lattice neural network.
  - **Zone 3 (Command Uplink)**: Camera `[0, -4.5, 6.0]` looking at `[0, -4.5, 0]` — Top-down tilted view overlooking a cyber matrix floor grid and uplink beacon.
- **Micro-Interactions & Performance**:
  - Hermite smoothstep camera interpolation mapped 1:1 to window scroll progress.
  - Damped mouse parallax inertia for realistic spatial depth.
  - Capped pixel ratio at 1.5 to guarantee solid 60 FPS across all displays.
  - 1,800+ volumetric drifting star & dust particles with additive blending.
  - Interactive raycasting on 3D project shards that expand, rotate faster, and open telemetry modals on click.

### 2. Audio Engine (Web Audio API)
- Zero-external-asset sci-fi sound effects:
  - High-frequency laser clicks
  - Micro-acoustic hover blips
  - Sci-fi waypoint camera warp glides
  - Affirmative telemetry transmission chimes
  - Terminal mechanical keystrokes
- Audio toggle switch with live animated equalizer wave bars.

### 3. Cyber Command HUD & Sections
- **Top HUD Bar**: Live local time in IST, status beacon (`SYSTEM: OPERATIONAL / OPEN TO RESEARCH & INTERNSHIPS`), Coimbatore coordinates (`11.0168° N, 76.9558° E`), audio toggle, and scroll progress ticker.
- **Hero Section**: Editorial typography, academic credentials (SKCET CGPA: 8.40), mission statement, stat badges, and programmatic glide buttons.
- **Featured Research**:
  - `PromptShield AI` (LLM Security / Privacy Assistant)
  - `TRUSTDB-AI` (Trustworthy Database Question Answering Agent)
  - `Thermo Bloom` (Data-Center Waste-Heat Digital Twin)
  - `HemoVision` (Non-Invasive Computer Vision Screening)
- **Technical Arsenal**: Categorized competency matrix with animated depth meters (AI & Research, Core Languages, Data & Analytics, Frameworks & Tools, Credentials & Certifications).
- **Command Uplink**: Interactive cyber terminal with command execution (`help`, `projects`, `skills`, `creds`, `whoami`, `uplink`, `clear`), direct dispatch form with confetti explosion, copyable email toast, and verified links.

---

## 🛠️ Stack & Dependencies
- **Framework**: React 19 + Vite 8
- **Styling**: Tailwind CSS + Custom Spatial Glassmorphism & Cyber Scanlines
- **3D Graphics**: Three.js (WebGL Scene, Cameras, Shaders, Raycaster, Buffers)
- **Audio**: Web Audio API Procedural Synthesizer
- **Icons**: Lucide React + Custom SVG Vectors
- **FX**: Canvas Confetti

---

## 🚀 Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```
