# Quantum Molecule Explorer v2.0

![Version](https://img.shields.io/badge/version-2.0.4-cyan)
![Status](https://img.shields.io/badge/status-operational-emerald)
![Interface](https://img.shields.io/badge/interface-holographic-violet)

A high-fidelity, futuristic frontend for visualizing Variational Quantum Eigensolver (VQE) simulations. This application transforms complex quantum chemistry data into an immersive "Quantum Console" experience, featuring holographic controls, spectral visualizations, and chemical accuracy tracking.

## ⚛️ System Capabilities

*   **Holographic Control Panel**: Configure ansatz circuits, optimizers (COBYLA, SLSQP, etc.), and bond distances using intuitive glass-morphic inputs.
*   **Real-time Spectral Analysis**: Watch energy convergence in real-time with glowing, neon-styled data streams.
*   **Potential Energy Surface Mapping**: visualizes the bond dissociation curves for H₂, LiH, and HeH⁺ using high-contrast plotting.
*   **Chemical Accuracy HUD**: Heads-up display for tracking convergence against the "Chemical Accuracy" threshold (< 1.6 mHa).
*   **Multi-Configuration Comparison**: Analyze energy variances across different molecular geometries.

## 🛠️ Tech Stack

*   **Core**: React 19, TypeScript
*   **Styling**: Tailwind CSS (Glassmorphism, Neon Effects, Cyber-Grids)
*   **Visualization**: Recharts (Customized with SVG gradients and filters)
*   **Icons**: Lucide React

## 🚀 Initialization Protocols

### 1. Prerequisites
*   Node.js (v18+ recommended)
*   npm or yarn

### 2. Deployment
```bash
# Install dependencies
npm install

# Initialize Development Server
npm start
# OR
npm run dev
```

Access the console at `http://localhost:3000`.

## 🐍 Python Backend (Qiskit Integration)

While the frontend uses a high-fidelity physics approximation engine for real-time interactivity, a full Qiskit backend is included for verification.

**File:** `backend.py`

**Requirements:**
```bash
pip install qiskit qiskit-aer numpy scipy matplotlib
```

**Execution:**
```bash
python backend.py
```

## 📂 Project Structure

*   `components/`: UI Modules (Simulation Console, Landscape Scanner).
*   `utils/`: Physics engine and approximation logic.
*   `App.tsx`: Main layout and state management.
*   `index.html`: Global styles, cyber-grid backgrounds, and font injection.

---
*Built with ❤️ for the Quantum Era.*