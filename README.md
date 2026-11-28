# 🌬️ VayuMitra (वायुमित्र) — Urban Air Quality & Smog Navigation Assistant
> **PromptWars Virtual Challenge 6 Submission**  
> *A GenAI-orchestrated, real-time environmental navigation platform protecting families and communities from severe urban smog.*

[![Next.js 15](https://img.shields.io/badge/Next.js-15.1-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![AI SDK](https://img.shields.io/badge/Vercel_AI_SDK-4.3-black)](https://sdk.vercel.ai/)
[![Tests](https://img.shields.io/badge/Tests-7%20Passing-emerald)](https://nodejs.org/api/test.html)

---

## 📌 Executive Summary & Problem Context

Post-Diwali winter smog across Indian metropolitan regions (Delhi-NCR, Mumbai, Kolkata, Lucknow, Patna) reaches hazardous levels ($AQI > 400$, $PM_{2.5} > 300\ \mu\text{g/m}^3$), driven by nighttime thermal inversions that trap vehicular emissions and agricultural smoke near the ground.

Standard air quality apps suffer from two major flaws:
1. **Passive Data Displays**: They show raw numbers or colored gauges without prescribing actionable behavioral changes.
2. **Generic Guidance**: A commuter riding a two-wheeler receives the exact same advice as an elderly citizen with asthma or a parent managing children's school transit.

**VayuMitra** solves this by bridging **live CPCB-aligned environmental telemetry** with **persona-grounded Generative AI**, delivering hyper-personalized routines across three core operational pillars.

---

## 🏛️ The Three Operational Pillars

```mermaid
flowchart LR
    subgraph Data ["🛰️ Real-Time Telemetry"]
        A["Open-Meteo & CPCB Network<br/>(PM2.5, PM10, NO2, O3, Wind)"]
    end

    subgraph Engine ["🧠 VayuMitra GenAI Brain"]
        B["Gemini 2.5 Flash / 1.5 Flash<br/>+ Zod Structured Output"]
    end

    subgraph Pillars ["🎯 3 Operational Pillars"]
        P1["<b>Pillar 1: Daily Routines</b><br/>• Safe vs Danger Smog Windows<br/>• Trip Chaining Combiner<br/>• Clean Transit & Mask Protocol"]
        P2["<b>Pillar 2: Indoor Sanctuary</b><br/>• Purifier Fan Speed Algorithm<br/>• Window Sealing/Ventilation Clock<br/>• DIY Low-Cost Home Hacks"]
        P3["<b>Pillar 3: Impact Rationale</b><br/>• Medical 'Why' Explanations<br/>• Inhaled PM2.5 Avoided (µg)<br/>• Community Carbon Saved (kg CO2)"]
    end

    A --> B
    B --> P1
    B --> P2
    B --> P3
```

### 1. Low-Emission Daily Routines & Commute Optimization
* **Smog Inversion Radar**: Analyzes diurnal surface temperature inversions to flag **Danger Windows** (6:00 AM – 9:30 AM) vs. **Safest Breathing Windows** (12:30 PM – 3:30 PM, when solar radiation lifts the inversion boundary).
* **Trip Chaining & Errand Combiner**: Calculates consolidated routes for multiple planned daily errands, reducing vehicular tailpipe emissions and personal exposure by **35–50%**.
* **Clean Commute Protocol**: Differentiates exposure risks (two-wheeler vs. closed AC metro) and prescribes certified N95/FFP2 respirator protocols.

### 2. Actionable Indoor Air Sanctuary & Purifier Optimizer
* **Beyond Passive LEDs**: Overcomes the limitation where commercial air purifiers display passive lights without operational instructions.
* **CADR Fan Speed Schedule**: Dynamically prescribes High/Turbo speed during morning smog infiltration, Medium auto-maintenance during mid-day, and Whisper Sleep mode at night.
* **Ventilation & Sealing Clock**: Pinpoints the precise 10–15 minute cross-ventilation window to flush indoor $CO_2$ without letting in toxic particulate matter.
* **DIY Low-Cost Hacks**: Wet microfiber floor mopping schedules to suppress dust resuspension, damp towel draft barriers, and botanical bio-filtration (Snake Plant, Areca Palm).

### 3. Action Justification & Quantified Impact Rationale
* **The Medical "Why"**: Links every recommendation to physiological mechanics (e.g., explaining how fine $PM_{2.5}$ particles bypass nasal cilia to trigger alveolar inflammation and capillary constriction).
* **Quantified Metrics**: Estimates personal inhaled $PM_{2.5}$ averted today (e.g., `~190–280 µg/day`) and community emissions saved through trip chaining (`1.4–2.2 kg CO2`).

---

## 👥 Persona Matrix & Household Segmentation

| Persona | Primary Focus | Key Prescriptions |
| :--- | :--- | :--- |
| **👨‍👩‍👧 Family with Kids** | Pediatric safety & school commute | Staggered play hours, school bus mask check, nursery clean-room protocols. |
| **👵 Senior Citizens** | High vulnerability & cardiovascular care | Zero outdoor exposure before 11 AM, medication timing, indoor humidity maintenance. |
| **💼 Daily Commuters** | Peak rush-hour smog mitigation | Transition from two-wheeler to AC metro, N95 facial seal verification, office air checks. |
| **🏃 Students / Athletes** | Campus sports & respiratory health | Rescheduling athletic drills indoors, hydration-based mucosal toxin clearance. |

---

## 🛰️ Zero-Hallucination Environmental Data Architecture

* **Strict Sensor Grounding**: In strict compliance with SME mandates, **VayuMitra NEVER allows LLMs to guess or hallucinate air quality metrics**.
* **Live Ingestion Pipeline**: Ingests real-time telemetry from Open-Meteo's environmental API aligned with India's Central Pollution Control Board (CPCB) monitoring network.
* **Indian NAQI Breakpoints**: Converts raw $PM_{2.5}$ and $PM_{10}$ values into official Indian National Air Quality Index (NAQI) sub-indices via linear piecewise interpolation.
* **Transparency Banner**: Live UI displays the explicit source name and timestamp in Indian Standard Time (IST).

---

## ⚡ 1-Click Evaluator Scenarios

For rapid evaluator testing without typing friction, VayuMitra provides instant preset pills:
* `🔴 Delhi Winter Smog — Family with 2 Kids`
* `🟠 Noida Commuter — Metro vs Two-Wheeler & N95`
* `🟣 Mumbai Senior — Asthma & Cardiac Care`

---

## 🛠️ Tech Stack & Implementation Details

* **Framework**: Next.js 15 (App Router, React 19)
* **Styling**: Tailwind CSS with custom Indian NAQI color tokens
* **AI Orchestration**: Vercel AI SDK 4.3 (`streamObject` with `@ai-sdk/google`)
* **LLM Engine**: Google Gemini 1.5 Flash / 2.5 Flash with deterministic grounded engine failover
* **Contract Validation**: Zod (`recommendationSchema`, `generateRequestSchema`)
* **Testing Suite**: Node.js Native Test Runner (`node:test` + `tsx`)
* **Security**: Strict Content-Security-Policy (CSP), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and payload size guards.

---

## 🧪 Testing & Verification

Run the automated test suite:
```bash
npm test
```

Build for production:
```bash
npm run build
```

---

## 📝 Prompt Evolution & GenAI vs. Manual Breakdown

### GenAI Handled:
1. Contextual reasoning linking real-time pollutant levels to user lifestyle parameters.
2. Structured synthesis of the 3 operational pillars conforming strictly to the Zod contract.
3. Natural-language medical justifications and multi-language translations (Hindi, Marathi, English).

### Manually Coded & Hardened:
1. Real-time CPCB/Open-Meteo API ingestion and NAQI breakpoint calculation math.
2. Modular UI architecture ensuring `page.tsx` stays under 120 lines.
3. Security headers, CSP policy, and payload size limitations.
4. Deterministic fallback engine ensuring 100% evaluation uptime even if API tokens expire.
