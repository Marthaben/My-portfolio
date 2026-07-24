/**
 * ================================================================
 *  data.js — PORTFOLIO CONTENT CONFIGURATION
 * ================================================================
 *  This is the ONLY file you need to edit to update your portfolio.
 *  Change any value below and the website updates automatically.
 *  Do NOT change property names (keys) — only change the values.
 * ================================================================
 */

const PORTFOLIO = {

  /* ---------------------------------------------------------------
     PERSONAL INFO
  --------------------------------------------------------------- */
  personal: {
    name:       "Martha Benyamin",
    initials: "MB",
    photo: "photo.jpg.jpeg",   // ← add this line
    title:      "AI & Data Science Student",
    location:   "Asyut, Egypt",
    email:      "marthabenyamin10@gmail.com",
    linkedin:   "https://linkedin.com/in/martha-benyamin",
    cv:         "https://acrobat.adobe.com/id/urn:aaid:sc:EU:85deef4f-f11f-42cf-be71-b5fcd69f08aa",     
    GitHub:     "https://github.com/Marthaben"          // replace "#" with your CV file URL
  },

  /* ---------------------------------------------------------------
     HERO SECTION
  --------------------------------------------------------------- */
  hero: {
    greeting:   "Hi, I'm",
    bio: "Passionate about Artificial Intelligence, Machine Learning, Data Analysis, and building intelligent solutions that solve real-world problems. Constantly learning, growing, and exploring new technologies.",

    // Typing effect cycles through these strings
    typingStrings: [
      "AI & Data Science Student",
      "Machine Learning Enthusiast",
      "Python Developer",
      "NLP Explorer",
    ],

    // CTA buttons — icon uses Font Awesome class names
    ctas: [
      { label: "Download CV",   href: "https://acrobat.adobe.com/id/urn:aaid:sc:eu:3936ea2a-57b5-49e7-98a6-472b76f7d54e",                                          icon: "fas fa-download",   style: "primary" },
      { label: "Contact Me",    href: "#contact",                                   icon: "fas fa-envelope",   style: "secondary" },
      { label: "LinkedIn",      href: "https://linkedin.com/in/martha-benyamin",    icon: "fab fa-linkedin",   style: "outline",  target: "_blank" },
      { label: "GitHub",        href: "https://github.com/Marthaben",               icon: "fab fa-github",     style: "outline",  target: "_blank" }
    ],
          
  },

  /* ---------------------------------------------------------------
     ABOUT SECTION
  --------------------------------------------------------------- */
  about: {
    body: "I'm an Artificial Intelligence student at the Egyptian E-Learning University (EELU), with a strong foundation in Python programming, Machine Learning, Data Analysis, Data Preprocessing, and Natural Language Processing. I'm passionate about applying AI technologies to real-world challenges and continuously expanding my technical knowledge through hands-on projects, certifications, and collaborative learning experiences. I believe that data holds the answers to the world's most pressing questions — and I'm determined to find them.",

    // Quick stat pills displayed beside the avatar
    stats: [
      { value: "3.77",  label: "GPA"         },
      { value: "10+",   label: "Projects"     },
      { value: "12+",   label: "Certificates" },
    ],
  },

  /* ---------------------------------------------------------------
     EDUCATION SECTION (rendered inside About)
  --------------------------------------------------------------- */
  education: {
    institution: "Egyptian E-Learning University (EELU)",
    degree:      "Bachelor of Computers and Information Technology",
    major:       "Information Technology",
    status:      "Undergraduate Student",
    gpa:         "3.77 / 4.0",
    icon:        "fas fa-graduation-cap",
  },

  /* ---------------------------------------------------------------
     SKILLS SECTION
     Each group has a title, icon, and list of skills.
     For bar-style skills add a `level` (0–100).
     For tag-style skills omit `level`.
  --------------------------------------------------------------- */
  skills: [
    {
      group: "Programming",
      icon:  "fas fa-code",
      type:  "bars",   // "bars" renders animated progress bars
      items: [
        { name: "Python",      level: 90 },
        { name: "Java",        level: 75 },
        { name: "HTML",        level: 90 },
        { name: "CSS",         level: 85 },
        { name: "JavaScript",  level: 95 },
      ],
    },
    {
      group: "AI & Data Science",
      icon:  "fas fa-brain",
      type:  "bars",
      items: [
        { name: "Machine Learning",             level: 96 },
        { name: "Data Preprocessing",           level: 92 },
        { name: "Data Analysis",                level: 87 },
        { name: "Exploratory Data Analysis",    level: 100 },
        { name: "NLP",                          level: 94 },
        { name: "Model Building",               level: 100 },
      ],
    },
    {
      group: "Tools & Technologies",
      icon:  "fas fa-tools",
      type:  "tags",   // "tags" renders pill badges
      items: [
        { name: "Streamlit" },
        { name: "Scikit-learn" },
        { name: "Pandas" },
        { name: "NumPy" },
        { name: "Matplotlib" },
        { name: "Cisco Packet Tracer" },
        { name: "Data Visualization" },
        { name: "Jupyter Notebook" },
        { name: "Git" },
      ],
    },
    {
      group: "Soft Skills",
      icon:  "fas fa-users",
      type:  "tags",
      items: [
        { name: "Problem Solving" },
        { name: "Critical Thinking" },
        { name: "Teamwork" },
        { name: "Communication" },
        { name: "Time Management" },
        { name: "Adaptability" },
        { name: "Innovation" },
      ],
    },
  ],

  /* ---------------------------------------------------------------
     PROJECTS SECTION
  --------------------------------------------------------------- */
  projects: [
    {
      title:       "Credit Card Fraud Detection",
      icon:        "fas fa-shield-halved",
      tech:        ["Python", "Scikit-learn", "SMOTE"],
      description: "Developed a machine learning system for detecting fraudulent transactions using feature scaling and SMOTE techniques. Evaluated multiple models using Precision, Recall, and F1-score metrics.",
      link:        "https://github.com/Marthaben/credit-card-fraud-detection#",   // replace with GitHub/live link
      accent:      "blue",
    },
    {
      title:       "Fake Review Detection System",
      icon:        "fas fa-magnifying-glass",
      tech:        ["Python", "NLP", "SVM", "TF-IDF"],
      description: "Built an NLP-based fake review detection system using TF-IDF feature extraction and SVM classification, with a graphical interface for real-time predictions.",
      link:        "https://github.com/Marthaben/fake-review-detection",
      accent:      "cyan",
    },
    {
      title:       "Leave Management System",
      icon:        "fas fa-chart-line",
      tech:        ["HTML", "CSS", "JavaScript"],
      description: "A web-based Leave Management System for managing employee leave requests, approvals, and leave balances efficiently.",
      link:        "https://github.com/Marthaben/Leave-Management-System.git",
      accent:      "cyan",
    },
    {
      title:       "Digital Marketing Agency Website 'FEKRAZE'",
      icon:        "fas fa-globe",
      tech:        ["HTML", "CSS", "JavaScript"],
      description: "Designed and developed a fully responsive website with interactive UI features and modern web design principles for a digital marketing agency.",
      link:        "https://github.com/Marthaben/fekraze-digital-marketing-agency#",
      accent:      "cyan",
    },
    {
      title:       "Drug Classification System",
      icon:        "fas fa-globe",
      tech:        ["Python", "Pandas", "Scikit-learn"],
      description: "Developed a drug detection machine learning model using Python, applying data preprocessing, feature engineering, and classification techniques to accurately identify drug-related patterns.",  
      link:        "https://github.com/Marthaben/Drug-Classification-System.git",
      accent:      "cyan",
    },
    {
      title:       "Customer Churn Prediction",
      icon:        "fas fa-globe",
      tech:        ["Python", "Pandas", "Scikit-learn"],
      description: "Developed a customer churn prediction model using Python and machine learning techniques to identify customers at risk of leaving.",
      link:        "https://github.com/Marthaben/Customer-Churn-Prediction.git",
      accent:      "cyan",
    },
    {
      title:       "Gym membership database",
      icon:        "fas fa-globe",
      tech:        ["Python", "SQLite"],
      description: "Developed a simple gym membership database system using Python and SQLite for managing member information and subscription details.",
      link:        "https://github.com/Marthaben/Gym-membership-database.git",
      accent:      "cyan",
    },
    {
      title:       "Boston Housing Price Prediction ",
      icon:        "fas fa-globe",
      tech:        ["Python", "Pandas", "Scikit-learn"],
      description: "Developed a machine learning model to predict housing prices in Boston using Python and scikit-learn.",
      link:        "https://github.com/Marthaben/Boston-Housing-Price-Prediction.git",
      accent:      "cyan",
    },
    {
      title:       "Titanic Survival Prediction",
      icon:        "fas fa-globe",
      tech:        ["Python", "Pandas", "Scikit-learn"],
      description: "Developed a machine learning model to predict survival outcomes for passengers on the Titanic using Python and scikit-learn.",
      link:        "https://github.com/Marthaben/Titanic-Survival-Prediction.git",
      accent:      "cyan",
    },
      
  ],

  /* ---------------------------------------------------------------
     CERTIFICATIONS SECTION
     group: category label shown as timeline header
  --------------------------------------------------------------- */
  certifications: {
    driveLink: "https://drive.google.com/drive/folders/1KNARZQxYmrCKtgn6psr_rzU2xgxLsz6h",
    groups: [
      {
        group: "AI & Data Science",
        icon:  "fas fa-robot",
        items: [
          { title: "Getting Started with Deep Learning",  org: "NVIDIA",         year: "2025" },
          { title: "AI for Business",                     org: "NTI & ITIDA",    year: "2025" },
        ],
      },
      {
        group: "Networking & IT",
        icon:  "fas fa-network-wired",
        items: [
          { title: "CCNA: Introduction to Networks",                        org: "Cisco Networking Academy",  year: "2025" },
          { title: "CCNA: Switching, Routing & Wireless Essentials",        org: "Cisco Networking Academy",  year: "2026" },
          { title: "Device Configuration and Management",                   org: "Certiport",                 year: "2025" },
        ],
      },
      {
        group: "Additional",
        icon:  "fas fa-star",
        items: [
          { title: "Youth Empowered Program",          org: "Coca-Cola HBC Egypt",  year: "2025" },
          { title: "AI Robotics Appreciation Certificate", org: "",                 year: "2025" },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------
     LANGUAGES SECTION
     level: proficiency percentage (for the ring display)
  --------------------------------------------------------------- */
  languages: [
    { name: "Arabic",  level: 100, label: "Native",              flag: "🇪🇬" },
    { name: "English", level: 72,  label: "B2 Upper-Intermediate", flag: "🇬🇧" },
  ],

  /* ---------------------------------------------------------------
     CONTACT SECTION
  --------------------------------------------------------------- */
  contact: {
    subtitle: "Have a project in mind, a question, or just want to say hello? I'd love to hear from you.",
    cards: [
      { icon: "fas fa-envelope",   label: "Email",    value: "marthabenyamin10@gmail.com", href: "mailto:marthabenyamin10@gmail.com" },
      { icon: "fab fa-linkedin",   label: "LinkedIn", value: "martha-benyamin",             href: "https://linkedin.com/in/martha-benyamin", target: "_blank" },
      { icon: "fas fa-map-pin",    label: "Location", value: "Asyut, Egypt",                href: null },
      { icon: "fab fa-github",     label: "GitHub",   value: "Marthaben",                   href: "https://github.com/Marthaben", target: "_blank" }
    ],
  },

  /* ---------------------------------------------------------------
     FOOTER
  --------------------------------------------------------------- */
  footer: {
    copy: "Designed & built by Martha Benyamin",
    links: [
      { label: "GitHub",   href: "https://github.com/Marthaben#",                                         icon: "fab fa-github",   target: "_blank" },
      { label: "LinkedIn", href: "https://linkedin.com/in/martha-benyamin",   icon: "fab fa-linkedin", target: "_blank" },
      { label: "Email",    href: "mailto:marthabenyamin10@gmail.com",          icon: "fas fa-envelope" },
    ],
  },

  /* ---------------------------------------------------------------
     NAV LINKS — order controls menu order
  --------------------------------------------------------------- */
  navLinks: [
    { label: "About",          href: "#about"          },
    { label: "Skills",         href: "#skills"         },
    { label: "Projects",       href: "#projects"       },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact",        href: "#contact"        },
  ],

};
