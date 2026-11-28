/* ============================================================================
   PORTFOLIO CONTENT — the only file you need to edit to update the site.

   Add a new GitHub project: copy one block in `projects`, change the fields,
   commit, push. The site rebuilds itself (GitHub Pages, ~1 minute).

   level  = the highest rung of the ladder the solution needed:
            0 Business · 1 Data · 2 Automation · 3 Machine learning · 4 Generative AI
   group  = one of: "ml" | "genai" | "apps" | "analysis"  (project filter chips)
   ========================================================================== */

window.PORTFOLIO = {
  name: "Mohamed El-Gebaly",
  role: "Senior Data Scientist",
  location: "Riyadh, Saudi Arabia",

  socials: [
    { id: "linkedin",  label: "LinkedIn",  handle: "m-elgebaly",   url: "https://www.linkedin.com/in/m-elgebaly/" },
    { id: "instagram", label: "Instagram", handle: "melgebaly.ai", url: "https://www.instagram.com/melgebaly.ai/" },
    { id: "youtube",   label: "YouTube",   handle: "@m-elgebaly",  url: "https://www.youtube.com/@m-elgebaly" },
    { id: "github",    label: "GitHub",    handle: "m-elgebaly",   url: "https://github.com/m-elgebaly" },
  ],

  /* Video platforms shown as cards in the Videos section. `text` is optional (one short line). */
  videos: [
    { id: "linkedin",  label: "LinkedIn",  handle: "m-elgebaly",   url: "https://www.linkedin.com/in/m-elgebaly/recent-activity/videos/", text: "" },
    { id: "instagram", label: "Instagram", handle: "melgebaly.ai", url: "https://www.instagram.com/melgebaly.ai/reels/",              text: "" },
    { id: "youtube",   label: "YouTube",   handle: "@m-elgebaly",  url: "https://www.youtube.com/@m-elgebaly/videos",                 text: "" },
  ],

  /* The ladder: how I decide what a problem needs. Same levels as my video series. */
  levels: [
    { lv: 0, name: "Business",         sprite: "09_thinking",     text: "What does the problem cost, who feels it, and who decides? Sometimes the fix is a process change, and nothing gets built." },
    { lv: 1, name: "Data",             sprite: "06_explain",      text: "Look at what is actually happening. A clear analysis or dashboard answers more questions than people expect." },
    { lv: 2, name: "Automation",       sprite: "act_present",     text: "If the rule is known, write the rule. Scripts, pipelines and platforms come before predictions." },
    { lv: 3, name: "Machine learning", sprite: "act_hero_stance", text: "When the pattern is too complex for rules: forecast it, classify it, or flag what looks wrong." },
    { lv: 4, name: "Generative AI",    sprite: "act_jump_cheer",  text: "When the input is language, documents or images, and nothing simpler does the job." },
  ],

  /* Work case studies (code is private; described at the level of the resume). */
  cases: [
    {
      org: "Communications, Space & Technology Commission", short: "CST", years: "", level: 4,
      title: "Reading legal cases in minutes, not days",
      problem: "The Legal & Violations department reviewed large volumes of case documents by hand to find themes and related cases.",
      built: "An interactive system on Google Cloud combining LLM-driven topic modeling, clustering and hybrid search over the document base.",
      impact: "Document analysis went from days to minutes.",
      metric: { value: "days → min", label: "analysis time" },
      tags: ["GCP", "LLMs", "Topic modeling", "Clustering", "Hybrid search"],
    },
    {
      org: "Communications, Space & Technology Commission", short: "CST", years: "", level: 3,
      title: "Forecasting network availability 30 hours ahead",
      problem: "Outages were seen when they happened, leaving no room to act before service dropped.",
      built: "A predictive analytics pipeline deployed on Google Cloud that forecasts network availability up to 30 hours ahead.",
      impact: "Teams get more than a day of warning before availability drops.",
      metric: { value: "30 h", label: "forecast horizon" },
      tags: ["GCP", "Time series", "Forecasting", "Pipelines"],
    },
    {
      org: "Communications, Space & Technology Commission", short: "CST", years: "", level: 2,
      title: "Coverage health across the Kingdom, on one map",
      problem: "The Spectrum team needed to monitor coverage health across KSA and decide where to send limited resources.",
      built: "A geospatial platform on Google Cloud that brings coverage health for the whole Kingdom into one view.",
      impact: "Spectrum resources directed by data instead of by area-by-area checks.",
      metric: { value: "KSA-wide", label: "coverage view" },
      tags: ["GCP", "Geospatial", "Platform"],
    },
    {
      org: "Communications, Space & Technology Commission", short: "CST", years: "", level: 1,
      title: "Making network outages explainable",
      problem: "Outage data existed, but there was no shared picture of when, where and why outages happened.",
      built: "Dashboards and exploratory analysis of network outages, later reused for other use cases.",
      impact: "A common view of outages that teams use to ask better questions, and the groundwork for the forecasting model.",
      metric: { value: "1 view", label: "for every outage" },
      tags: ["GCP", "Exploratory analysis", "Dashboards"],
    },
    {
      org: "Vodafone Intelligent Solutions", short: "VOIS", years: "2024", level: 4,
      title: "Vodafone's first multimodal GenAI project",
      problem: "Building and checking web tag plans was slow, manual work repeated for every release.",
      built: "Led the project end to end on Google Cloud: user-needs analysis, data preprocessing, web integration and the tag-plan tooling.",
      impact: "80% less process time.",
      metric: { value: "−80%", label: "process time" },
      tags: ["GCP", "Multimodal GenAI", "Web integration"],
    },
    {
      org: "Vodafone Intelligent Solutions", short: "VOIS", years: "2025", level: 4,
      title: "Retrieval-augmented search with Microsoft",
      problem: "Vodafone's search platforms needed to answer real questions across several markets, not just match keywords.",
      built: "RAG solutions developed and deployed with Microsoft on Azure, with pipeline optimization so the same design could be reused.",
      impact: "Replicated successfully into new services and markets.",
      metric: { value: "multi-market", label: "rollout" },
      tags: ["RAG", "Azure", "LLMs", "Search"],
    },
    {
      org: "Vodafone Intelligent Solutions", short: "VOIS", years: "2022 – 2023", level: 3,
      title: "Predictive quality assurance that beat manual review",
      problem: "Quality checks were manual and costly, on data that was complex and heavily imbalanced.",
      built: "A CatBoost model on Google Cloud, designed with stakeholders who helped identify the features that mattered.",
      impact: "Outperformed human reviewers and cut costs by 50%.",
      metric: { value: "−50%", label: "cost" },
      tags: ["GCP", "CatBoost", "Imbalanced data"],
    },
    {
      org: "Vodafone Intelligent Solutions", short: "VOIS", years: "2022 – 2023", level: 3,
      title: "Automatic KPI anomaly detection",
      problem: "Markets were reviewing network KPIs by hand to spot problems, a recurring pain point raised with Vodafone Group.",
      built: "An anomaly detection solution on Google Cloud that I initiated with Vodafone Group to automate KPI analysis.",
      impact: "40% less operational overhead, then expanded to more markets.",
      metric: { value: "−40%", label: "operational overhead" },
      tags: ["GCP", "Anomaly detection", "KPIs"],
    },
    {
      org: "Autocool AC & Refrigeration", short: "Autocool", years: "2021", level: 2,
      title: "A supplier comparison tool, before I was a data scientist",
      problem: "Comparing supplier prices and lead times meant collecting and lining up quotes by hand.",
      built: "A Python app that aggregates and analyzes supplier prices and lead times.",
      impact: "60% of the time saved, and better-informed negotiations.",
      metric: { value: "−60%", label: "time spent" },
      tags: ["Python", "Supply chain"],
    },
  ],

  /* Public GitHub projects. Order = order on the page. */
  projects: [
    {
      repo: "interpret-lightgbm", group: "ml", level: 3, lang: "Python", kind: "Library",
      title: "interpret-lightgbm",
      text: "Trains LightGBM in stages of increasing tree depth, so every prediction splits exactly into main effects, pairwise interactions and higher-order interactions. Explainability without approximations.",
      tags: ["LightGBM", "Explainability", "pip package"],
    },
    {
      repo: "food-match", group: "apps", level: 2, lang: "TypeScript", kind: "Web app",
      title: "Food Match",
      text: "A group decision app: everyone swipes on dishes in a shared real-time room until the group lands on one they all like. Solo swipes build a taste profile.",
      tags: ["Next.js", "Supabase", "Realtime"],
      demo: "https://food-match-one.vercel.app",
    },
    {
      repo: "my-llm-api", group: "genai", level: 4, lang: "Python", kind: "Service",
      title: "Self-hosted LLM API",
      text: "A FastAPI service and a Gradio interface for running a language model behind your own API, packaged with Docker Compose.",
      tags: ["FastAPI", "Gradio", "Docker"],
    },
    {
      repo: "ai_assistant", group: "genai", level: 4, lang: "Python", kind: "Tool",
      title: "Offline voice assistant",
      text: "Speech in, speech out, fully local: faster-whisper for transcription, a llama.cpp model for reasoning and a TTS engine for the reply. Each stage can run on its own.",
      tags: ["Whisper", "llama.cpp", "TTS"],
    },
    {
      repo: "eg-stock-prediction", group: "ml", level: 3, lang: "Jupyter", kind: "Model",
      title: "Egyptian stock direction",
      text: "Predicts whether a stock's return will be positive or negative, from scraped market data and engineered features that include gold prices and the USD rate.",
      tags: ["LightGBM", "Scraping", "Finance"],
    },
    {
      repo: "Income-Prediction", group: "ml", level: 3, lang: "Jupyter", kind: "Model",
      title: "Income prediction for targeted offers",
      text: "Predicts whether a person earns above 50K so offers can be tailored. Handles sampling bias, capped values and class imbalance; LightGBM reached a 92% F1 score.",
      tags: ["LightGBM", "Imbalance", "Census data"],
    },
    {
      repo: "Property-Scrape-and-Predict", group: "analysis", level: 1, lang: "Jupyter", kind: "Pipeline",
      title: "Property listings: scrape to features",
      text: "Scrapes OLX property listings, cleans them into a structured table, and turns free-text descriptions into TF-IDF features alongside rooms and land area.",
      tags: ["Web scraping", "TF-IDF", "Real estate"],
    },
    {
      repo: "Error-Analysis", group: "analysis", level: 1, lang: "Jupyter", kind: "Notebook",
      title: "Model error analysis by segment",
      text: "Breaks train and test loss down by group to find the segments a model struggles with, so improvements go where the errors are.",
      tags: ["Model evaluation", "Fairness", "Diagnostics"],
    },
  ],

  experience: [
    { org: "Communications, Space & Technology Commission (CST)", place: "Riyadh", roles: [
      { title: "Senior Data Scientist", when: "Jan 2026 – now", note: "AI and analytics systems on Google Cloud for the Legal, Spectrum and network teams" },
    ]},
    { org: "Vodafone Intelligent Solutions (VOIS)", place: "Egypt", roles: [
      { title: "L4 Expert Data Scientist", when: "2025", note: "Ratified L4 Expert; top 5% talent (Accelerated Talent program), Vodafone Hero" },
      { title: "Senior Data Scientist", when: "2024", note: "Multimodal GenAI, NLP and embedding research, small-LLM fine-tuning for aspect-based sentiment" },
      { title: "Data Scientist", when: "Aug 2022 – 2023", note: "Predictive QA and anomaly detection; Top Performer four times" },
    ]},
    { org: "Autocool AC & Refrigeration Solutions", place: "Cairo", roles: [
      { title: "Supply Chain Engineer", when: "Apr – Nov 2021", note: "Supplier analytics tool, international supplier negotiation" },
    ]},
  ],

  education: [
    { school: "Georgia Institute of Technology", what: "M.S. Computer Science, AI & ML", when: "2025 – now" },
    { school: "Information Technology Institute (ITI)", what: "Professional Diploma in Data Science", when: "2021 – 2022" },
    { school: "Ain Shams University", what: "B.Sc. Mechatronics Engineering", when: "2015 – 2020" },
  ],

  extras: [
    "Selected as one of 50 leaders from 12,000 applicants, Youth Leaders Foundation",
    "Built a stock recommendation system that led to 15% returns",
    "Delivers data science sessions at ITI and industry events",
    "Founded Gneon, a solo online neon-sign business: 50+ custom pieces sold",
  ],

  skills: [
    { group: "Modeling", items: ["Gradient boosting", "Time series", "NLP", "Causal inference", "Interpretability", "Statistics"] },
    { group: "GenAI", items: ["RAG", "Fine-tuning small LLMs", "Embeddings", "LangChain", "Multimodal"] },
    { group: "Platforms", items: ["Python", "SQL", "R", "GCP / Vertex AI", "Azure", "Dataiku", "Tableau", "Git"] },
    { group: "Libraries", items: ["pandas", "scikit-learn", "LightGBM", "CatBoost", "TensorFlow", "statsmodels", "SHAP", "Optuna"] },
  ],
};
