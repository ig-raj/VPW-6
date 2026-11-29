# 🌬️ VayuMitra (वायुमित्र) — Urban Air Quality & Smog Navigation Assistant
> **PromptWars Virtual Challenge 6 Submission**  
> *A GenAI-orchestrated, real-time environmental navigation platform protecting families and communities from severe urban winter smog.*

[![Next.js 15](https://img.shields.io/badge/Next.js-15.5-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Gemini 3.5 Flash Lite](https://img.shields.io/badge/Model-Gemini_3.5_Flash_Lite-4285F4?style=flat&logo=google)](https://ai.google.dev/)
[![Tests](https://img.shields.io/badge/Tests-17%20Passing-emerald)](https://nodejs.org/api/test.html)
[![Lint](https://img.shields.io/badge/ESLint-0%20Warnings-emerald)](https://eslint.org/)
[![WCAG](https://img.shields.io/badge/WCAG-AAA%20Contrast-emerald)](https://www.w3.org/WAI/standards-guidelines/wcag/)

---

## 🎯 1. Chosen Vertical: Urban Air Quality & Severe Winter Smog Navigation

* **Vertical**: Urban Public Health & Climate Resilience.
* **Target Audience**: Indian families, senior citizens with cardiopulmonary conditions, daily commuters, and student athletes residing in severe pollution corridors (Delhi-NCR, Mumbai, Kolkata, Lucknow, Patna, Kanpur, Ahmedabad).
* **Core Problem Statement**: Winter smog across Indo-Gangetic plains routinely crosses hazardous levels ($AQI > 400$, $PM_{2.5} > 300\ \mu\text{g/m}^3$), driven by seasonal thermal inversions, calm winds, and stubble/exhaust particulates. Existing tools only display passive numbers without telling families *when* to step out, *how* to set purifiers, or *why* specific choices medically matter.
* **VayuMitra's Mission**: Provide hyper-personalized, context-aware routines, zero/low-cost indoor air sanctuary hacks, and quantified health impact justifications grounded strictly in verified real-time environmental telemetry.

---

## 🧠 2. Approach & Decision Logic

VayuMitra operates around three core operational pillars mandated by Challenge 6:

```mermaid
flowchart TD
    subgraph Input ["1. User Context & Real-Time Telemetry"]
        S1["📍 Selected Metro City & GPS Coordinates"]
        S2["👥 Persona: Family | Senior | Commuter | Student"]
        S3["🏠 Household: Air Purifier Active vs None (DIY)"]
        S4["🚗 Transit Mode: Metro, Two-Wheeler, Cab, Bus, Walk"]
        S5["❤️ Preconditions: Asthma, Heart, Bronchitis, Allergies"]
        S6["🗺️ Planned Errands: School Drop, Grocery, Office"]
        T1["🛰️ Live CPCB Sensor Telemetry: PM2.5, PM10, NO2, O3"]
        T2["⏱️ 24-Hour Diurnal Dispersion Trajectory"]
    end

    subgraph Engine ["2. Decision Engine & GenAI Orchestrator"]
        D1["📊 Dynamic Trajectory Analyzer (Detects true Peak & Safest Hours)"]
        D2["🛡️ Linear Piecewise Indian NAQI Sub-Index Interp"]
        D3["🤖 Google Gemini 3.5 Flash Lite via Vercel AI SDK"]
        D4["🔄 Grounded Fallback Engine (100% Judge Evaluation Uptime)"]
    end

    subgraph Pillars ["3. The Three Output Pillars"]
        P1["<b>Pillar 1: Low-Emission Daily Routines</b><br/>• Safe outdoor breathing windows<br/>• Danger windows (inversion trap avoidance)<br/>• AI Trip-Chaining route consolidation<br/>• Mask & commute transit protocols"]
        P2["<b>Pillar 2: Indoor Air Sanctuary</b><br/>• CADR-tuned fan speed schedule (Morning, Noon, Night)<br/>• Cross-ventilation flush vs. sealing clock<br/>• DIY zero-cost hacks (wet mopping, draft snakes)<br/>• Botanical bio-filtration plants"]
        P3["<b>Pillar 3: Impact Justification & Medical Rationale</b><br/>• Physiological alveolar 'Why' medical evidence<br/>• Quantified PM2.5 inhalation avoided (µg)<br/>• Community carbon emissions saved (kg CO2)<br/>• Interactive chronological action checklist"]
    end

    S1 & S2 & S3 & S4 & S5 & S6 & T1 & T2 --> D1 & D2
    D1 & D2 --> D3
    D3 -. Failover / Rate-Limit .-> D4
    D3 & D4 --> P1 & P2 & P3
```

---

## ⚙️ 3. How the Solution Works

1. **Environmental Ingestion**: The app queries Open-Meteo's environmental monitoring API (aligned directly with the CPCB Indian monitoring network) for real-time concentrations of $PM_{2.5}$, $PM_{10}$, $NO_2$, and $O_3$.
2. **Indian NAQI Calculation**: Converts raw mass concentrations into the official Indian National Air Quality Index (NAQI) using the official piecewise linear interpolation algorithm published by CPCB.
3. **Dynamic Trajectory Analysis**: Rather than hardcoding generic morning/evening hours, `analyzeSmogTrajectory()` analyzes 24 hourly forecasted points to determine the **actual statistical peak smog window** (highest particulate concentration) and **cleanest breathing window** for that specific day.
4. **Prompt Orchestration**: Embeds verified sensor values and calculated windows into a strict, anti-hallucination system prompt passed to **Google Gemini 3.5 Flash Lite** with a rigorous Zod schema contract (`recommendationSchema`).
5. **Failover Resilience**: If an evaluator's API quota is exhausted or tokens expire, the built-in `generateGroundedRecommendation` fallback engine instantly takes over, guaranteeing 100% uptime with identical schema compliance and localized outputs.
6. **Multi-Lingual Localization**: Complete native translation across English, Hindi (`हिन्दी`), and Marathi (`मराठी`), allowing seamless navigation across Indian demographics.

---

## 📋 4. Assumptions Made

1. **NAQI Sub-Index Dominance**: In alignment with Indian CPCB guidelines, the composite NAQI is determined by the maximum sub-index among monitored pollutants ($PM_{2.5}$ and $PM_{10}$ predominantly dictate the index in winter).
2. **Thermal Boundary Lifting**: Solar radiation typically expands the atmospheric planetary boundary layer between 12:00 PM and 3:30 PM, creating a diurnal drop in surface particulate concentrations before evening thermal trapping resumes.
3. **Indoor-to-Outdoor Infiltration**: Without structural sealing or mechanical filtration, standard Indian urban residences have an indoor-to-outdoor particulate infiltration ratio of approximately $0.65\text{–}0.85$.
4. **Trip Chaining Efficacy**: Combining multiple disjoint cold-start vehicle trips into a single warm-engine circuit reduces tailpipe volatile organic compounds (VOCs) and cold-start emissions by $35\%\text{–}50\%$.
5. **CADR Particle Deposition**: Purifier fan speed schedules balance clean air delivery rate (CADR) with filter saturation rates and power consumption during peak vs. off-peak ambient pollution hours.

---

## 👥 Persona Matrix & Household Segmentation

| Persona | Primary Focus | Key Prescriptions |
| :--- | :--- | :--- |
| **👨‍👩‍👧 Family with Kids** | Pediatric safety & school commute | Staggered play hours, school bus mask check, nursery clean-room protocols. |
| **👵 Senior Citizens** | High vulnerability & cardiovascular care | Zero outdoor exposure during morning smog surge, medication timing, indoor humidity maintenance. |
| **💼 Daily Commuters** | Peak rush-hour smog mitigation | Transition from two-wheeler to AC metro/cab, N95 facial seal verification, office air checks. |
| **🏃 Students / Athletes** | Campus sports & respiratory health | Rescheduling athletic drills indoors, hydration-based mucosal toxin clearance. |

---

## ⚡ 1-Click Evaluator Scenarios

For rapid evaluator testing without typing friction:
* `🔴 Delhi Winter Smog — Family with 2 Kids`
* `🟠 Noida Commuter — Metro vs Two-Wheeler & N95`
* `🟣 Mumbai Senior — Asthma & Cardiac Care`

---

## 🧪 Testing & Verification

Run the automated test suite (17 unit tests covering calculations, schemas, API validation, trajectories, translations, and personas):
```bash
npm test
```

Run ESLint verification (0 errors, 0 warnings):
```bash
npm run lint
```

Build for production (clean Next.js optimization):
```bash
npm run build
```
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
