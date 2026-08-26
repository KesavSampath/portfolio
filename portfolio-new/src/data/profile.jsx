import React from 'react';
import { Mail, FileText, Code2, Cpu, LineChart, Globe } from 'lucide-react';

export const profile = {
  name: "Kesav S G",
  title: "Software Developer",
  email: "kesavsampath0408@gmail.com",
  secondaryEmail: "sgkesav.it2024@citchennai.net",
  github: "https://github.com/KesavSampath",
  linkedin: "https://www.linkedin.com/in/kesav-sampath-7a3a1b328/",
  resume: "/resume.pdf",
  hero: {
    headline: "I build practical software applications and intelligent systems.",
    subheadline: "Information Technology student at Chennai Institute of Technology with hands-on experience in software development, web applications, AI/ML systems, and backend APIs. I focus on building functional applications and continuously strengthening my software engineering skills."
  },
  stats: [
    { label: "CGPA", value: "8.46" },
    { label: "LeetCode Problems", value: "420+" },
    { label: "Featured Projects", value: "2" }
  ],
  about: [
    "I am an Information Technology student at Chennai Institute of Technology, currently pursuing my Bachelor of Technology with a CGPA of 8.46/10. My primary focus is software development, with hands-on experience across web applications, backend APIs, databases, and machine-learning systems.",
    "I have worked with technologies including Python, Java, JavaScript, React, Flask, FastAPI, Scikit-learn, MySQL, MongoDB, and Git/GitHub. My projects range from web development applications to machine-learning and MLOps systems involving APIs, model deployment, testing, monitoring, and CI/CD.",
    "Alongside project development, I actively practice problem solving and have solved more than 420 problems on LeetCode. I am currently focused on strengthening my software engineering fundamentals and preparing for software development internships and placement opportunities."
  ],
  education: {
    institution: "Chennai Institute of Technology",
    degree: "Bachelor of Technology — Information Technology",
    duration: "2024 – 2028",
    cgpa: "8.46 / 10"
  },
  experience: [
    {
      role: "Web Development Intern",
      company: "InternPe",
      duration: "Nov 2025 – Dec 2025",
      responsibilities: [
        "Developed responsive websites using HTML, CSS and JavaScript.",
        "Built interactive pages and forms.",
        "Completed project-based applications including: Calculator, To-do list, E-commerce website, Connect Four.",
        "Debugged and optimized web applications.",
        "Used Git and GitHub for version control."
      ]
    }
  ],
  achievements: {
    hackathon: {
      name: "Code to Cloud '26",
      date: "17 July 2026",
      institution: "Chennai Institute of Technology",
      context: "Department of Information Technology",
      description: "Participated in Code to Cloud '26.",
      certificateLink: "#" // To be added by user
    },
    coding: [
      { platform: "LeetCode", value: "420+", label: "Problems Solved" },
      { platform: "CodeChef", value: "1211", label: "Rating" },
      { platform: "Codeforces", value: "483", label: "Rating" }
    ]
  },
  skills: [
    {
      category: "Programming",
      icon: <Code2 className="w-5 h-5" />,
      items: ["Python", "Java", "C", "C++"]
    },
    {
      category: "Web Development",
      icon: <Globe className="w-5 h-5" />,
      items: ["HTML", "CSS", "JavaScript", "React.js"]
    },
    {
      category: "AI / ML",
      icon: <Cpu className="w-5 h-5" />,
      items: ["Scikit-learn", "Machine Learning", "RAG / LLM applications"]
    },
    {
      category: "Databases",
      icon: <LineChart className="w-5 h-5" />,
      items: ["MySQL", "MongoDB", "DBMS"]
    },
    {
      category: "Tools",
      icon: <FileText className="w-5 h-5" />,
      items: ["Git", "GitHub", "VS Code", "Postman"]
    },
    {
      category: "Networking",
      icon: <Globe className="w-5 h-5" />,
      items: ["Cisco Packet Tracer"]
    }
  ],
  certifications: [
    "Udemy — Web Development",
    "MongoDB — Basics for Students",
    "EduSkills — IoT Cloud Engineer",
    "ServiceNow — AI Essentials",
    "Cisco — Introduction to IoT",
    "Cisco — Introduction to Cyber Security",
    "Cisco — Introduction to C++",
    "Cisco — Introduction to Modern AI"
  ],
  projects: [
    {
      id: "ai-malware-detection",
      title: "AI-Based Malware Detection System",
      shortDescription: "A machine-learning-based static analysis system that classifies Windows PE files as malicious or benign.",
      github: "https://github.com/KesavSampath/AI-Malware-Detection",
      technologies: ["Python", "Scikit-learn", "Random Forest", "Flask", "React", "PE Analysis"],
      features: [
        "PE feature extraction",
        "Section analysis",
        "Entropy analysis",
        "DLL/import analysis",
        "Random Forest classification",
        "Flask API",
        "React interface",
        "File scanning workflow"
      ],
      architecture: [
        "PE File",
        "Feature Extraction",
        "Feature Processing",
        "Random Forest",
        "Prediction",
        "Flask API",
        "React UI"
      ],
      limitations: "The prototype reports approximately 99% accuracy on its synthetic/dummy dataset. Do not assume 99% real-world accuracy."
    },
    {
      id: "student-performance-mlops",
      title: "Student Performance Prediction — MLOps",
      shortDescription: "An end-to-end MLOps pipeline predicting student final exam scores demonstrating system-level engineering.",
      github: "https://github.com/KesavSampath",
      technologies: ["Python", "Scikit-learn", "Pandera", "DVC", "MLflow", "SHAP", "FastAPI", "Streamlit", "Prometheus", "Docker", "GitHub Actions", "Pytest"],
      features: [
        "Data validation",
        "Versioning",
        "Experiment tracking",
        "Explainability",
        "API serving",
        "Monitoring",
        "Containerization",
        "Testing",
        "CI/CD"
      ],
      architecture: [
        "Synthetic Dataset",
        "Pandera Validation",
        "DVC",
        "Scikit-learn Pipeline",
        "Model Training",
        "MLflow",
        "Model Evaluation",
        "SHAP",
        "FastAPI",
        "Streamlit",
        "Prometheus",
        "Docker",
        "GitHub Actions"
      ],
      results: [
        "Linear Regression R² ≈ 0.84",
        "Random Forest R² ≈ 0.89"
      ],
      limitations: "The project uses synthetic student data. Random Forest is the selected model. These results do not reflect real-world educational prediction accuracy."
    }
  ]
};
