const courses = [
  // ==========================
  // DATA & AI
  // ==========================

  
  {
    id: "BTI-01",
    category: "Software",
    title: "Python Full Stack",
    duration: "5 Months",
    outcome: "Python Developer",
    salary: "₹6–12 LPA",
  },

  {
    id: "BTI-02",
    category: "Data & AI",
    title: "Data Analytics with AI",
    duration: "3 Months",
    outcome: "Data Analyst",
    salary: "₹6–12 LPA",
  },

  {
    id: "BTI-03",
    category: "Data & AI",
    title: "Data Science",
    duration: "3 Months",
    outcome: "Data Scientist",
    salary: "₹8–18 LPA",
  },

  {
    id: "BTI-04",
    category: "Data & AI",
    title: "Generative AI & LLM Engineering",
    duration: "3 Months",
    outcome: "AI Engineer",
    salary: "₹12–25 LPA",
  },

  {
    id: "BTI-05",
    category: "Data & AI",
    title: "Machine Learning",
    duration: "5 Months",
    outcome: "ML Engineer",
    salary: "₹8–15 LPA",
  },

  {
    id: "BTI-06",
    category: "Data & AI",
    title: "AI Product Development",
    duration: "5 Months",
    outcome: "AI Developer",
    salary: "₹10–20 LPA",
  },

  {
    id: "BTI-07",
    category: "Data & AI",
    title: "Business Analytics",
    duration: "3 Months",
    outcome: "Business Analyst",
    salary: "₹6–14 LPA",
  },

  // ==========================
  // SOFTWARE
  // ==========================

  {
    id: "BTI-08",
    category: "Software",
    title: "Full Stack Java",
    duration: "5 Months",
    outcome: "Java Developer",
    salary: "₹5–12 LPA",
  },

  {
    id: "BTI-09",
    category: "Software",
    title: "Full Stack MERN",
    duration: "5 Months",
    outcome: "Full Stack Developer",
    salary: "₹6–14 LPA",
  },

  {
    id: "BTI-10",
    category: "Software",
    title: "React Development",
    duration: "3 Months",
    outcome: "React Developer",
    salary: "₹5–10 LPA",
  },


  {
    id: "BTI-11",
    category: "Software",
    title: "Java Programming",
    duration: "3 Months",
    outcome: "Java Developer",
    salary: "₹4–8 LPA",
  },

  {
    id: "BTI-12",
    category: "Software",
    title: "C# .NET Development",
    duration: "5 Months",
    outcome: ".NET Developer",
    salary: "₹6–12 LPA",
  },

  // ==========================
  // CLOUD
  // ==========================

  {
    id: "BTI-13",
    category: "Cloud",
    title: "AWS Cloud Practitioner",
    duration: "3 Months",
    outcome: "Cloud Associate",
    salary: "₹5–10 LPA",
  },

  {
    id: "BTI-14",
    category: "Cloud",
    title: "AWS Solutions Architect",
    duration: "6 Months",
    outcome: "Cloud Architect",
    salary: "₹10–25 LPA",
  },

  {
    id: "BTI-15",
    category: "Cloud",
    title: "Microsoft Azure Administrator",
    duration: "6 Months",
    outcome: "Azure Engineer",
    salary: "₹7–15 LPA",
  },

  {
    id: "BTI-16",
    category: "Cloud",
    title: "Google Cloud Engineer",
    duration: "6 Months",
    outcome: "Cloud Engineer",
    salary: "₹8–16 LPA",
  },

  {
    id: "BTI-17",
    category: "Cloud",
    title: "Docker & Kubernetes",
    duration: "5 Months",
    outcome: "Platform Engineer",
    salary: "₹8–18 LPA",
  },

  {
    id: "BTI-18",
    category: "Cloud",
    title: "DevOps Engineering",
    duration: "3 Months",
    outcome: "DevOps Engineer",
    salary: "₹8–20 LPA",
  },

  // ==========================
  // SECURITY
  // ==========================

  {
    id: "BTI-19",
    category: "Security",
    title: "Cyber Security",
    duration: "5 Months",
    outcome: "Security Analyst",
    salary: "₹6–15 LPA",
  },

  // {
  //   id: "BTI-20",
  //   category: "Security",
  //   title: "Ethical Hacking",
  //   duration: "6 Months",
  //   outcome: "Ethical Hacker",
  //   salary: "₹7–18 LPA",
  // },

  // {
  //   id: "BTI-21",
  //   category: "Security",
  //   title: "SOC Analyst",
  //   duration: "5 Months",
  //   outcome: "SOC Analyst",
  //   salary: "₹5–12 LPA",
  // },

  // {
  //   id: "BTI-22",
  //   category: "Security",
  //   title: "Penetration Testing",
  //   duration: "6 Months",
  //   outcome: "Pen Tester",
  //   salary: "₹8–18 LPA",
  // },

  {
    id: "BTI-23",
    category: "Security",
    title: "Network Security",
    duration: "3 Months",
    outcome: "Security Engineer",
    salary: "₹6–12 LPA",
  },

  // {
  //   id: "BTI-24",
  //   category: "Security",
  //   title: "CEH Certification",
  //   duration: "4 Months",
  //   outcome: "Cyber Security Engineer",
  //   salary: "₹7–15 LPA",
  // },

  // ==========================
  // EMERGING
  // ==========================

  // {
  //   id: "BTI-25",
  //   category: "Emerging",
  //   title: "Blockchain Development",
  //   duration: "7 Months",
  //   outcome: "Blockchain Developer",
  //   salary: "₹8–18 LPA",
  // },

  // {
  //   id: "BTI-26",
  //   category: "Emerging",
  //   title: "Prompt Engineering",
  //   duration: "2 Months",
  //   outcome: "AI Prompt Engineer",
  //   salary: "₹6–14 LPA",
  // },

  // {
  //   id: "BTI-27",
  //   category: "Emerging",
  //   title: "IoT Development",
  //   duration: "6 Months",
  //   outcome: "IoT Engineer",
  //   salary: "₹6–12 LPA",
  // },

  // {
  //   id: "BTI-28",
  //   category: "Emerging",
  //   title: "AR / VR Development",
  //   duration: "7 Months",
  //   outcome: "XR Developer",
  //   salary: "₹8–16 LPA",
  // },

  // {
  //   id: "BTI-29",
  //   category: "Emerging",
  //   title: "Robotics with AI",
  //   duration: "8 Months",
  //   outcome: "Robotics Engineer",
  //   salary: "₹10–18 LPA",
  // },

  // {
  //   id: "BTI-30",
  //   category: "Emerging",
  //   title: "Quantum Computing Basics",
  //   duration: "4 Months",
  //   outcome: "Research Associate",
  //   salary: "₹8–16 LPA",
  // },

  // ==========================
  // LANGUAGE
  // ==========================

  {
    id: "BTI-31",
    category: "Language",
    title: "Spoken English",
    duration: "2 Months",
    outcome: "Professional Communication",
    salary: "-",
  },

  {
    id: "BTI-32",
    category: "Language",
    title: "Business English",
    duration: "3 Months",
    outcome: "Corporate Communication",
    salary: "-",
  },

  {
    id: "BTI-33",
    category: "Language",
    title: "German A1",
    duration: "4 Months",
    outcome: "German Language",
    salary: "-",
  },

  // ==========================
  // CAREER
  // ==========================

  {
    id: "BTI-34",
    category: "Career",
    title: "Resume Building",
    duration: "2 Weeks",
    outcome: "Professional Resume",
    salary: "-",
  },

  {
    id: "BTI-35",
    category: "Career",
    title: "Mock Interview Preparation",
    duration: "1 Month",
    outcome: "Interview Ready",
    salary: "-",
  },

  {
    id: "BTI-36",
    category: "Career",
    title: "Placement Preparation",
    duration: "2 Months",
    outcome: "Career Ready",
    salary: "-",
  },
];

export default courses;