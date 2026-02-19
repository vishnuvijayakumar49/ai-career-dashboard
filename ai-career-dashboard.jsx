import React, { useState, useEffect, useRef } from "react";
import {
  BarChart, Bar, AreaChart, Area, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend
} from "recharts";
import { Search, ArrowLeft, Star, TrendingUp, Users, DollarSign, Zap, Globe, Award, ChevronRight } from "lucide-react";

// ─── GLOBAL MARKET STATS ───────────────────────────────────────────────────
const GLOBAL_STATS = {
  medianAISalary: "$156,998",
  avgAIEngineerSalary: "$206,000",
  totalUSOpenings: "35,445",
  yoyGrowth: "+25.2%",
  salaryPremiumVsTech: "+28%",
  fastestGrowingRole: "Prompt Eng.",
  newJobsBy2030: "97M",
  globalOpenings: "500,000+"
};

// ─── SEED DATA — ALL 8 CAREER ROLES ──────────────────────────────────────
const CAREERS = [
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
    topEarner: 440000,
    remotePercent: 61,
    californiaShare: 33,
    description: "Build and deploy ML models powering recommendation engines, fraud detection, and autonomous systems. The #1 most posted AI job title in Q1 2025.",
    outlook: "BLS projects 23% growth through 2033. 500,000+ open globally. Salaries jumped $50K YoY — the single largest annual increase in tech history.",
    degrees: [
      { name: "Engineering", preferred: true, jobPostingShare: 70 },
      { name: "Computer Science", preferred: true, jobPostingShare: 61 },
      { name: "Machine Learning", preferred: false, jobPostingShare: 42 },
      { name: "Data Science", preferred: false, jobPostingShare: 22 },
      { name: "Mathematics", preferred: false, jobPostingShare: 15 }
    ],
    degreeLevel: { phd: 28, masters: 24, bachelors: 24, none: 24 },
    minDegree: "Bachelor's (24% no req.)",
    topDegree: "Master's or PhD in CS/Engineering",
    skills: [
      { name: "Python", level: 95, postingShare: 71 },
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
  },
  {
    id: "ai_product_manager",
    title: "AI Product Manager",
    icon: "🎯",
    color: "#ff6b6b",
    sector: "Product",
    demand: "Very High",
    openings: 12339,
    yoyGrowth: 41,
    avgSalary: 185000,
    entryLevel: 110000,
    midLevel: 160000,
    senior: 286000,
    topEarner: 569000,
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
  },
  {
    id: "data_scientist",
    title: "Data Scientist",
    icon: "📊",
    color: "#a29bfe",
    sector: "Analytics",
    demand: "High",
    openings: 35000,
    yoyGrowth: 36,
    avgSalary: 160000,
    entryLevel: 100000,
    midLevel: 140000,
    senior: 210000,
    topEarner: 350000,
    remotePercent: 68,
    description: "Extract actionable insights from complex datasets using statistics, ML, and storytelling. The most versatile AI role — 57% of postings seek 'versatile professionals' across the full data pipeline.",
    outlook: "BLS projects 32% growth through 2032 — one of the fastest of any US occupation. Salary range $160K–$200K for 32% of all 2025 postings. Data science degrees now appear in 70% of job listings, up from 47% in 2024.",
    degrees: [
      { name: "Data Science", preferred: true, jobPostingShare: 70 },
      { name: "Statistics", preferred: true, jobPostingShare: 55 },
      { name: "Computer Science", preferred: true, jobPostingShare: 52 },
      { name: "Engineering", preferred: false, jobPostingShare: 35 },
      { name: "Mathematics", preferred: false, jobPostingShare: 30 },
      { name: "Physics / Economics", preferred: false, jobPostingShare: 15 }
    ],
    degreeLevel: { phd: 20, masters: 54, bachelors: 20, none: 26 },
    minDegree: "Bachelor's (26% no specific req.)",
    topDegree: "Master's or PhD in Statistics, Data Science, or CS",
    skills: [
      { name: "Python", level: 95, postingShare: 80 },
      { name: "SQL", level: 90, postingShare: 70 },
      { name: "Machine Learning", level: 88, postingShare: 77 },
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
  },
  {
    id: "prompt_engineer",
    title: "Prompt Engineer",
    icon: "✍️",
    color: "#ffd93d",
    sector: "AI Specialist",
    demand: "Explosive",
    openings: 8500,
    yoyGrowth: 135,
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
  },
  {
    id: "ai_research_scientist",
    title: "AI Research Scientist",
    icon: "🔬",
    color: "#55efc4",
    sector: "Research",
    demand: "Very High",
    openings: 12000,
    yoyGrowth: 28,
    avgSalary: 275000,
    entryLevel: 160000,
    midLevel: 230000,
    senior: 350000,
    topEarner: 893000,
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
  },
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
      { name: "Engineering", preferred: true, jobPostingShare: 77 },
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
  },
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
  },
  {
    id: "chief_ai_officer",
    title: "Chief AI Officer (CAIO)",
    icon: "👑",
    color: "#6c5ce7",
    sector: "Leadership",
    demand: "Very High",
    openings: 3500,
    yoyGrowth: 55,
    avgSalary: 352000,
    entryLevel: 250000,
    midLevel: 400000,
    senior: 500000,
    topEarner: 643000,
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
];

// ─── DEGREE → CAREER MAPPING ───────────────────────────────────────────────
const DEGREE_TO_CAREERS = {
  "Computer Science": ["AI/ML Engineer", "AI Research Scientist", "Data Scientist", "Prompt Engineer", "MLOps Engineer", "AI Product Manager"],
  "Engineering (General)": ["AI/ML Engineer", "MLOps Engineer", "Data Engineer", "CAIO (path)"],
  "Mathematics / Statistics": ["AI Research Scientist", "Data Scientist", "AI/ML Engineer"],
  "Data Science": ["Data Scientist", "AI/ML Engineer", "AI Product Manager"],
  "MBA": ["AI Product Manager", "Chief AI Officer", "AI Strategy roles"],
  "Business Administration": ["AI Product Manager", "Chief AI Officer", "Product Strategy"],
  "Linguistics / NLP": ["Prompt Engineer", "NLP Engineer", "Conversational AI Designer"],
  "UX / HCI": ["AI UX Designer", "Conversational UX Designer", "AI Product Manager"],
  "Cognitive Science": ["AI UX Designer", "Prompt Engineer", "AI Product Manager"],
  "Physics": ["AI Research Scientist", "Data Scientist", "Computational Scientist"],
  "Neuroscience": ["AI Research Scientist", "Cognitive Computing Researcher"],
  "Economics": ["Data Scientist", "AI Product Manager", "Policy / AI Ethics roles"],
  "Law / Ethics": ["AI Ethics Officer", "AI Policy Researcher", "Compliance AI roles"]
};

// ─── CONSTANTS ─────────────────────────────────────────────────────────────
const SECTORS = ["All", "Engineering", "Product", "Analytics", "Research", "Design", "Leadership", "AI Specialist"];

const DEMAND_COLORS = {
  "Explosive": { bg: "rgba(239,68,68,0.15)", text: "#ef4444", border: "rgba(239,68,68,0.4)" },
  "Very High": { bg: "rgba(249,115,22,0.15)", text: "#f97316", border: "rgba(249,115,22,0.4)" },
  "High": { bg: "rgba(245,158,11,0.15)", text: "#f59e0b", border: "rgba(245,158,11,0.4)" },
  "Growing": { bg: "rgba(34,197,94,0.15)", text: "#22c55e", border: "rgba(34,197,94,0.4)" }
};

const PIE_COLORS = ["#00e5ff", "#a29bfe", "#ffd93d", "#55efc4", "#fd79a8"];

const TICKER_ITEMS = [
  { label: "Median AI Salary", value: "$156,998" },
  { label: "Total US AI Openings", value: "35,445" },
  { label: "YoY Demand Growth", value: "+25.2%" },
  { label: "AI Salary Premium vs Tech", value: "+28%" },
  { label: "Fastest Growing Role", value: "Prompt Eng. +135.8%" },
  { label: "New AI Jobs by 2030", value: "97M" },
  { label: "Global AI Openings", value: "500,000+" },
  { label: "Avg AI Engineer Salary", value: "$206,000" },
  { label: "Top Earner (Research)", value: "$893K" },
  { label: "CAIO Avg Salary", value: "$352,000" },
];

// ─── UTILITY FUNCTIONS ─────────────────────────────────────────────────────
const formatSalary = (val) => {
  if (val >= 1000) return `$${(val / 1000).toFixed(0)}M`;
  return `$${val.toLocaleString()}K`;
};

const formatNumber = (val) => {
  if (val >= 1000) return `${(val / 1000).toFixed(0)}K`;
  return val.toLocaleString();
};

// ─── CUSTOM TOOLTIP ────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label, prefix = "$", suffix = "K" }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{
      background: "#0d0d1a",
      border: "1px solid rgba(255,255,255,0.12)",
      borderRadius: 8,
      padding: "10px 14px",
      boxShadow: "0 8px 32px rgba(0,0,0,0.6)"
    }}>
      <p style={{ color: "#888", fontSize: 11, marginBottom: 4 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || "#00e5ff", fontWeight: 700, fontSize: 14 }}>
          {prefix}{typeof p.value === "number" ? p.value.toLocaleString() : p.value}{suffix}
        </p>
      ))}
    </div>
  );
};

const CustomPieTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{
      background: "#0d0d1a",
      border: "1px solid rgba(255,255,255,0.12)",
      borderRadius: 8,
      padding: "10px 14px"
    }}>
      <p style={{ color: "#888", fontSize: 11 }}>{payload[0].name}</p>
      <p style={{ color: payload[0].payload.fill || "#00e5ff", fontWeight: 700 }}>{payload[0].value}%</p>
    </div>
  );
};

const CustomGrowthTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div style={{
      background: "#0d0d1a",
      border: "1px solid rgba(255,255,255,0.12)",
      borderRadius: 8,
      padding: "10px 14px"
    }}>
      <p style={{ color: "#888", fontSize: 11, marginBottom: 4 }}>{label}</p>
      <p style={{ color: payload[0].fill || "#00e5ff", fontWeight: 700 }}>{payload[0].value}% YoY</p>
    </div>
  );
};

// ─── DEMAND BADGE ──────────────────────────────────────────────────────────
const DemandBadge = ({ demand, size = "sm" }) => {
  const colors = DEMAND_COLORS[demand] || DEMAND_COLORS["High"];
  return (
    <span style={{
      background: colors.bg,
      color: colors.text,
      border: `1px solid ${colors.border}`,
      borderRadius: 20,
      padding: size === "lg" ? "5px 14px" : "3px 10px",
      fontSize: size === "lg" ? 13 : 11,
      fontWeight: 700,
      letterSpacing: "0.02em",
      display: "inline-flex",
      alignItems: "center",
      gap: 4
    }}>
      {demand === "Explosive" && "🔥 "}
      {demand}
    </span>
  );
};

// ─── STAT CARD ─────────────────────────────────────────────────────────────
const StatCard = ({ label, value, sub, color, icon: Icon }) => (
  <div style={{
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 12,
    padding: "18px 20px",
    flex: 1,
    minWidth: 0
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
      {Icon && <Icon size={14} color={color || "#888"} />}
      <p style={{ color: "#666", fontSize: 11, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</p>
    </div>
    <p style={{ color: color || "#fff", fontSize: 28, fontWeight: 900, lineHeight: 1, fontFamily: "'Space Grotesk', sans-serif" }}>{value}</p>
    {sub && <p style={{ color: "#555", fontSize: 11, marginTop: 6 }}>{sub}</p>}
  </div>
);

// ─── ANIMATED SKILL BAR ────────────────────────────────────────────────────
const SkillBar = ({ name, level, postingShare, color, index }) => {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setWidth(level), 100 + index * 80);
    return () => clearTimeout(timer);
  }, [level, index]);

  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <span style={{ color: "#ccc", fontSize: 13, fontWeight: 500 }}>{name}</span>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ color: "#666", fontSize: 11 }}>{postingShare}% of listings</span>
          <span style={{ color: color, fontWeight: 700, fontSize: 13 }}>{level}%</span>
        </div>
      </div>
      <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
        <div style={{
          height: "100%",
          width: `${width}%`,
          background: `linear-gradient(90deg, ${color}88, ${color})`,
          borderRadius: 3,
          transition: "width 0.8s cubic-bezier(0.4, 0, 0.2, 1)"
        }} />
      </div>
    </div>
  );
};

// ─── CHART CARD WRAPPER ────────────────────────────────────────────────────
const ChartCard = ({ title, subtitle, children, style }) => (
  <div style={{
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 14,
    padding: "20px 20px 16px",
    ...style
  }}>
    {title && (
      <div style={{ marginBottom: 16 }}>
        <p style={{ color: "#e0e0e0", fontSize: 14, fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif" }}>{title}</p>
        {subtitle && <p style={{ color: "#555", fontSize: 11, marginTop: 3 }}>{subtitle}</p>}
      </div>
    )}
    {children}
  </div>
);

// ─── OVERVIEW TAB ──────────────────────────────────────────────────────────
const OverviewTab = ({ career }) => {
  const radarData = career.radarAxes.map(a => ({ subject: a.axis, value: a.level, fullMark: 100 }));
  const pieData = career.industries.map((ind, i) => ({ name: ind.name, value: ind.share, fill: PIE_COLORS[i % PIE_COLORS.length] }));

  return (
    <div className="grid-2-col">
      <ChartCard title="Skill Profile Radar" subtitle="Weighted competency across 6 dimensions (0–100)">
        <ResponsiveContainer width="100%" height={280}>
          <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
            <PolarGrid stroke="rgba(255,255,255,0.08)" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: "#888", fontSize: 11 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "#555", fontSize: 9 }} tickCount={4} />
            <Radar name="Level" dataKey="value" stroke={career.color} fill={career.color} fillOpacity={0.2} strokeWidth={2} />
            <Tooltip content={<CustomTooltip prefix="" suffix="%" />} />
          </RadarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Industry Distribution" subtitle="Share of job openings by sector">
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={pieData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, value }) => `${value}%`} labelLine={{ stroke: "rgba(255,255,255,0.2)" }}>
              {pieData.map((entry, i) => (
                <Cell key={i} fill={entry.fill} opacity={0.85} />
              ))}
            </Pie>
            <Tooltip content={<CustomPieTooltip />} />
            <Legend formatter={(val) => <span style={{ color: "#aaa", fontSize: 11 }}>{val}</span>} />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Top Hiring Industries" style={{ gridColumn: "1 / -1" }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {career.topIndustries.map((ind, i) => (
            <span key={i} style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: career.color,
              padding: "6px 14px",
              borderRadius: 20,
              fontSize: 13,
              fontWeight: 500
            }}>
              {ind}
            </span>
          ))}
        </div>
      </ChartCard>
    </div>
  );
};

// ─── SALARY TAB ────────────────────────────────────────────────────────────
const SalaryTab = ({ career }) => {
  const gradId = `grad-${career.id}`;

  return (
    <div className="grid-2-col">
      <ChartCard title="Salary by Experience Level" subtitle="USD thousands">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={career.salaryByExp} margin={{ top: 5, right: 10, bottom: 20, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="label" tick={{ fill: "#666", fontSize: 10 }} angle={-20} textAnchor="end" />
            <YAxis tick={{ fill: "#666", fontSize: 11 }} tickFormatter={v => `$${v}K`} />
            <Tooltip content={<CustomTooltip prefix="$" suffix="K" />} />
            <Bar dataKey="salary" fill={career.color} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Salary Trend 2021–2025" subtitle="Historical average compensation (USD thousands)">
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={career.salaryTrend} margin={{ top: 5, right: 10, bottom: 5, left: 10 }}>
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={career.color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={career.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="year" tick={{ fill: "#666", fontSize: 11 }} />
            <YAxis tick={{ fill: "#666", fontSize: 11 }} tickFormatter={v => `$${v}K`} />
            <Tooltip content={<CustomTooltip prefix="$" suffix="K" />} />
            <Area type="monotone" dataKey="salary" stroke={career.color} strokeWidth={2.5} fill={`url(#${gradId})`} dot={{ fill: career.color, strokeWidth: 0, r: 4 }} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Compensation Benchmarks" style={{ gridColumn: "1 / -1" }}>
        <div className="grid-4-col">
          {[
            { label: "Entry Level", value: `$${(career.entryLevel / 1000).toFixed(0)}K`, sub: "0–2 years exp" },
            { label: "Mid Level", value: `$${(career.midLevel / 1000).toFixed(0)}K`, sub: "2–5 years exp" },
            { label: "Senior Level", value: `$${(career.senior / 1000).toFixed(0)}K`, sub: "5–10 years exp" },
            { label: "Top Earner", value: `$${(career.topEarner / 1000).toFixed(0)}K`, sub: "Elite / exec comp" }
          ].map((kpi, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.04)",
              border: `1px solid ${i === 3 ? career.color + "50" : "rgba(255,255,255,0.07)"}`,
              borderRadius: 10,
              padding: "16px 18px"
            }}>
              <p style={{ color: "#666", fontSize: 11, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>{kpi.label}</p>
              <p style={{ color: i === 3 ? career.color : "#e0e0e0", fontSize: 22, fontWeight: 900, fontFamily: "'Space Grotesk', sans-serif" }}>{kpi.value}</p>
              <p style={{ color: "#555", fontSize: 11, marginTop: 4 }}>{kpi.sub}</p>
            </div>
          ))}
        </div>
      </ChartCard>
    </div>
  );
};

// ─── DEGREES TAB ───────────────────────────────────────────────────────────
const DegreesTab = ({ career }) => {
  const degreeLevelData = [
    { label: "PhD", value: career.degreeLevel.phd },
    { label: "Master's", value: career.degreeLevel.masters },
    { label: "Bachelor's", value: career.degreeLevel.bachelors },
    { label: "None / Other", value: career.degreeLevel.none }
  ];

  const salaryByDegree = [
    { label: "No Degree", salary: Math.round(career.entryLevel * 0.75 / 1000) },
    { label: "Bachelor's", salary: Math.round(career.entryLevel / 1000) },
    { label: "Master's", salary: Math.round(career.midLevel / 1000) },
    { label: "PhD", salary: Math.round(career.senior / 1000) }
  ];

  return (
    <div className="grid-2-col">
      <ChartCard title="Preferred Degrees" subtitle="Star = explicitly preferred in job postings">
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {career.degrees.map((deg, i) => (
            <div key={i} style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 14px",
              background: deg.preferred ? `${career.color}10` : "rgba(255,255,255,0.02)",
              border: `1px solid ${deg.preferred ? career.color + "40" : "rgba(255,255,255,0.06)"}`,
              borderRadius: 8
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {deg.preferred
                  ? <Star size={13} color={career.color} fill={career.color} />
                  : <div style={{ width: 13 }} />
                }
                <span style={{ color: deg.preferred ? "#e0e0e0" : "#888", fontSize: 13, fontWeight: deg.preferred ? 600 : 400 }}>{deg.name}</span>
              </div>
              <span style={{ color: career.color, fontSize: 12, fontWeight: 700 }}>{deg.jobPostingShare}%</span>
            </div>
          ))}
        </div>
      </ChartCard>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <ChartCard title="Degree Level Required" subtitle="% of job postings">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={degreeLevelData} layout="vertical" margin={{ top: 0, right: 30, bottom: 0, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
              <XAxis type="number" tick={{ fill: "#666", fontSize: 11 }} tickFormatter={v => `${v}%`} />
              <YAxis type="category" dataKey="label" tick={{ fill: "#888", fontSize: 11 }} width={65} />
              <Tooltip content={<CustomTooltip prefix="" suffix="%" />} />
              <Bar dataKey="value" fill={career.color} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Salary by Degree Level" subtitle="Estimated avg comp (USD thousands)">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={salaryByDegree} margin={{ top: 0, right: 10, bottom: 0, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="label" tick={{ fill: "#666", fontSize: 10 }} />
              <YAxis tick={{ fill: "#666", fontSize: 11 }} tickFormatter={v => `$${v}K`} />
              <Tooltip content={<CustomTooltip prefix="$" suffix="K" />} />
              <Bar dataKey="salary" fill={career.color} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Top Certifications" subtitle="Industry-recognized credentials that boost hiring chances">
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {career.certifications.map((cert, i) => (
            <div key={i} style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 14px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8
            }}>
              <span style={{
                minWidth: 24, height: 24,
                background: `${career.color}20`,
                color: career.color,
                borderRadius: 6,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 700
              }}>{i + 1}</span>
              <span style={{ color: "#ccc", fontSize: 13 }}>{cert}</span>
            </div>
          ))}
        </div>
      </ChartCard>

      <ChartCard title="Degree Pathway Notes">
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{
            padding: "12px 16px",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 8
          }}>
            <p style={{ color: "#888", fontSize: 11, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>Minimum</p>
            <p style={{ color: "#e0e0e0", fontSize: 14, fontWeight: 500 }}>{career.minDegree}</p>
          </div>
          <div style={{
            padding: "12px 16px",
            background: `${career.color}10`,
            border: `1px solid ${career.color}40`,
            borderRadius: 8
          }}>
            <p style={{ color: career.color, fontSize: 11, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>Optimal</p>
            <p style={{ color: "#e0e0e0", fontSize: 14, fontWeight: 500 }}>{career.topDegree}</p>
          </div>
        </div>
      </ChartCard>
    </div>
  );
};

// ─── SKILLS TAB ────────────────────────────────────────────────────────────
const SkillsTab = ({ career }) => {
  const radarData = career.radarAxes.map(a => ({ subject: a.axis, value: a.level, fullMark: 100 }));
  const topSkill = [...career.skills].sort((a, b) => b.level - a.level)[0];

  return (
    <div className="grid-2-col">
      <ChartCard title="Skill Proficiency Bars" subtitle="Required competency level + % of postings mentioning skill">
        <div style={{ marginTop: 4 }}>
          {career.skills.map((skill, i) => (
            <SkillBar key={i} {...skill} color={career.color} index={i} />
          ))}
        </div>
      </ChartCard>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <ChartCard title="Competency Radar" subtitle="6-axis skill profile">
          <ResponsiveContainer width="100%" height={230}>
            <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#888", fontSize: 11 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} tickCount={4} />
              <Radar name="Level" dataKey="value" stroke={career.color} fill={career.color} fillOpacity={0.2} strokeWidth={2} />
              <Tooltip content={<CustomTooltip prefix="" suffix="%" />} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>

        <div style={{
          background: `${career.color}12`,
          border: `1px solid ${career.color}50`,
          borderRadius: 12,
          padding: "18px 20px"
        }}>
          <p style={{ color: career.color, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
            Highest Salary Premium Skill
          </p>
          <p style={{ color: "#e0e0e0", fontSize: 20, fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif", marginBottom: 6 }}>
            {topSkill.name}
          </p>
          <p style={{ color: "#888", fontSize: 12 }}>
            Required in <span style={{ color: career.color, fontWeight: 700 }}>{topSkill.postingShare}%</span> of listings. Mastery of this skill commands a meaningful salary premium over the role average.
          </p>
        </div>
      </div>
    </div>
  );
};

// ─── MARKET TAB ────────────────────────────────────────────────────────────
const MarketTab = ({ career }) => {
  const pieData = career.industries.map((ind, i) => ({
    name: ind.name,
    value: ind.share,
    fill: PIE_COLORS[i % PIE_COLORS.length]
  }));

  return (
    <div className="grid-2-col">
      <ChartCard title="Industry Distribution" subtitle="Share of open roles by sector">
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={pieData} cx="50%" cy="50%" outerRadius={100} dataKey="value"
              label={({ name, value }) => `${value}%`}
              labelLine={{ stroke: "rgba(255,255,255,0.2)" }}>
              {pieData.map((entry, i) => (
                <Cell key={i} fill={entry.fill} opacity={0.85} />
              ))}
            </Pie>
            <Tooltip content={<CustomPieTooltip />} />
            <Legend formatter={(val) => <span style={{ color: "#aaa", fontSize: 11 }}>{val}</span>} />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <ChartCard title="Market Snapshot">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "US Openings", value: formatNumber(career.openings), icon: Users },
              { label: "Remote Jobs", value: `${career.remotePercent}%`, icon: Globe },
              { label: "YoY Growth", value: `+${career.yoyGrowth}%`, icon: TrendingUp },
              { label: "Demand Level", value: career.demand, icon: Zap }
            ].map((kpi, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 10,
                padding: "12px 14px"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                  <kpi.icon size={12} color={career.color} />
                  <p style={{ color: "#666", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>{kpi.label}</p>
                </div>
                <p style={{ color: career.color, fontSize: 20, fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif" }}>{kpi.value}</p>
              </div>
            ))}
          </div>
        </ChartCard>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
          <div style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 12,
            padding: "16px 18px"
          }}>
            <p style={{ color: "#888", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>Top Hiring Region</p>
            <p style={{ color: "#e0e0e0", fontSize: 15, fontWeight: 600 }}>San Francisco / Bay Area</p>
            <p style={{ color: "#555", fontSize: 12, marginTop: 4 }}>33% of US postings concentrated in California — but remote roles are expanding talent access nationwide.</p>
          </div>

          <div style={{
            background: `${career.color}0d`,
            border: `1px solid ${career.color}40`,
            borderRadius: 12,
            padding: "16px 18px"
          }}>
            <p style={{ color: career.color, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>Salary Premium vs Non-AI</p>
            <p style={{ color: "#e0e0e0", fontSize: 15, fontWeight: 600 }}>+28% vs comparable non-AI roles</p>
            <p style={{ color: "#555", fontSize: 12, marginTop: 4 }}>Source: PwC 2025 AI Jobs Barometer (1 billion job ads analyzed)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── DETAIL VIEW ───────────────────────────────────────────────────────────
const DetailView = ({ career, onBack }) => {
  const [activeTab, setActiveTab] = useState("Overview");
  const tabs = ["Overview", "Salary", "Degrees", "Skills", "Market"];

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px 60px" }}>
      {/* Back button */}
      <button
        onClick={onBack}
        style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          color: "#aaa",
          padding: "8px 16px",
          borderRadius: 8,
          cursor: "pointer",
          fontSize: 13,
          marginBottom: 24,
          transition: "all 0.2s ease"
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#fff"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#aaa"; }}
      >
        <ArrowLeft size={14} />
        Back to Dashboard
      </button>

      {/* Hero Banner */}
      <div className="hero-banner" style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderTop: `3px solid ${career.color}`,
        borderRadius: 16,
        marginBottom: 16
      }}>
        <div className="detail-hero-meta">
          <div className="detail-hero-title-row">
            <div style={{
              width: 56, height: 56,
              flexShrink: 0,
              background: `${career.color}15`,
              border: `1px solid ${career.color}40`,
              borderRadius: 14,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 26
            }}>{career.icon}</div>
            <div style={{ minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                <h1 style={{ color: "#fff", fontSize: 22, fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif", margin: 0 }}>
                  {career.title}
                </h1>
                <DemandBadge demand={career.demand} size="lg" />
              </div>
              <p style={{ color: "#888", fontSize: 13, margin: 0, lineHeight: 1.6 }}>
                <span style={{ color: career.color, fontWeight: 600 }}>{career.sector}</span> &nbsp;·&nbsp; {career.description}
              </p>
            </div>
          </div>
        </div>

        <div className="grid-4-col">
          <StatCard label="Avg Salary" value={`$${(career.avgSalary / 1000).toFixed(0)}K`} sub="2025 market rate" color={career.color} icon={DollarSign} />
          <StatCard label="US Openings" value={formatNumber(career.openings)} sub="Active Q1 2025" color={career.color} icon={Users} />
          <StatCard label="YoY Growth" value={`+${career.yoyGrowth}%`} sub="Demand increase" color={career.color} icon={TrendingUp} />
          <StatCard label="Remote %" value={`${career.remotePercent}%`} sub="Of listed roles" color={career.color} icon={Globe} />
        </div>
      </div>

      {/* Outlook Banner */}
      <div style={{
        background: `linear-gradient(135deg, ${career.color}12, ${career.color}06)`,
        border: `1px solid ${career.color}35`,
        borderRadius: 12,
        padding: "14px 20px",
        marginBottom: 24,
        display: "flex",
        alignItems: "center",
        gap: 12
      }}>
        <Zap size={16} color={career.color} style={{ flexShrink: 0 }} />
        <p className="outlook-text" style={{ color: "#ccc", margin: 0, lineHeight: 1.6 }}>
          <span style={{ color: career.color, fontWeight: 700 }}>2025 Outlook: </span>
          {career.outlook}
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="tab-nav">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1,
              padding: "9px 16px",
              borderRadius: 9,
              border: "none",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: activeTab === tab ? 700 : 500,
              background: activeTab === tab ? career.color : "transparent",
              color: activeTab === tab ? "#000" : "#777",
              transition: "all 0.2s ease"
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "Overview" && <OverviewTab career={career} />}
      {activeTab === "Salary" && <SalaryTab career={career} />}
      {activeTab === "Degrees" && <DegreesTab career={career} />}
      {activeTab === "Skills" && <SkillsTab career={career} />}
      {activeTab === "Market" && <MarketTab career={career} />}
    </div>
  );
};

// ─── CAREER CARD ───────────────────────────────────────────────────────────
const CareerCard = ({ career, onClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={() => onClick(career)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderTop: `3px solid ${career.color}`,
        borderRadius: 14,
        padding: "20px",
        cursor: "pointer",
        transition: "all 0.2s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? `0 12px 40px ${career.color}22` : "none"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div style={{
          width: 44, height: 44,
          background: `${career.color}15`,
          border: `1px solid ${career.color}30`,
          borderRadius: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 20
        }}>{career.icon}</div>
        <DemandBadge demand={career.demand} />
      </div>

      <h3 style={{ color: "#e0e0e0", fontSize: 15, fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", margin: "0 0 6px" }}>
        {career.title}
      </h3>
      <p style={{ color: "#666", fontSize: 12, margin: "0 0 16px", lineHeight: 1.5 }}>
        {career.description.slice(0, 90)}...
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
        <div>
          <p style={{ color: "#555", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 }}>Avg Salary</p>
          <p style={{ color: career.color, fontWeight: 800, fontSize: 16, fontFamily: "'Space Grotesk', sans-serif" }}>
            ${(career.avgSalary / 1000).toFixed(0)}K
          </p>
        </div>
        <div>
          <p style={{ color: "#555", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 }}>YoY Growth</p>
          <p style={{ color: "#22c55e", fontWeight: 800, fontSize: 16, fontFamily: "'Space Grotesk', sans-serif" }}>
            +{career.yoyGrowth}%
          </p>
        </div>
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
        {career.skills.slice(0, 3).map((skill, i) => (
          <span key={i} style={{
            background: "rgba(255,255,255,0.05)",
            color: "#888",
            padding: "3px 8px",
            borderRadius: 4,
            fontSize: 10,
            fontWeight: 500
          }}>{skill.name}</span>
        ))}
      </div>

      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: 12,
        borderTop: "1px solid rgba(255,255,255,0.05)"
      }}>
        <span style={{ color: "#555", fontSize: 11 }}>{career.sector}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 4, color: career.color, fontSize: 12, fontWeight: 600 }}>
          Explore <ChevronRight size={12} />
        </div>
      </div>
    </div>
  );
};

// ─── HOME VIEW ─────────────────────────────────────────────────────────────
const HomeView = ({ onSelectCareer, searchQuery, setSearchQuery }) => {
  const [selectedSector, setSelectedSector] = useState("All");

  const filteredCareers = CAREERS.filter(career => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = !q ||
      career.title.toLowerCase().includes(q) ||
      career.sector.toLowerCase().includes(q) ||
      career.skills.some(s => s.name.toLowerCase().includes(q)) ||
      career.degrees.some(d => d.name.toLowerCase().includes(q)) ||
      career.topIndustries.some(ind => ind.toLowerCase().includes(q));

    const matchesSector = selectedSector === "All" || career.sector === selectedSector;

    return matchesSearch && matchesSector;
  });

  // Data for global charts
  const salaryChartData = [...CAREERS]
    .sort((a, b) => b.avgSalary - a.avgSalary)
    .map(c => ({ name: c.title.replace(" / ", "/").replace(" (CAIO)", ""), salary: Math.round(c.avgSalary / 1000), color: c.color }));

  const growthChartData = [...CAREERS]
    .sort((a, b) => b.yoyGrowth - a.yoyGrowth)
    .map(c => ({ name: c.title.replace(" / ", "/").replace(" (CAIO)", ""), growth: c.yoyGrowth, color: c.color }));

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px 60px" }}>
      {/* Hero KPI Row */}
      <div className="grid-hero-kpi">
        <StatCard label="Median AI Salary" value={GLOBAL_STATS.medianAISalary} sub="Veritone Q1 2025" color="#00e5ff" icon={DollarSign} />
        <StatCard label="Total US Openings" value={GLOBAL_STATS.totalUSOpenings} sub="Active Q1 2025" color="#a29bfe" icon={Users} />
        <StatCard label="YoY Demand Growth" value={GLOBAL_STATS.yoyGrowth} sub="Q1 2024 vs Q1 2025" color="#55efc4" icon={TrendingUp} />
        <StatCard label="Global AI Openings" value={GLOBAL_STATS.globalOpenings} sub="WEF / 365 Data Science" color="#ffd93d" icon={Globe} />
      </div>

      {/* Market Overview Charts */}
      <div className="grid-home-charts">
        <ChartCard title="Average Salary by Role" subtitle="USD thousands — sorted by compensation (2025)">
          <div className="salary-hbar-wrap">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salaryChartData} layout="vertical" margin={{ top: 0, right: 20, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                <XAxis type="number" tick={{ fill: "#666", fontSize: 11 }} tickFormatter={v => `$${v}K`} />
                <YAxis type="category" dataKey="name" tick={{ fill: "#888", fontSize: 10 }} width={130} />
                <Tooltip content={<CustomTooltip prefix="$" suffix="K" />} />
                <Bar dataKey="salary" radius={[0, 6, 6, 0]}>
                  {salaryChartData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="YoY Demand Growth by Role" subtitle="Percentage increase in job postings — Q1 2024 vs Q1 2025">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={growthChartData} margin={{ top: 5, right: 10, bottom: 60, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "#666", fontSize: 9 }} angle={-35} textAnchor="end" interval={0} />
              <YAxis tick={{ fill: "#666", fontSize: 11 }} tickFormatter={v => `${v}%`} />
              <Tooltip content={<CustomGrowthTooltip />} />
              <Bar dataKey="growth" radius={[6, 6, 0, 0]}>
                {growthChartData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Filter Bar */}
      <div style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 12,
        padding: "16px 20px",
        marginBottom: 24
      }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14, alignItems: "center" }}>
          {SECTORS.map(sector => (
            <button
              key={sector}
              onClick={() => setSelectedSector(sector)}
              style={{
                padding: "6px 14px",
                borderRadius: 20,
                border: selectedSector === sector ? "1px solid rgba(255,255,255,0.3)" : "1px solid rgba(255,255,255,0.1)",
                background: selectedSector === sector ? "rgba(255,255,255,0.1)" : "transparent",
                color: selectedSector === sector ? "#fff" : "#666",
                cursor: "pointer",
                fontSize: 12,
                fontWeight: selectedSector === sector ? 700 : 400,
                transition: "all 0.2s ease"
              }}
            >
              {sector}
            </button>
          ))}
        </div>
        <div style={{ position: "relative" }}>
          <Search size={14} color="#666" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
          <input
            type="text"
            placeholder="Search by role, skill, degree, or industry..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 14px 10px 36px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 8,
              color: "#e0e0e0",
              fontSize: 13,
              outline: "none",
              boxSizing: "border-box",
              fontFamily: "'Inter', sans-serif"
            }}
          />
        </div>
      </div>

      {/* Results count */}
      <p style={{ color: "#555", fontSize: 12, marginBottom: 16 }}>
        Showing <span style={{ color: "#888", fontWeight: 600 }}>{filteredCareers.length}</span> of {CAREERS.length} roles
      </p>

      {/* Career Card Grid */}
      {filteredCareers.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 20px" }}>
          <p style={{ fontSize: 48, marginBottom: 16 }}>🔍</p>
          <p style={{ color: "#888", fontSize: 16, fontWeight: 600 }}>No roles found</p>
          <p style={{ color: "#555", fontSize: 13 }}>Try adjusting your search or clearing the sector filter.</p>
          <button
            onClick={() => { setSearchQuery(""); setSelectedSector("All"); }}
            style={{
              marginTop: 16,
              padding: "8px 20px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#aaa",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 13
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredCareers.map(career => (
            <CareerCard key={career.id} career={career} onClick={onSelectCareer} />
          ))}
        </div>
      )}

      {/* Footer data sources */}
      <div style={{
        marginTop: 48,
        paddingTop: 24,
        borderTop: "1px solid rgba(255,255,255,0.05)"
      }}>
        <p style={{ color: "#444", fontSize: 11, lineHeight: 1.7 }}>
          Data sources: Veritone Q1 2025 AI Labor Market Analysis · 365 Data Science AI/ML/Data Engineer Job Outlook 2025 · PwC 2025 Global AI Jobs Barometer (1B job ads) · FinalRoundAI 2025 · Second Talent 2026 · aakashg.com AI PM Report · BLS Occupational Outlook · WEF Future of Jobs 2025 · Glassdoor · Levels.fyi
        </p>
      </div>
    </div>
  );
};

// ─── LIVE STATS TICKER ─────────────────────────────────────────────────────
const LiveStatsTicker = () => {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]; // doubled for seamless loop
  return (
    <div style={{
      overflow: "hidden",
      flex: 1,
      maxWidth: 600,
      maskImage: "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
      WebkitMaskImage: "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)"
    }}>
      <div style={{
        display: "flex",
        gap: 0,
        animation: "ticker 30s linear infinite",
        whiteSpace: "nowrap"
      }}>
        {items.map((item, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "0 24px", borderRight: "1px solid rgba(255,255,255,0.08)" }}>
            <span style={{ color: "#555", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>{item.label}</span>
            <span style={{ color: "#00e5ff", fontSize: 12, fontWeight: 700 }}>{item.value}</span>
          </span>
        ))}
      </div>
    </div>
  );
};

// ─── HEADER ────────────────────────────────────────────────────────────────
const Header = ({ searchQuery, setSearchQuery, selectedCareer, onBack }) => (
  <header style={{
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "rgba(6,6,15,0.85)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderBottom: "1px solid rgba(255,255,255,0.07)",
    padding: "0 24px"
  }}>
    <div className="header-inner">
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
        <div style={{
          width: 30, height: 30,
          background: "linear-gradient(135deg, #00e5ff, #a29bfe)",
          borderRadius: 8,
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <Zap size={14} color="#000" />
        </div>
        <div>
          <span style={{ color: "#fff", fontSize: 13, fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: "-0.02em" }}>
            AI<span style={{ color: "#00e5ff" }}>Careers</span>
          </span>
          <span style={{ color: "#444", fontSize: 10, display: "block", lineHeight: 1 }}>Intelligence Dashboard</span>
        </div>
      </div>

      {/* Ticker — only on home view, hidden on mobile */}
      {!selectedCareer && (
        <div className="header-ticker">
          <LiveStatsTicker />
        </div>
      )}
      {selectedCareer && (
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
          <span style={{ fontSize: 16, flexShrink: 0 }}>{selectedCareer.icon}</span>
          <span style={{
            color: selectedCareer.color, fontSize: 13, fontWeight: 700,
            fontFamily: "'Space Grotesk', sans-serif",
            overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap"
          }}>
            {selectedCareer.title}
          </span>
          <span style={{ color: "#555", fontSize: 11, flexShrink: 0 }}>— Detail</span>
        </div>
      )}

      {/* Header Search — hidden on mobile (filter bar handles it) */}
      {!selectedCareer && (
        <div className="header-search" style={{ position: "relative", flexShrink: 0 }}>
          <Search size={13} color="#555" style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
          <input
            type="text"
            placeholder="Quick search..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{
              width: 180,
              padding: "7px 12px 7px 30px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 8,
              color: "#e0e0e0",
              fontSize: 12,
              outline: "none",
              fontFamily: "'Inter', sans-serif"
            }}
          />
        </div>
      )}

      {selectedCareer && (
        <button
          onClick={onBack}
          style={{
            display: "flex", alignItems: "center", gap: 6,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#aaa",
            padding: "6px 14px",
            borderRadius: 8,
            cursor: "pointer",
            fontSize: 12,
            flexShrink: 0
          }}
        >
          <ArrowLeft size={12} /> Back
        </button>
      )}
    </div>
  </header>
);

// ─── APP ───────────────────────────────────────────────────────────────────
export default function App() {
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSelectCareer = (career) => {
    setSelectedCareer(career);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setSelectedCareer(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Injected styles: fonts, keyframes, global resets */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #06060f; font-family: 'Inter', sans-serif; color: #ccc; -webkit-font-smoothing: antialiased; }

        @keyframes drift {
          0%   { transform: translate(0, 0) scale(1); }
          33%  { transform: translate(30px, -50px) scale(1.05); }
          66%  { transform: translate(-20px, 20px) scale(0.95); }
          100% { transform: translate(0, 0) scale(1); }
        }

        @keyframes drift2 {
          0%   { transform: translate(0, 0) scale(1); }
          33%  { transform: translate(-40px, 30px) scale(1.08); }
          66%  { transform: translate(25px, -35px) scale(0.92); }
          100% { transform: translate(0, 0) scale(1); }
        }

        @keyframes drift3 {
          0%   { transform: translate(0, 0) scale(1); }
          33%  { transform: translate(20px, 40px) scale(0.96); }
          66%  { transform: translate(-30px, -20px) scale(1.04); }
          100% { transform: translate(0, 0) scale(1); }
        }

        @keyframes ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        .blob {
          position: fixed;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.07;
          pointer-events: none;
          z-index: 0;
        }

        input::placeholder { color: #555; }
        input:focus { border-color: rgba(255,255,255,0.15) !important; }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #06060f; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }

        /* ── Responsive grid helpers ─────────────────────────────── */

        /* Hero banner padding */
        .hero-banner { padding: 20px 18px; }

        /* Salary horizontal bar chart wrapper — prevents label overflow on mobile */
        .salary-hbar-wrap { width: 100%; overflow: hidden; }

        /* 2-column tab content grids → 1 col on mobile */
        .grid-2-col {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        /* 4-column KPI grids → 2×2 on mobile, 4-across on tablet+ */
        .grid-4-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        /* Home market overview (salary + growth charts) → 1 col on mobile */
        .grid-home-charts {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          margin-bottom: 28px;
        }

        /* Home hero KPI row → 2×2 on mobile */
        .grid-hero-kpi {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin-bottom: 28px;
        }

        /* Tab nav: scrollable on mobile */
        .tab-nav {
          display: flex;
          gap: 4px;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          padding: 4px;
          margin-bottom: 24px;
        }
        .tab-nav::-webkit-scrollbar { display: none; }
        .tab-nav button { flex-shrink: 0; }

        /* Header inner row */
        .header-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          padding: 8px 0;
          min-height: 58px;
        }

        /* Hide ticker and header search on mobile — filter bar handles search */
        .header-ticker { display: none; flex: 1; min-width: 0; }
        .header-search { display: none; }

        /* Detail hero: meta section stacks on mobile */
        .detail-hero-meta {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 24px;
        }

        /* Detail hero title row: icon + text stacks on very small screens */
        .detail-hero-title-row {
          display: flex;
          gap: 14px;
          align-items: flex-start;
          flex-wrap: wrap;
        }

        /* Outlook banner: smaller text on mobile */
        .outlook-text { font-size: 12px; }

        @media (min-width: 640px) {
          .header-ticker { display: flex; align-items: center; }
          .header-search { display: block; }
          .header-inner { flex-wrap: nowrap; padding: 0; height: 58px; }
          .outlook-text { font-size: 13px; }
        }

        @media (min-width: 768px) {
          .grid-2-col { grid-template-columns: 1fr 1fr; }
          .grid-4-col { grid-template-columns: repeat(4, 1fr); }
          .grid-home-charts { grid-template-columns: 1fr 1fr; }
          .grid-hero-kpi { grid-template-columns: repeat(4, 1fr); }
          .detail-hero-meta { flex-direction: row; justify-content: space-between; align-items: flex-start; }
          .hero-banner { padding: 28px 32px; }
        }
      `}</style>

      {/* Animated background blobs */}
      <div className="blob" style={{
        width: 600, height: 600,
        background: "#00e5ff",
        top: "10%", left: "-10%",
        animation: "drift 22s ease-in-out infinite"
      }} />
      <div className="blob" style={{
        width: 500, height: 500,
        background: "#a29bfe",
        top: "40%", right: "-5%",
        animation: "drift2 28s ease-in-out infinite"
      }} />
      <div className="blob" style={{
        width: 400, height: 400,
        background: "#fd79a8",
        bottom: "10%", left: "40%",
        animation: "drift3 24s ease-in-out infinite"
      }} />

      {/* App shell */}
      <div style={{ position: "relative", zIndex: 1, minHeight: "100vh" }}>
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCareer={selectedCareer}
          onBack={handleBack}
        />

        <main style={{ paddingTop: 32 }}>
          {selectedCareer ? (
            <DetailView career={selectedCareer} onBack={handleBack} />
          ) : (
            <HomeView
              onSelectCareer={handleSelectCareer}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          )}
        </main>
      </div>
    </>
  );
}
