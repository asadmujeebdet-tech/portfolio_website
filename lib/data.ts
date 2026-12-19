// Every word of content on the site lives here. Edit this file to update the page.

export const person = {
  name: "Asad Mujeeb",
  role: "Data Analyst and BI Engineer",
  email: "asadmujeeb559@gmail.com",
  phone: "+92 316 6328876",
  whatsapp: "https://wa.me/923166328876?text=" + encodeURIComponent("Hi Asad, I saw your portfolio and would like to talk."),
  linkedin: "https://linkedin.com/in/asadmujeeb",
  location: "Multan, Pakistan",
  resume: "/Asad_Mujeeb_Resume.pdf",
};

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#credentials", label: "Credentials" },
  { href: "#contact", label: "Contact" },
];

export const proof = [
  { figure: "300+", text: "qualified B2B leads a day from an automation I built at Blue Cascade" },
  { figure: "18%", text: "higher user engagement after my traffic analysis at AI Neuralz" },
  { figure: "10+", text: "apps and games whose funnels, retention and revenue I analyze" },
  { figure: "500+", text: "students reached as a Microsoft Learn Student Ambassador lead" },
];

export const services = [
  {
    title: "Product and app analytics",
    text: "Funnels, cohorts, retention, ARPU, ARPDAU and LTV, so product teams know what to fix next.",
    tools: ["GA4", "Firebase", "SQL", "Python"],
  },
  {
    title: "Dashboards leaders use",
    text: "Clean data models and reports that answer the question in the meeting, not a week later.",
    tools: ["Power BI", "DAX", "Tableau", "Looker Studio", "Excel"],
  },
  {
    title: "Automation and machine learning",
    text: "Pipelines that remove manual reporting, plus models that predict what happens next.",
    tools: ["n8n", "Pandas", "scikit-learn", "PostgreSQL", "MySQL", "RAG"],
  },
];

export const toolbox = [
  "Python", "SQL", "Power BI", "DAX", "Tableau", "Looker Studio", "Excel", "GA4", "Firebase", "n8n",
  "Pandas", "scikit-learn", "PostgreSQL", "MySQL", "Streamlit", "LangChain", "OpenAI", "RAG",
  "Selenium", "Power Query", "Google Sheets API", "REST APIs",
];

export const strengths = [
  "Stakeholder management and requirements gathering",
  "Root-cause and diagnostic analysis",
  "Executive reporting and data storytelling",
  "Cross-functional collaboration",
  "Data literacy coaching for teams",
];

export const featured = [
  {
    title: "AI calling agent and lead automation",
    text: "n8n workflows take leads from Google Ads and hand them to an AI agent that makes pre-proposal, post-proposal and follow-up calls.",
    result: "300+ leads a day handled with no manual effort",
    tools: ["n8n", "Python", "Selenium", "Webhooks", "REST APIs"],
    flow: ["Google Ads leads", "n8n workflows", "AI agent calls"],
  },
  {
    title: "App monetization KPI tracker",
    text: "A Python framework that pulls revenue and retention metrics from Firebase and GA4 and publishes them to a live dashboard for product teams.",
    result: "Real-time monetization visibility across 10+ apps",
    tools: ["Firebase", "GA4", "Python", "Google Sheets API"],
    flow: ["Firebase and GA4", "Python KPI model", "Live dashboard"],
  },
  {
    title: "Ask-your-data chatbot",
    text: "A retrieval-augmented chatbot that lets non-technical users query internal databases and dashboards in plain English.",
    result: "40% less manual reporting, using n8n refresh and alert workflows",
    tools: ["LangChain", "OpenAI", "n8n", "RAG"],
    flow: ["Plain-English question", "Retrieval over company data", "Grounded answer"],
  },
];

export const projects = [
  { title: "Customer churn prediction", result: "91% accuracy on 100K telecom records", text: "Random Forest and XGBoost ensemble, deployed as a Streamlit app for business users.", tools: "Python, scikit-learn, Streamlit" },
  { title: "Sales intelligence platform", result: "Automated refresh with row-level security", text: "PostgreSQL and Excel sources combined through Power Query for multi-client reporting.", tools: "Power BI, PostgreSQL, Python" },
  { title: "Sales performance dashboard", result: "15% increase in quarterly revenue decisions", text: "Five-region sales analysis with custom DAX for year-on-year growth and territory ranking.", tools: "Power BI, DAX, SQL Server" },
  { title: "Customer segmentation engine", result: "25% higher campaign conversion", text: "RFM and K-Means on 50K+ customers, feeding personalized marketing.", tools: "Python, scikit-learn, Pandas" },
  { title: "Healthcare readmission analytics", result: "25% fewer 30-day readmissions", text: "Forecasting that flags high-risk patients before discharge.", tools: "Tableau, MySQL, time series" },
  { title: "Brand sentiment analytics", result: "200K+ tweets scored", text: "Sentiment and topic trends visualized for marketing teams.", tools: "Python, NLP, Tableau" },
  { title: "WhatsApp chat analyzer", result: "Final-year thesis", text: "Sentiment trends, activity heatmaps and volume forecasting from chat exports.", tools: "Python, NLP, Streamlit" },
];

export const experience = [
  {
    role: "Data Analyst, Games and Apps",
    company: "Dream Edge Technologies",
    url: "https://topedgetechnologies.com/",
    period: "Mar 2026 to present",
    points: [
      "Analyze app and game performance in Firebase Analytics and GA4 across a portfolio of 10+ apps",
      "Build funnel, retention and cohort frameworks to improve onboarding and engagement",
      "Monitor Ads, IAPs, subscriptions, ARPU, ARPDAU and LTV by geography",
      "Deliver weekly cohort reports with growth opportunities for product teams",
    ],
  },
  {
    role: "Machine Learning Engineer",
    company: "Blue Cascade Pakistan",
    url: "https://bluecascade.org/",
    period: "Mar 2025 to Mar 2026",
    points: [
      "Built an AI calling agent and its end-to-end data pipelines with n8n",
      "Developed internal business tools with Python, Flask and MySQL",
      "Led executive reporting with Power BI dashboards for C-suite decisions",
      "Implemented Google Analytics event tracking for e-commerce funnel analysis",
    ],
  },
  {
    role: "Business Intelligence Analyst",
    company: "AI Neuralz",
    url: "https://www.linkedin.com/company/ai-neuralz/",
    period: "May 2024 to Oct 2024",
    points: [
      "Analyzed 50K+ daily sessions for the HDHub4u streaming platform and raised engagement by 18%",
      "Built Power BI, Tableau and Looker Studio dashboards for DAU, retention and conversion",
      "Delivered weekly insight reports and executive presentations",
    ],
  },
  {
    role: "Data Analytics and Visualization job simulation",
    company: "Accenture North America on Forage",
    url: "https://www.theforage.com/simulations",
    period: "Jun 2024 to Jul 2024",
    points: ["Cleaned and modeled 7 datasets and presented content-trend findings to a simulated client"],
  },
];

export const awards = [
  { image: "/images/award-youth-matrix.webp", w: 433, h: 577, title: "Technical Leadership Award 2025", by: "The Youth Matrix" },
  { image: "/images/award-blue-cascade.webp", w: 331, h: 754, title: "Recognition for dedication and consistent effort", by: "Blue Cascade, AI team" },
];

export const certifications = [
  { name: "Business Intelligence", issuer: "Google", date: "Aug 2024", url: "https://www.coursera.org/account/accomplishments/professional-cert/CDJXZEZG0NVD" },
  { name: "Data Analyst Track", issuer: "DataCamp", date: "2022", url: "https://www.datacamp.com/completed/statement-of-accomplishment/track/89e4b7150c0fca83684be3b236c24b27181505fe" },
  { name: "Machine Learning with Python", issuer: "freeCodeCamp", date: "Jul 2023", url: "https://www.freecodecamp.org/certification/AsadMujeeb/machine-learning-with-python-v7" },
  { name: "SQL Track", issuer: "Codecademy", date: "Jul 2024", url: "https://www.codecademy.com/profiles/Asad-Mujeeb/certificates/042a4e5884e3eb6ea1f2a12be6abb851" },
  { name: "AI and Big Data Training", issuer: "NAVTTC", date: "", url: "" },
];

export const education = {
  degree: "BSc Information and Communication Technology",
  school: "Bahauddin Zakariya University, Multan",
  url: "https://bzu.edu.pk/",
  period: "2021 to 2025",
  gpa: "3.56 / 4.0",
};

export const community = [
  {
    org: "The Youth Matrix",
    role: "Data Analytics Lead",
    period: "May 2025 to Feb 2026",
    text: "Ran an online fellowship in Power BI, SQL, Tableau and Excel, with hands-on projects and progress tracking.",
    image: "/images/youth-matrix.webp",
  },
  {
    org: "Microsoft Learn Student Ambassadors",
    role: "Data Analytics Lead, Multan",
    period: "Aug 2024 to Apr 2025",
    text: "Led study jams and workshops, mentored peers, and organized a career counseling event with industry experts.",
    image: "/images/mlsa.webp",
  },
];
