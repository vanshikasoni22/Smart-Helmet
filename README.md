# 🛡️ HawkEye — Smart Traffic Enforcement Helmet (STEH)

> An AI-powered web dashboard for real-time traffic violation detection, automated challan generation, and smart enforcement analytics — built for the modern traffic officer.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

---

## 📌 Overview

**HawkEye** is a prototype web application for the *Smart Traffic Enforcement Helmet (STEH)* system. It simulates a full enforcement workflow — from live camera-based vehicle detection to automated digital challan issuance — all from a helmet-mounted AI unit.

The system is designed for Indian traffic police officers and integrates with the **Vahan vehicle database** to auto-populate owner details, check insurance and PUC compliance, and instantly generate official challans with GPS-stamped evidence.

---

## ✨ Features

### 🖥️ Command Dashboard
- Real-time KPI overview: violations today, vehicles scanned, pending challans, fines collected
- Hourly scan activity bar chart and violation type pie chart
- Live system activity log with helmet telemetry events
- Compliance metrics: helmet compliance rate, AI uptime, challan delivery rate

### 📡 Live Detection Feed
- Simulated helmet camera feed with edge AI plate recognition
- Real-time OCR confidence scoring and vehicle locking animation
- Automatic vehicle details pull: owner name, type, insurance, PUC, speed
- One-click **Raise Violation** → routes directly to challan wizard

### 📋 Capture Violation (Challan Wizard)
- 4-step guided wizard: Capture → Vehicle Details → Generate Challan → Success
- Simulated OCR processing with animated plate reveal and progress tracking
- Auto-lookup from Vahan registry — flags expired insurance & PUC
- Violation category selector with pre-set fine amounts
- GPS coordinate auto-stamping from officer's live location
- Unique challan reference number generation and instant confirmation receipt

### 🚘 Vehicle Database
- Searchable registry of registered vehicles
- Insurance, PUC, and registration status display

### 📊 AI Analytics & Insights
- Monthly violation trend (challans issued vs. fines collected)
- Offence category breakdown — top: No Helmet (38%)
- Peak violation hour detection (08:30–09:30 AM)
- Zone-wise performance comparison with animated progress bars
- AI accuracy tracking — **97.4%** confidence rate

### 🗂️ Recent Violations
- Full history of issued challans with status tracking (Pending / Paid / Disputed)
- Searchable and filterable violation log

### ⚙️ Settings
- Officer profile and badge configuration
- Helmet system settings and camera preferences

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion |
| Charts | Recharts |
| Icons | Lucide React |

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/vanshikasoni22/Smart-Helmet.git
cd Smart-Helmet

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

---

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Sidebar.tsx      # Collapsible navigation sidebar
│   ├── Topbar.tsx       # Officer info topbar with GPS & battery
│   ├── Layout.tsx       # App layout wrapper
│   ├── CountUp.tsx      # Animated number counter
│   └── LoadingSkeleton.tsx
│
├── pages/               # Full-page views
│   ├── Dashboard.tsx    # Command center overview
│   ├── LiveDetection.tsx     # Camera feed + OCR detection
│   ├── CaptureViolation.tsx  # 4-step challan wizard
│   ├── VehicleDatabase.tsx   # Vehicle registry search
│   ├── AIAnalytics.tsx       # ML insights & charts
│   ├── RecentViolations.tsx  # Challan history
│   └── Settings.tsx
│
├── data/                # Mock data & vehicle database
├── hooks/               # Custom React hooks (useLiveScanner)
└── types/               # TypeScript type definitions
```

---

## 🎯 Workflow Demo

```
Officer puts on helmet → Camera activates
        ↓
Live Detection scans passing vehicles (OCR + AI)
        ↓
Violation detected (No Helmet / Speeding / Expired PUC)
        ↓
"Raise Violation" triggers Challan Wizard
        ↓
Vahan DB auto-populates owner + compliance data
        ↓
Officer selects infraction → Fine auto-calculated
        ↓
Challan issued with GPS stamp + Unique Reference No.
        ↓
Record logged + SMS dispatch queued to vehicle owner
```

---

## 📸 Pages at a Glance

| Page | Description |
|---|---|
| **Dashboard** | Live KPIs, charts, activity log |
| **Live Detection** | Helmet cam feed with AI target lock |
| **Capture Violation** | Guided challan issuance wizard |
| **Vehicle Database** | Vahan registry search & lookup |
| **AI Analytics** | ML insights, trends, zone performance |
| **Recent Violations** | Challan history & status tracking |
| **Settings** | Officer & device configuration |

---

## 🔮 Roadmap

- [ ] Real camera integration via WebRTC
- [ ] Live Vahan API integration (MoRTH)
- [ ] Offline-first PWA support for low-connectivity zones
- [ ] DigiLocker-based digital challan delivery
- [ ] Multi-officer fleet management dashboard
- [ ] Court escalation and dispute resolution module

---

## 👩‍💻 Author

**Vanshika Soni**  
Built as part of a smart city traffic enforcement prototype project.

---

## 📄 License

This project is for educational and demonstration purposes.
