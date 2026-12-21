// Every word of content on the site lives here. Edit this file to update the page.

export const person = {
  name: "Asad Mujeeb",
  role: "Data Analyst and BI Engineer",
  email: "asad.mujeeb.ai@gmail.com",
  phone: "+92 316 6328876",
  whatsapp: "https://wa.me/923166328876?text=" + encodeURIComponent("Hi Asad, I saw your portfolio and would like to talk."),
  linkedin: "https://linkedin.com/in/asadmujeeb",
  location: "Multan, Pakistan",
  resume: "/Asad_Mujeeb_Resume.pdf",
};

export const heroSkills = ["Firebase", "GA4", "Looker Studio", "Power BI", "SQL", "Python", "n8n"];

export const nav = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#volunteer", label: "Volunteer" },
  { href: "#credentials", label: "Credentials" },
  { href: "#contact", label: "Contact" },
];

export const proof = [
  { figure: "300+", text: "qualified B2B leads a day from an automation I built at Blue Cascade" },
  { figure: "50", text: "apps in the portfolio I build analytics and automation for" },
  { figure: "18%", text: "higher user engagement after my traffic analysis at AI Neuralz" },
  { figure: "500+", text: "students reached as a Microsoft Learn Student Ambassador lead" },
];

export const skills = [
  {
    title: "App and marketing analytics",
    text: "Events tracking, funnels, cohorts, retention, ARPU, ARPDAU and LTV, so product and growth teams know what to fix next.",
    tools: ["Firebase", "Google Analytics 4", "Google Play Console", "Google Ads", "Google AdMob", "Events Tracking"],
  },
  {
    title: "Dashboards and reporting",
    text: "Clean data models and reports that answer the question in the meeting, not a week later.",
    tools: ["Looker Studio", "Power BI", "DAX", "Tableau", "Excel"],
  },
  {
    title: "Automation and machine learning",
    text: "Pipelines that remove manual reporting and repetitive work, plus models that predict what happens next.",
    tools: ["n8n", "Python", "SQL", "Pandas", "scikit-learn", "PostgreSQL", "MySQL"],
  },
];

export const strengths = [
  "Stakeholder management and requirements gathering",
  "Root-cause and diagnostic analysis",
  "Executive reporting and data storytelling",
  "Cross-functional collaboration",
  "Data literacy coaching for teams",
];

export const keyProjects = [
  {
    label: "One View",
    title: "One View analytics dashboard",
    text: "Comparing ad spend, app activity and revenue meant switching between four platforms. I built One View to bring those numbers together by app and ad account. Python and n8n collect the data, generate scheduled reports and alert the team to performance changes.",
    result: "The team can compare acquisition costs and ad revenue in one dashboard.",
    tools: ["Google Ads", "GA4", "Google AdMob", "Firebase Analytics", "n8n", "Python"],
  },
  {
    label: "Revenue tracking",
    title: "AdMob revenue adjustments",
    text: "When AdMob adjusts earnings, the account total alone doesn’t tell the team where to look. I built an n8n workflow that tracks deductions by ad unit and flags discrepancies for review.",
    result: "Each flagged adjustment points to the ad unit that needs investigation.",
    tools: ["n8n", "Google AdMob"],
  },
  {
    label: "Localization",
    title: "App store localization",
    text: "Translating a listing was only half the job. Store specialists also had to shorten each field to fit the store’s character limits. I built a tool that localizes the copy and checks the length of each field before review.",
    result: "Localization time fell from 3.5–4 hours to 15–20 minutes.",
    tools: ["ASO", "App store listings", "Custom tool"],
  },
  {
    label: "Cloud messaging",
    title: "Firebase notification broadcaster",
    text: "Sending the same notification across a portfolio meant repeating the setup in Firebase for every app. I built a tool that reads a JSON configuration so the team can prepare one message, choose the apps and send it immediately or schedule it.",
    result: "One notification can reach around 50 apps in seconds.",
    tools: ["Firebase Cloud Messaging", "JSON", "Custom software"],
  },
];

const graduationThesis = {
  title: "Whatsapp Chat Analyzer",
  result: "Graduation thesis",
  text: "I built a Streamlit app that analyzes exported chats to show sentiment trends, map activity by time and forecast message volume.",
  tools: "Python, NLP, Streamlit",
};

export const projects = [
  { title: "Customer churn prediction", result: "91% accuracy on 100K telecom records", text: "Random Forest and XGBoost ensemble, deployed as a Streamlit app for business users.", tools: "Python, scikit-learn, Streamlit" },
  { title: "Sales intelligence platform", result: "Automated refresh with row-level security", text: "PostgreSQL and Excel sources combined through Power Query for multi-client reporting.", tools: "Power BI, PostgreSQL, Python" },
  { title: "Sales performance dashboard", result: "Quarterly sales comparisons across five regions", text: "Five-region sales analysis with custom DAX for year-on-year growth and territory ranking.", tools: "Power BI, DAX, SQL Server" },
  { title: "Customer segmentation engine", result: "25% higher campaign conversion", text: "RFM and K-Means on 50K+ customers, feeding personalized marketing.", tools: "Python, scikit-learn, Pandas" },
  { title: "Healthcare readmission analytics", result: "25% fewer 30-day readmissions", text: "Forecasting that flags high-risk patients before discharge.", tools: "Tableau, MySQL, time series" },
  { title: "Brand sentiment analytics", result: "200K+ tweets scored", text: "Sentiment and topic trends visualized for marketing teams.", tools: "Python, NLP, Tableau" },
  graduationThesis,
];

export const experience = [
  {
    role: "Data Analyst, Apps",
    company: "Dream Edge Technologies",
    url: "https://topedgetechnologies.com/",
    logo: { src: "/images/logo-dream-edge.webp", w: 225, h: 225 },
    period: "Mar 2026 to present",
    points: [
      "Analyze app performance in Firebase Analytics and GA4 across a portfolio of around 50 apps",
      "Build funnel, retention and cohort frameworks to improve onboarding and engagement",
      "Monitor Ads, IAPs, subscriptions, ARPU, ARPDAU and LTV by geography",
      "Deliver weekly cohort reports with growth opportunities for product teams",
    ],
  },
  {
    role: "Machine Learning Engineer",
    company: "Blue Cascade Pakistan",
    url: "https://bluecascade.org/",
    logo: { src: "/images/logo-blue-cascade.webp", w: 227, h: 120 },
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
    logo: { src: "/images/logo-ai-neuralz.webp", w: 200, h: 200 },
    period: "May 2024 to Oct 2024",
    points: [
      "Analyzed 50K+ daily sessions for the HDHub4u streaming platform and raised engagement by 18%",
      "Built Power BI, Tableau and Looker Studio dashboards for DAU, retention and conversion",
      "Delivered weekly insight reports and executive presentations",
    ],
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

export const educationHistory = [
  {
    degree: "BSc Computer Science",
    school: "Bahauddin Zakariya University, Multan",
    url: "https://bzu.edu.pk/",
    period: "2021 to 2025",
    grade: "A+",
    headline: "3.56 / 4.0",
    detail: "CGPA",
    thesis: graduationThesis,
  },
  {
    degree: "FSc Pre-Engineering",
    school: "Muslim College",
    url: "",
    period: "2019 to 2021",
    grade: "A+",
    headline: "91.8%",
    detail: "1010 of 1100 marks",
  },
  {
    degree: "Matric Science",
    school: "Muslim School",
    url: "",
    period: "2017 to 2019",
    grade: "A+",
    headline: "93.8%",
    detail: "1032 of 1100 marks",
  },
];

export const volunteer = [
  {
    org: "The Youth Matrix",
    role: "Data Analytics Lead",
    period: "May 2025 to Feb 2026",
    text: "Ran an online fellowship in Power BI, SQL, Tableau and Excel, with hands-on projects and progress tracking for the participants.",
    logo: { src: "/images/logo-youth-matrix.webp", w: 240, h: 240 },
    poster: { src: "/images/youth-matrix-announcement.webp", w: 800, h: 1000, alt: "Announcement poster naming Asad Mujeeb as Data Analytics Lead at The Youth Matrix" },
    photo: { src: "/images/youth-matrix.webp", w: 1200, h: 900, alt: "The Youth Matrix team group photo" },
  },
  {
    org: "Microsoft Learn Student Ambassadors",
    role: "Data Analytics Lead, Multan chapter",
    period: "Aug 2024 to Apr 2025",
    text: "Led study jams and workshops, mentored peers, and organized a career counseling event with industry experts.",
    logo: { src: "/images/logo-mlsa.webp", w: 240, h: 227 },
    poster: { src: "/images/mlsa-announcement.webp", w: 720, h: 902, alt: "Announcement poster naming Asad Mujeeb as Microsoft Learn Student Ambassador Data Analytics Lead, Multan" },
    photo: { src: "/images/mlsa.webp", w: 1200, h: 900, alt: "Microsoft Learn Student Ambassadors Multan group photo" },
  },
];
