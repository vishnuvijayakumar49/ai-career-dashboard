# CLAUDE.md — AI Career Intelligence Dashboard
## Seminar: "Using AI Effectively for Project & Product Development"

---

## 🎯 Project Overview

Build a **single-page, no-login React application** that serves as an interactive career intelligence dashboard for a university/corporate seminar on using AI in product and project development. The audience is students, early-career professionals, and career switchers.

The app should feel like a **premium data product** — not a student project. Think Bloomberg Terminal meets a modern product analytics dashboard. Dark theme. Rich with real data. Instantly useful.

**Primary goal:** Users search or browse AI-adjacent career paths, and the UI comes alive with salary charts, degree pathways, skill radars, market trends, and job opportunity maps — all seeded with real 2025 market data.

---

## 🏗 Tech Stack

- **Framework:** React (single `.jsx` file, default export)
- **Charts:** Recharts (`BarChart`, `AreaChart`, `RadarChart`, `PieChart`, `LineChart`)
- **Styling:** Tailwind CSS utility classes only (no custom CSS files, no `styled-components`)
- **Icons:** Lucide React (`lucide-react@0.263.1`)
- **State:** React `useState`, `useEffect` — no external state libraries
- **No backend. No auth. No localStorage. Everything in-memory.**
- Google Fonts loaded via `@import` in a `<style>` tag inside the component

---

## 🎨 Design Direction: "Dark Intelligence"

**Aesthetic:** Editorial dark theme. Dense but airy. Data-forward. Professional without being boring.

**Visual identity:**
- Background: `#06060f` (near-black with a blue undertone)
- Surface cards: `rgba(255,255,255,0.04)` with `1px solid rgba(255,255,255,0.08)` borders
- Accent system: Each career role gets its own accent color (see seed data below)
- Typography: `Space Grotesk` for headings (characterful geometric sans), `Inter` for body
- Load both from Google Fonts

**Key design rules:**
- Every card has a colored top-border accent matching the career's color
- Charts use the career's accent color when a role is selected
- Stats use oversized numbers (`text-3xl font-black`) with tiny labels above
- Use `backdrop-filter: blur(20px)` on the sticky header
- Subtle animated gradient mesh background (CSS `@keyframes` moving gradient blobs)
- Hover states on cards: `translateY(-4px)` with a soft box-shadow glow in the card's accent color
- Demand badges use color-coded pills: Explosive=red, Very High=orange, High=amber, Growing=green
- All transitions: `transition: all 0.2s ease`

**Never use:**
- White backgrounds
- Purple gradients on white
- Default browser fonts
- Flat, un-styled table lists where a chart would work better

---

## 📐 Layout Architecture

### Global Layout
```
[Sticky Header — logo + live stats ticker + search bar]
  |
[Home View]
  ├── [Hero KPI Row — 4 stat cards]
  ├── [Market Overview Row — salary bar chart + YoY growth bar chart]
  ├── [Filter Bar — sector pills + search input]
  └── [Career Card Grid — 4 columns, responsive]

[Detail View] (replaces Home when a career card is clicked)
  ├── [Hero Banner — icon, title, description, 4 stat cards, demand badge]
  ├── [Outlook Banner — highlighted insight bar]
  ├── [Tab Navigation — Overview | Salary | Degrees | Skills | Market]
  └── [Tab Content — 2-column grid of charts and data panels]
```

### Responsive Breakpoints (Tailwind)
- Mobile: 1 column card grid
- Tablet (md): 2 column card grid
- Desktop (lg+): 4 column card grid
- Detail view: always 2-column on md+, stacked on mobile

---

## 🔍 Search & Filter Behavior

The search input in the **filter bar** (home view) should filter career cards in real-time (no submit button needed) against:
- Career title
- Skills array
- Degrees array
- Sector
- Industries array

The **sector filter pills** ("All", "Engineering", "Product", "Analytics", "Research", "Design", "Leadership") filter independently and compose with the search query (both must match).

When zero results match, show a centered empty state with a magnifying glass emoji and a helpful message.

The **header search bar** (always visible) should do the same filtering, synced with the filter bar input.

---

## 📊 Charts Required Per Tab

### Tab 1: Overview
- **Radar Chart** — Skill profile (6 axes: technical + soft skills weighted 0–100)
- **Pie Chart** — Industry distribution of job openings (5 slices)

### Tab 2: Salary
- **Bar Chart** — Salary by experience level (Entry / Mid / Senior / Lead)
- **Area Chart** — Salary trend over time (2021–2025), with gradient fill
- **4-cell KPI grid** — Entry, Mid, Senior, Top earner

### Tab 3: Degrees
- **Degree list** — Preferred degrees highlighted with star icon + accent border
- **Degree level split** — Small bar chart: % of job postings requiring Bachelor's vs Master's vs PhD vs None (use real data from 365 Data Science research)
- **Certifications list** — Numbered, styled
- **Salary by degree level** — Small bar chart (No degree → Bachelor's → Master's → PhD)

### Tab 4: Skills
- **Horizontal skill bars** — Each skill with animated fill bar and % label
- **Radar Chart** (same data, different visual angle)
- **"Skill Premium" callout** — Which skill commands the highest salary uplift

### Tab 5: Market
- **Pie Chart** — Industry distribution (same as Overview)
- **4-cell KPI grid** — Openings, Remote %, YoY Growth, Demand
- **2-cell insight cards** — "Top Hiring Region" + "Salary Premium vs Non-AI"

### Global Charts (Home View)
- **Horizontal Bar Chart** — Avg salary by role (sorted descending, each bar colored by role accent)
- **Vertical Bar Chart** — YoY demand growth % by role (each bar colored by role accent)

---

## 🌱 Seed Data (2025 — Sourced from Industry Research)

> All salary figures in USD. Sources: Glassdoor, Levels.fyi, BLS, 365 Data Science, PwC AI Jobs Barometer, Veritone Q1 2025 Report, FinalRoundAI, Second Talent.

### Global Market Stats (for Hero KPI Row)
```js
{
  medianAISalary: "$156,998",        // Veritone Q1 2025 median
  avgAIEngineerSalary: "$206,000",   // 365 Data Science / Glassdoor 2025
  totalUSOpenings: "35,445",         // Veritone Q1 2025
  yoyGrowth: "+25.2%",               // Q1 2025 vs Q1 2024
  salaryPremiumVsTech: "+28%",       // PwC AI Jobs Barometer 2025
  fastestGrowingRole: "Prompt Eng.", // +135.8% demand YoY
  newJobsBy2030: "97M",              // WEF Future of Jobs 2025
  globalOpenings: "500,000+"         // WEF / 365 Data Science
}
```

### Career Roles (8 total)

#### 1. AI / ML Engineer
```js
{
  id: "ai_ml_engineer",
  title: "AI / ML Engineer",
  icon: "⚙️",
  color: "#00e5ff",
  sector: "Engineering",
  demand: "Explosive",
  openings: 42000,
  globalOpenings: 500000,
  yoyGrowth: 32,
  avgSalary: 206000,
  entryLevel: 143000,
  midLevel: 185000,
  senior: 269000,
  topEarner: 440000,       // Meta cap, per FinalRoundAI
  remotePercent: 61,
  californiaShare: 33,     // 365 Data Science
  description: "Build and deploy ML models powering recommendation engines, fraud detection, and autonomous systems. The #1 most posted AI job title in Q1 2025.",
  outlook: "BLS projects 23% growth through 2033. 500,000+ open globally. Salaries jumped $50K YoY — the single largest annual increase in tech history.",
  degrees: [
    { name: "Engineering", preferred: true, jobPostingShare: 70 },        // 365 Data Science
    { name: "Computer Science", preferred: true, jobPostingShare: 61 },
    { name: "Machine Learning", preferred: false, jobPostingShare: 42 },
    { name: "Data Science", preferred: false, jobPostingShare: 22 },
    { name: "Mathematics", preferred: false, jobPostingShare: 15 }
  ],
  degreeLevel: { phd: 28, masters: 24, bachelors: 24, none: 24 },         // 365 Data Science
  minDegree: "Bachelor's (24% no req.)",
  topDegree: "Master's or PhD in CS/Engineering",
  skills: [
    { name: "Python", level: 95, postingShare: 71 },    // 365 Data Science
    { name: "AWS / Azure / GCP", level: 88, postingShare: 59 },
    { name: "TensorFlow / PyTorch", level: 92, postingShare: 60 },
    { name: "MLOps / Deployment", level: 80, postingShare: 55 },
    { name: "SQL", level: 72, postingShare: 17 },
    { name: "NLP / LLMs", level: 85, postingShare: 20 }
  ],
  radarAxes: [
    { axis: "Coding", level: 95 },
    { axis: "Math/Stats", level: 88 },
    { axis: "ML Frameworks", level: 92 },
    { axis: "Cloud/DevOps", level: 78 },
    { axis: "Communication", level: 55 },
    { axis: "Business Sense", level: 42 }
  ],
  salaryByExp: [
    { label: "Entry (0–2y)", salary: 143 },
    { label: "Mid (2–5y)", salary: 185 },
    { label: "Senior (5–10y)", salary: 250 },
    { label: "Lead/Staff (10y+)", salary: 330 }
  ],
  salaryTrend: [
    { year: "2021", salary: 120 }, { year: "2022", salary: 135 },
    { year: "2023", salary: 145 }, { year: "2024", salary: 156 }, { year: "2025", salary: 206 }
  ],
  industries: [
    { name: "Big Tech", share: 38 }, { name: "Startups", share: 28 },
    { name: "Finance", share: 16 }, { name: "Healthcare", share: 12 }, { name: "Other", share: 6 }
  ],
  topIndustries: ["Tech", "Finance", "Healthcare", "Automotive", "Defence"],
  certifications: [
    "AWS Machine Learning Specialty",
    "Google Professional ML Engineer",
    "Azure AI Engineer Associate",
    "NVIDIA Deep Learning Cert"
  ]
}
```

#### 2. AI Product Manager
```js
{
  id: "ai_product_manager",
  title: "AI Product Manager",
  icon: "🎯",
  color: "#ff6b6b",
  sector: "Product",
  demand: "Very High",
  openings: 12339,          // actual hires Jan 2024–Oct 2025, aakashg.com report
  yoyGrowth: 41,
  avgSalary: 185000,        // LaunchNotes / industry average
  entryLevel: 110000,
  midLevel: 160000,
  senior: 286000,           // aakashg.com: senior AI PMs at top companies
  topEarner: 569000,        // aakashg.com: top comp at OpenAI/Google
  remotePercent: 54,
  description: "Bridge AI capabilities and business strategy. 60% of AI PMs don't come from CS backgrounds — domain expertise and product instinct often trump technical credentials.",
  outlook: "Hiring doubled in 2025 (12,000+ new roles). Meta AI PMs average $352K. Netflix posted $300K–$900K range. Senior AI PMs at top companies: $286K–$569K.",
  degrees: [
    { name: "Computer Science", preferred: true, jobPostingShare: 45 },
    { name: "Business Administration", preferred: true, jobPostingShare: 40 },
    { name: "Data Science", preferred: false, jobPostingShare: 30 },
    { name: "Engineering", preferred: false, jobPostingShare: 28 },
    { name: "Cognitive Science", preferred: false, jobPostingShare: 15 },
    { name: "Psychology / HCI", preferred: false, jobPostingShare: 12 }
  ],
  degreeLevel: { phd: 8, masters: 38, bachelors: 44, none: 10 },
  minDegree: "Bachelor's in any field",
  topDegree: "MBA + technical background, or CS + MBA combo",
  skills: [
    { name: "Product Strategy", level: 92, postingShare: 85 },
    { name: "ML / AI Literacy", level: 72, postingShare: 70 },
    { name: "Data Analysis / SQL", level: 80, postingShare: 68 },
    { name: "Stakeholder Management", level: 90, postingShare: 80 },
    { name: "Prompt Engineering", level: 65, postingShare: 45 },
    { name: "Agile / Scrum", level: 85, postingShare: 75 }
  ],
  radarAxes: [
    { axis: "Strategy", level: 92 },
    { axis: "ML Literacy", level: 72 },
    { axis: "Data Analysis", level: 80 },
    { axis: "Leadership", level: 90 },
    { axis: "Communication", level: 95 },
    { axis: "Coding", level: 38 }
  ],
  salaryByExp: [
    { label: "Entry (0–2y)", salary: 110 },
    { label: "Mid (2–5y)", salary: 160 },
    { label: "Senior (5–10y)", salary: 286 },
    { label: "Director (10y+)", salary: 420 }
  ],
  salaryTrend: [
    { year: "2021", salary: 100 }, { year: "2022", salary: 120 },
    { year: "2023", salary: 140 }, { year: "2024", salary: 160 }, { year: "2025", salary: 185 }
  ],
  industries: [
    { name: "SaaS / Enterprise", share: 35 }, { name: "Fintech", share: 25 },
    { name: "HealthTech", share: 18 }, { name: "E-commerce", share: 14 }, { name: "Other", share: 8 }
  ],
  topIndustries: ["SaaS", "Fintech", "HealthTech", "E-commerce", "AI Labs"],
  certifications: [
    "Product School AI PM Certification",
    "IBM AI Product Manager Professional Certificate",
    "Duke University AI Product Management (Coursera)",
    "UW Professional Specialization in ML PM"
  ]
}
```

#### 3. Data Scientist
```js
{
  id: "data_scientist",
  title: "Data Scientist",
  icon: "📊",
  color: "#a29bfe",
  sector: "Analytics",
  demand: "High",
  openings: 35000,
  yoyGrowth: 36,             // 10% YoY per Veritone; BLS 32% projected growth
  avgSalary: 160000,
  entryLevel: 100000,
  midLevel: 140000,
  senior: 210000,
  topEarner: 350000,         // Amazon $230,900 base; total comp higher
  remotePercent: 68,
  description: "Extract actionable insights from complex datasets using statistics, ML, and storytelling. The most versatile AI role — 57% of postings seek 'versatile professionals' across the full data pipeline.",
  outlook: "BLS projects 32% growth through 2032 — one of the fastest of any US occupation. Salary range $160K–$200K for 32% of all 2025 postings. Data science degrees now appear in 70% of job listings, up from 47% in 2024.",
  degrees: [
    { name: "Data Science", preferred: true, jobPostingShare: 70 },      // jumped from 47% in 2024
    { name: "Statistics", preferred: true, jobPostingShare: 55 },
    { name: "Computer Science", preferred: true, jobPostingShare: 52 },
    { name: "Engineering", preferred: false, jobPostingShare: 35 },
    { name: "Mathematics", preferred: false, jobPostingShare: 30 },
    { name: "Physics / Economics", preferred: false, jobPostingShare: 15 }
  ],
  degreeLevel: { phd: 20, masters: 54, bachelors: 20, none: 26 },        // 365 Data Science
  minDegree: "Bachelor's (26% no specific req.)",
  topDegree: "Master's or PhD in Statistics, Data Science, or CS",
  skills: [
    { name: "Python", level: 95, postingShare: 80 },
    { name: "SQL", level: 90, postingShare: 70 },
    { name: "Machine Learning", level: 88, postingShare: 77 },    // 77% of AI job postings
    { name: "R / Statistics", level: 78, postingShare: 45 },
    { name: "PyTorch / TensorFlow", level: 72, postingShare: 22 },
    { name: "Data Visualization", level: 82, postingShare: 50 }
  ],
  radarAxes: [
    { axis: "Statistics", level: 95 },
    { axis: "Coding", level: 85 },
    { axis: "ML/AI", level: 88 },
    { axis: "Storytelling", level: 78 },
    { axis: "Domain Know.", level: 72 },
    { axis: "Business Sense", level: 65 }
  ],
  salaryByExp: [
    { label: "Entry (0–2y)", salary: 100 },
    { label: "Mid (2–5y)", salary: 140 },
    { label: "Senior (5–10y)", salary: 195 },
    { label: "Principal (10y+)", salary: 275 }
  ],
  salaryTrend: [
    { year: "2021", salary: 105 }, { year: "2022", salary: 118 },
    { year: "2023", salary: 130 }, { year: "2024", salary: 145 }, { year: "2025", salary: 160 }
  ],
  industries: [
    { name: "Tech", share: 40 }, { name: "Finance", share: 22 },
    { name: "Healthcare / Pharma", share: 18 }, { name: "Retail", share: 12 }, { name: "Gov / Research", share: 8 }
  ],
  topIndustries: ["Tech", "Finance", "Healthcare", "Retail", "Government"],
  certifications: [
    "Google Professional Data Engineer",
    "IBM Data Science Professional Certificate",
    "AWS Data Analytics Specialty",
    "Microsoft Azure Data Scientist Associate"
  ]
}
```

#### 4. Prompt Engineer
```js
{
  id: "prompt_engineer",
  title: "Prompt Engineer",
  icon: "✍️",
  color: "#ffd93d",
  sector: "AI Specialist",
  demand: "Explosive",
  openings: 8500,
  yoyGrowth: 135,           // Second Talent: 135.8% demand surge
  avgSalary: 175000,
  entryLevel: 120000,
  midLevel: 160000,
  senior: 230000,
  topEarner: 335000,
  remotePercent: 80,
  description: "Design and optimize prompts for LLMs in production systems. The scarcest AI role in 2025 — demand surged 135.8% while supply remains tiny. No CS degree often required; a portfolio beats a diploma.",
  outlook: "Prompt Engineer demand grew 135.8% in 2025 — the highest growth rate of any AI role. Over 75% of AI listings seek domain experts; prompt engineers with legal, medical, or finance domain knowledge command the biggest premiums.",
  degrees: [
    { name: "Computer Science", preferred: true, jobPostingShare: 45 },
    { name: "Linguistics / NLP", preferred: true, jobPostingShare: 38 },
    { name: "Cognitive Science", preferred: false, jobPostingShare: 25 },
    { name: "Philosophy / Logic", preferred: false, jobPostingShare: 18 },
    { name: "Any STEM field", preferred: false, jobPostingShare: 30 }
  ],
  degreeLevel: { phd: 10, masters: 25, bachelors: 35, none: 30 },
  minDegree: "Bachelor's or strong portfolio (30% no req.)",
  topDegree: "Master's in Computational Linguistics, NLP, or CS",
  skills: [
    { name: "LLM APIs (OpenAI/Claude/Gemini)", level: 98, postingShare: 90 },
    { name: "Python Scripting", level: 72, postingShare: 65 },
    { name: "Technical Writing", level: 92, postingShare: 85 },
    { name: "NLP Fundamentals", level: 85, postingShare: 70 },
    { name: "Evaluation Methods", level: 88, postingShare: 75 },
    { name: "Domain Expertise", level: 80, postingShare: 70 }
  ],
  radarAxes: [
    { axis: "LLM Knowledge", level: 98 },
    { axis: "Writing Clarity", level: 92 },
    { axis: "Critical Thinking", level: 90 },
    { axis: "Coding (Python)", level: 72 },
    { axis: "Domain Expertise", level: 80 },
    { axis: "Evaluation", level: 88 }
  ],
  salaryByExp: [
    { label: "Junior (0–2y)", salary: 120 },
    { label: "Mid (2–4y)", salary: 162 },
    { label: "Senior (4–8y)", salary: 215 },
    { label: "Principal (8y+)", salary: 295 }
  ],
  salaryTrend: [
    { year: "2022", salary: 82 }, { year: "2023", salary: 118 },
    { year: "2024", salary: 148 }, { year: "2025", salary: 175 }
  ],
  industries: [
    { name: "AI Labs / SaaS", share: 32 }, { name: "Legal / Compliance", share: 20 },
    { name: "Content / Media", share: 18 }, { name: "Healthcare AI", share: 16 }, { name: "Other", share: 14 }
  ],
  topIndustries: ["AI Labs", "Legal Tech", "Healthcare AI", "Content", "Enterprise SaaS"],
  certifications: [
    "DeepLearning.AI Prompt Engineering for Developers",
    "Anthropic Prompt Engineering (claude.ai)",
    "LangChain Practitioner Certificate",
    "OpenAI Applied AI Developer"
  ]
}
```

#### 5. AI Research Scientist
```js
{
  id: "ai_research_scientist",
  title: "AI Research Scientist",
  icon: "🔬",
  color: "#55efc4",
  sector: "Research",
  demand: "Very High",
  openings: 12000,
  yoyGrowth: 28,
  avgSalary: 275000,         // 2025 average for senior roles
  entryLevel: 160000,        // postdoc / junior level
  midLevel: 230000,
  senior: 350000,
  topEarner: 893000,         // Google DeepMind senior, per FinalRoundAI
  remotePercent: 45,
  description: "Develop the foundational algorithms powering next-generation AI. OpenAI pays up to $440K base. Meta offers $489K packages. DeepMind has paid $893K for senior positions. The highest-ceiling role in tech.",
  outlook: "Big Tech is in open bidding wars. Microsoft recruited 24 AI research 'stars' from DeepMind in 2025. PhD from a top institution is the golden ticket — but impact (papers, open-source) now rivals credentials.",
  degrees: [
    { name: "Computer Science", preferred: true, jobPostingShare: 80 },
    { name: "Mathematics", preferred: true, jobPostingShare: 70 },
    { name: "Statistics / Probability", preferred: false, jobPostingShare: 50 },
    { name: "Physics", preferred: false, jobPostingShare: 35 },
    { name: "Neuroscience", preferred: false, jobPostingShare: 20 },
    { name: "Electrical Engineering", preferred: false, jobPostingShare: 30 }
  ],
  degreeLevel: { phd: 65, masters: 25, bachelors: 8, none: 2 },
  minDegree: "Master's (PhD strongly preferred — 65% of postings)",
  topDegree: "PhD from a top-10 CS/AI research institution",
  skills: [
    { name: "Deep Learning Theory", level: 98, postingShare: 92 },
    { name: "PyTorch / JAX", level: 95, postingShare: 85 },
    { name: "Mathematical Proof", level: 96, postingShare: 80 },
    { name: "Paper Writing / Publication", level: 92, postingShare: 75 },
    { name: "LLM Architecture", level: 88, postingShare: 70 },
    { name: "Distributed Training", level: 82, postingShare: 65 }
  ],
  radarAxes: [
    { axis: "Math / Theory", level: 98 },
    { axis: "Research Design", level: 96 },
    { axis: "Deep Learning", level: 95 },
    { axis: "Coding", level: 88 },
    { axis: "Communication", level: 70 },
    { axis: "Business Sense", level: 32 }
  ],
  salaryByExp: [
    { label: "Postdoc / Jr.", salary: 160 },
    { label: "Research Sci.", salary: 230 },
    { label: "Senior RS", salary: 350 },
    { label: "Principal RS", salary: 520 }
  ],
  salaryTrend: [
    { year: "2021", salary: 160 }, { year: "2022", salary: 185 },
    { year: "2023", salary: 210 }, { year: "2024", salary: 240 }, { year: "2025", salary: 275 }
  ],
  industries: [
    { name: "Big Tech (FAANG+)", share: 45 }, { name: "AI Labs (OpenAI/Anthropic)", share: 28 },
    { name: "Academia", share: 15 }, { name: "Defence / Gov", share: 8 }, { name: "Other", share: 4 }
  ],
  topIndustries: ["Big Tech", "AI Labs", "Academia", "Defence", "Pharma R&D"],
  certifications: [
    "NeurIPS / ICML / ICLR Publications (top signal)",
    "Google DeepMind Research Fellowship",
    "NVIDIA Deep Learning Institute",
    "NSF / DARPA Research Grant Recipient"
  ]
}
```

#### 6. MLOps / AI Platform Engineer
```js
{
  id: "mlops_engineer",
  title: "MLOps / Platform Engineer",
  icon: "🔧",
  color: "#fd79a8",
  sector: "Engineering",
  demand: "High",
  openings: 22000,
  yoyGrowth: 38,
  avgSalary: 178000,
  entryLevel: 125000,
  midLevel: 165000,
  senior: 240000,
  topEarner: 325000,
  remotePercent: 65,
  description: "The infrastructure backbone of AI in production — deploy, monitor, scale, and govern ML models at enterprise level. Critical for every company running AI at scale (which is now every company).",
  outlook: "Every AI deployment needs an MLOps engineer. As enterprise AI moves from experiment to production at scale, this role becomes the critical bottleneck. Demand growing in lockstep with GenAI adoption.",
  degrees: [
    { name: "Engineering", preferred: true, jobPostingShare: 77 },        // mirrors data engineer trends
    { name: "Computer Science", preferred: true, jobPostingShare: 61 },
    { name: "Software Engineering", preferred: false, jobPostingShare: 45 },
    { name: "Information Systems", preferred: false, jobPostingShare: 28 },
    { name: "Cloud Computing / DevOps", preferred: false, jobPostingShare: 22 }
  ],
  degreeLevel: { phd: 8, masters: 38, bachelors: 42, none: 12 },
  minDegree: "Bachelor's in CS or Engineering",
  topDegree: "Master's in CS, Cloud Architecture, or Software Engineering",
  skills: [
    { name: "Python", level: 92, postingShare: 70 },
    { name: "Kubernetes / Docker", level: 95, postingShare: 75 },
    { name: "AWS / GCP / Azure", level: 90, postingShare: 80 },
    { name: "MLflow / Kubeflow", level: 88, postingShare: 65 },
    { name: "CI/CD Pipelines", level: 90, postingShare: 70 },
    { name: "Monitoring / Observability", level: 85, postingShare: 60 }
  ],
  radarAxes: [
    { axis: "DevOps / Infra", level: 95 },
    { axis: "ML Knowledge", level: 75 },
    { axis: "Cloud Platforms", level: 92 },
    { axis: "Automation", level: 90 },
    { axis: "Security", level: 72 },
    { axis: "Communication", level: 60 }
  ],
  salaryByExp: [
    { label: "Junior (0–2y)", salary: 125 },
    { label: "Mid (2–5y)", salary: 162 },
    { label: "Senior (5–10y)", salary: 218 },
    { label: "Staff (10y+)", salary: 285 }
  ],
  salaryTrend: [
    { year: "2021", salary: 108 }, { year: "2022", salary: 128 },
    { year: "2023", salary: 148 }, { year: "2024", salary: 162 }, { year: "2025", salary: 178 }
  ],
  industries: [
    { name: "Tech / SaaS", share: 38 }, { name: "Finance / Fintech", share: 24 },
    { name: "Healthcare AI", share: 18 }, { name: "Manufacturing", share: 12 }, { name: "Other", share: 8 }
  ],
  topIndustries: ["Tech", "Finance", "Healthcare", "Manufacturing", "Retail"],
  certifications: [
    "AWS DevOps Professional",
    "Certified Kubernetes Administrator (CKA)",
    "Google Professional DevOps Engineer",
    "Databricks Certified Associate Developer"
  ]
}
```

#### 7. AI UX / Interaction Designer
```js
{
  id: "ai_ux_designer",
  title: "AI UX / Interaction Designer",
  icon: "🎨",
  color: "#e17055",
  sector: "Design",
  demand: "Growing",
  openings: 15000,
  yoyGrowth: 29,
  avgSalary: 135000,
  entryLevel: 90000,
  midLevel: 122000,
  senior: 185000,
  topEarner: 260000,
  remotePercent: 72,
  description: "Design AI-native interfaces users actually understand and trust — from explainable AI panels to conversational UX and probabilistic output displays. A specialized discipline at the intersection of HCI and AI.",
  outlook: "As AI products multiply, designing for probabilistic, non-deterministic outputs requires specialized expertise. Companies are realizing generic UX designers struggle with AI edge cases. Dedicated AI UX roles are emerging fast.",
  degrees: [
    { name: "UX / Interaction Design", preferred: true, jobPostingShare: 65 },
    { name: "Human-Computer Interaction (HCI)", preferred: true, jobPostingShare: 55 },
    { name: "Psychology / Cognitive Science", preferred: false, jobPostingShare: 40 },
    { name: "Graphic / Visual Design", preferred: false, jobPostingShare: 35 },
    { name: "Computer Science (minor/hybrid)", preferred: false, jobPostingShare: 25 }
  ],
  degreeLevel: { phd: 5, masters: 30, bachelors: 50, none: 15 },
  minDegree: "Bachelor's or strong portfolio (15% no req.)",
  topDegree: "Master's in HCI, Interaction Design, or Cognitive Science",
  skills: [
    { name: "Figma / Sketch", level: 95, postingShare: 88 },
    { name: "User Research Methods", level: 90, postingShare: 82 },
    { name: "Prototyping / Wireframing", level: 88, postingShare: 80 },
    { name: "AI / ML Literacy", level: 72, postingShare: 65 },
    { name: "Accessibility (WCAG)", level: 82, postingShare: 70 },
    { name: "Design Systems", level: 85, postingShare: 72 }
  ],
  radarAxes: [
    { axis: "Figma / Tools", level: 95 },
    { axis: "User Research", level: 90 },
    { axis: "Prototyping", level: 88 },
    { axis: "AI Literacy", level: 72 },
    { axis: "Accessibility", level: 82 },
    { axis: "Coding (HTML/CSS)", level: 50 }
  ],
  salaryByExp: [
    { label: "Junior (0–2y)", salary: 90 },
    { label: "Mid (2–5y)", salary: 122 },
    { label: "Senior (5–10y)", salary: 168 },
    { label: "Lead (10y+)", salary: 218 }
  ],
  salaryTrend: [
    { year: "2021", salary: 88 }, { year: "2022", salary: 100 },
    { year: "2023", salary: 112 }, { year: "2024", salary: 122 }, { year: "2025", salary: 135 }
  ],
  industries: [
    { name: "SaaS / Consumer AI", share: 42 }, { name: "HealthTech", share: 20 },
    { name: "Fintech", share: 16 }, { name: "EdTech", share: 14 }, { name: "Other", share: 8 }
  ],
  topIndustries: ["SaaS", "HealthTech", "Fintech", "EdTech", "Enterprise AI"],
  certifications: [
    "Google UX Design Professional Certificate (Coursera)",
    "Nielsen Norman Group UX Certification",
    "Interaction Design Foundation AI UX",
    "HCI Certificate — Georgia Tech / Carnegie Mellon"
  ]
}
```

#### 8. Chief AI Officer (CAIO)
```js
{
  id: "chief_ai_officer",
  title: "Chief AI Officer (CAIO)",
  icon: "👑",
  color: "#6c5ce7",
  sector: "Leadership",
  demand: "Very High",
  openings: 3500,
  yoyGrowth: 55,
  avgSalary: 352000,         // FinalRoundAI, industry average
  entryLevel: 250000,        // VP AI level entry
  midLevel: 400000,
  senior: 500000,
  topEarner: 643000,         // FinalRoundAI top earners
  remotePercent: 30,
  description: "Set AI strategy for entire organizations. This C-suite role barely existed 5 years ago — now it's one of the most coveted positions in corporate America. CAIOs align AI investments with revenue and risk.",
  outlook: "Fortune 500s are creating CAIO titles at record speed. Average CAIO earns $351,766; top earners at major firms reach $643,731. The path typically runs through SVP/VP of AI roles first.",
  degrees: [
    { name: "Computer Science + MBA", preferred: true, jobPostingShare: 55 },
    { name: "MBA (Top School)", preferred: true, jobPostingShare: 50 },
    { name: "Engineering + MBA", preferred: false, jobPostingShare: 38 },
    { name: "Data Science + Leadership", preferred: false, jobPostingShare: 30 },
    { name: "Business Administration", preferred: false, jobPostingShare: 28 }
  ],
  degreeLevel: { phd: 20, masters: 55, bachelors: 22, none: 3 },
  minDegree: "Master's / MBA (very competitive without it)",
  topDegree: "MBA from top school + 10–15 years technical leadership exp",
  skills: [
    { name: "AI / ML Strategy", level: 98, postingShare: 95 },
    { name: "Executive Leadership", level: 97, postingShare: 92 },
    { name: "Change Management", level: 90, postingShare: 85 },
    { name: "Risk & AI Ethics", level: 88, postingShare: 82 },
    { name: "P&L / Finance Literacy", level: 85, postingShare: 78 },
    { name: "Stakeholder Communication", level: 95, postingShare: 90 }
  ],
  radarAxes: [
    { axis: "Strategy", level: 98 },
    { axis: "Leadership", level: 97 },
    { axis: "AI/Tech Knowledge", level: 82 },
    { axis: "Change Management", level: 90 },
    { axis: "Communication", level: 95 },
    { axis: "Risk / Ethics", level: 88 }
  ],
  salaryByExp: [
    { label: "VP AI", salary: 250 },
    { label: "SVP AI", salary: 380 },
    { label: "CAIO (mid-market)", salary: 450 },
    { label: "CAIO (Fortune 500)", salary: 600 }
  ],
  salaryTrend: [
    { year: "2022", salary: 200 }, { year: "2023", salary: 260 },
    { year: "2024", salary: 310 }, { year: "2025", salary: 352 }
  ],
  industries: [
    { name: "Enterprise Tech", share: 35 }, { name: "Finance / Banking", share: 25 },
    { name: "Healthcare", share: 20 }, { name: "Government / Defence", share: 12 }, { name: "Retail", share: 8 }
  ],
  topIndustries: ["Enterprise Tech", "Finance", "Healthcare", "Government", "Retail"],
  certifications: [
    "MIT Executive Program in AI Strategy",
    "Stanford HAI AI Leadership Program",
    "Harvard Business School Digital Transformation",
    "Wharton AI for Business (online)"
  ]
}
```

---

## 📐 Degree → Career Mapping Table

Use this to power a **"Degree Explorer" secondary view** (optional bonus feature or expandable section):

```js
const DEGREE_TO_CAREERS = {
  "Computer Science":           ["AI/ML Engineer", "AI Research Scientist", "Data Scientist", "Prompt Engineer", "MLOps Engineer", "AI Product Manager"],
  "Engineering (General)":     ["AI/ML Engineer", "MLOps Engineer", "Data Engineer", "CAIO (path)"],
  "Mathematics / Statistics":  ["AI Research Scientist", "Data Scientist", "AI/ML Engineer"],
  "Data Science":               ["Data Scientist", "AI/ML Engineer", "AI Product Manager"],
  "MBA":                        ["AI Product Manager", "Chief AI Officer", "AI Strategy roles"],
  "Business Administration":   ["AI Product Manager", "Chief AI Officer", "Product Strategy"],
  "Linguistics / NLP":          ["Prompt Engineer", "NLP Engineer", "Conversational AI Designer"],
  "UX / HCI":                   ["AI UX Designer", "Conversational UX Designer", "AI Product Manager"],
  "Cognitive Science":          ["AI UX Designer", "Prompt Engineer", "AI Product Manager"],
  "Physics":                    ["AI Research Scientist", "Data Scientist", "Computational Scientist"],
  "Neuroscience":               ["AI Research Scientist", "Cognitive Computing Researcher"],
  "Economics":                  ["Data Scientist", "AI Product Manager", "Policy / AI Ethics roles"],
  "Law / Ethics":               ["AI Ethics Officer", "AI Policy Researcher", "Compliance AI roles"]
}
```

---

## 🖥 Component Architecture

```
App
├── Header
│   ├── BrandLogo
│   ├── LiveStatsTicker          ← scrolling marquee of live market stats
│   └── GlobalSearchBar
├── HomeView
│   ├── HeroKPIRow               ← 4 × StatCard
│   ├── MarketOverviewRow
│   │   ├── GlobalSalaryBarChart
│   │   └── DemandGrowthBarChart
│   ├── FilterBar
│   │   ├── SectorPills
│   │   └── SearchInput
│   └── CareerCardGrid
│       └── CareerCard[]
└── DetailView
    ├── HeroBanner
    │   ├── CareerMeta
    │   └── StatCardGrid (4 cards)
    ├── OutlookBanner
    ├── TabNav
    └── TabContent
        ├── OverviewTab
        │   ├── SkillRadarChart
        │   └── IndustryPieChart
        ├── SalaryTab
        │   ├── SalaryByExpBarChart
        │   ├── SalaryTrendAreaChart
        │   └── SalaryKPIGrid
        ├── DegreesTab
        │   ├── DegreeList
        │   ├── DegreeLevelBarChart
        │   ├── SalaryByDegreeChart
        │   └── CertificationList
        ├── SkillsTab
        │   ├── SkillBars
        │   ├── SkillRadarChart
        │   └── SkillPremiumCallout
        └── MarketTab
            ├── IndustryPieChart
            ├── MarketKPIGrid
            └── InsightCards
```

---

## ⚙️ Implementation Details

### Responsive Grid
```jsx
// Career card grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
```

### Recharts Config Pattern
```jsx
// Always use ResponsiveContainer. Dark-themed axes.
<ResponsiveContainer width="100%" height={280}>
  <BarChart data={data}>
    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
    <XAxis dataKey="label" tick={{ fill: "#888", fontSize: 11 }} />
    <YAxis tick={{ fill: "#666", fontSize: 11 }} tickFormatter={v => `$${v}K`} />
    <Tooltip content={<CustomTooltip />} />
    <Bar dataKey="salary" fill={career.color} radius={[6, 6, 0, 0]} />
  </BarChart>
</ResponsiveContainer>
```

### Custom Tooltip (reusable)
```jsx
const CustomTooltip = ({ active, payload, label, prefix = "$", suffix = "K" }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#1a1a2e", border: "1px solid #333", borderRadius: 8, padding: "10px 14px" }}>
      <p style={{ color: "#aaa", fontSize: 12, marginBottom: 4 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || "#00e5ff", fontWeight: 700 }}>
          {prefix}{p.value}{suffix}
        </p>
      ))}
    </div>
  );
};
```

### Animated Background
```jsx
// In a <style> tag at the top of the component:
`@keyframes drift {
  0% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.05); }
  66% { transform: translate(-20px, 20px) scale(0.95); }
  100% { transform: translate(0, 0) scale(1); }
}
.blob {
  position: fixed; border-radius: 50%; filter: blur(80px); opacity: 0.07;
  animation: drift 20s ease-in-out infinite;
  pointer-events: none; z-index: 0;
}`
// Render 3 blobs: one cyan, one purple, one pink
```

### Live Stats Ticker
```jsx
// Scrolling marquee in header with CSS animation
`@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }`
// Repeat the stats array twice for seamless loop
```

---

## 🔒 Constraints & Rules

1. **Zero authentication** — no login screen, no user accounts
2. **No external API calls** — all data is seeded inline in the component
3. **No localStorage / sessionStorage** — state lives in React only
4. **Single file** — entire application in one `.jsx` file
5. **No separate CSS files** — styles via Tailwind classes or inline `style` objects
6. **Google Fonts loaded via `@import` inside a `<style>` tag** in the component
7. **All charts use real 2025 data** from the seed dataset above
8. **Charts must be interactive** — Recharts tooltips enabled on all charts
9. **Mobile-responsive** — must work on screens ≥ 375px
10. **Accessible** — color is never the only way to communicate state (include text labels)

---

## 📦 Output Requirements

- File: `ai-career-dashboard.jsx`
- Default export: `<App />` component
- All data seeded inline, no imports beyond React + Recharts + Lucide
- Must run in claude.ai artifact viewer without errors
- Target: first meaningful paint < 1 second (no heavy computations on render)

---

## 🧪 Quality Checklist

Before submitting the component, verify:

- [ ] Search filters career cards in real-time
- [ ] Clicking a career card opens the detail view with correct data
- [ ] All 5 tabs render their respective charts
- [ ] Charts all use the selected career's accent color
- [ ] Salary figures match the seed data above
- [ ] Degree list shows star icon on preferred degrees
- [ ] Mobile layout: cards stack to 1 column
- [ ] No console errors
- [ ] Empty state shown when search yields zero results
- [ ] Back button in header returns to home view
- [ ] All Recharts components wrapped in `ResponsiveContainer`
- [ ] Custom tooltip appears on chart hover

---

## 📎 Data Sources Referenced

- Veritone Q1 2025 AI Labor Market Analysis
- 365 Data Science AI/ML/Data Engineer Job Outlook 2025 (1,000 job postings analyzed)
- PwC 2025 Global AI Jobs Barometer (1 billion job ads analyzed)
- FinalRoundAI: 15 Highest Paying AI Jobs 2025
- Second Talent: Top 10 AI Engineering Skills & Salary Ranges 2026
- aakashg.com: AI PM Hiring Report 2025 (18,145 professionals analyzed)
- LaunchNotes: AI Product Manager Salary Guide 2025
- US Bureau of Labor Statistics (BLS) projections
- World Economic Forum Future of Jobs 2025
- Glassdoor AI Role Salary Data 2025
- Levels.fyi compensation benchmarks
