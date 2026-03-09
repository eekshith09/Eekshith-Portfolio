import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/public", express.static("public"));

const profileData = {
  name: "Kandukuri Eekshith Sai",
  headline: "Kandukuri Eekshith Sai",
  subheadline: "AI / Deep Learning Engineer | B.Tech CSE (AI & ML)",
  bio: [
    "AI and Deep Learning enthusiast with hands-on experience in building real-world NLP and multimodal retrieval systems.",
    "Passionate about developing intelligent systems for semantic search, cross-modal retrieval, and automated content understanding."
  ],
  about:
    "I am an AI and Deep Learning enthusiast with hands-on experience in building real-world NLP and multimodal retrieval systems using Transformers, BERT, and CLIP. I have a strong foundation in Machine Learning, Deep Learning, and Information Retrieval. I am passionate about developing intelligent systems for semantic search, cross-modal retrieval, and automated content understanding.",

  education: [
    {
      institution: "NIIT University, Neemrana, Rajasthan",
      degree: "Bachelor of Technology in Computer Science Engineering (AI & ML Specialization)",
      period: "Aug 2023 - Jul 2027",
      details:
        "Relevant Coursework: Machine Learning, Deep Learning, Computer Vision, NLP, Data Structures, DBMS, Operating Systems, Software Engineering."
    },
    {
      institution: "Narayana Junior College, Vijayawada",
      degree: "Class XII",
      period: "2023",
      details: ""
    },
    {
      institution: "Ravindra Bharathi Public School, Vijayawada",
      degree: "Class X",
      period: "2020",
      details: ""
    }
  ],

  activities: [
    "Social Media Club Coordinator of NIIT University",
    "Capture Lead – Sinusoid (Tech Fest), NIIT University",
    "Capture Director – Hult Prize, NIIT University",
    "Marketing Volunteer – Hult Prize, NIIT University",
    "Design Lead – IngeNUity Fest",
    "Marketing Lead – IngeNUity Fest",
    "Volunteer – TEDx NIIT University",
    "Active Member – NU Photography Club",
    "Active Member – NSS NU"
  ],

  experience: [
    {
      company: "Future Interns",
      role: "Machine Learning Intern",
      period: "Jul 2025",
      description:
        "Developed Machine Learning models for churn prediction and sales forecasting using Python and Scikit-learn. Implemented data preprocessing, feature engineering, and model evaluation pipelines."
    },
    {
      company: "Dyizan Academy (Ministry of MSME, Govt. of India)",
      role: "AI/ML Intern",
      period: "2025",
      description:
        "Built NLP models for sentiment analysis using TF-IDF and classification algorithms. Applied Machine Learning techniques including Naive Bayes and Logistic Regression."
    },
    {
      company: "EdiGlobe",
      role: "AI Intern",
      period: "2025",
      description:
        "Developed predictive models using Machine Learning algorithms for real-world datasets. Worked on model training, evaluation, and performance optimization."
    }
  ],

  projects: [
    {
      id: "cross-modal-retrieval",
      title: "R&D Project — Cross-Modal Retrieval System using Deep Learning",
      category: "AI Research / Multimodal AI",
      tech: ["Python", "PyTorch", "CLIP", "Vector Embeddings", "Deep Learning"],
      description:
        "Multimodal AI system aligning images and text in a shared embedding space for semantic search.",
      github: "https://github.com/eekshith09/Cross-Modal-Retrieval"
    },
    {
      id: "customer-support-chatbot",
      title: "Customer Support Chatbot",
      category: "AI / NLP",
      tech: ["Dialogflow", "Telegram API", "Python"],
      description:
        "Automated chatbot handling order tracking, refunds, login issues, and general support.",
      github: "https://github.com/eekshith09/Customer-Support-Chatbot-Telegram"
    },
    {
      id: "moneymitra",
      title: "MoneyMitra – Gamified Digital Financial Literacy Platform",
      category: "Full Stack Web Application",
      tech: ["React", "Node.js", "MongoDB"],
      description:
        "Gamified platform for financial literacy including UPI simulator, income tracking and fraud awareness.",
      github: "https://github.com/eekshith09/MoneyMitra"
    },
    {
      id: "churn-prediction",
      title: "Churn Prediction System",
      category: "Machine Learning",
      tech: ["Python", "Pandas", "Scikit-learn", "XGBoost"],
      description:
        "Predicts telecom customers likely to churn using Logistic Regression, Random Forest, and XGBoost.",
      github: "https://github.com/eekshith09/Churn-Prediction-ML"
    },
    {
      id: "sales-forecasting",
      title: "Sales Forecasting Dashboard",
      category: "Machine Learning / Time Series",
      tech: ["Python", "Facebook Prophet", "Pandas", "Power BI"],
      description:
        "AI-powered sales forecasting dashboard with Prophet model and interactive Power BI visualizations.",
      github: "https://github.com/eekshith09/AI-Sales-Forecasting-Dashboard"
    },
    {
      id: "sentiment-analysis",
      title: "Sentiment Analysis on IMDb Reviews",
      category: "Natural Language Processing",
      tech: ["Python", "NLP", "TF-IDF", "Scikit-learn"],
      description:
        "Classifies movie reviews as positive or negative using NLP and TF-IDF."
    },
    {
      id: "housing-price-prediction",
      title: "Housing Price Prediction",
      category: "Machine Learning",
      tech: ["Python", "Pandas", "Scikit-learn", "Random Forest"],
      description:
        "Regression model predicting housing prices using Random Forest."
    },
    {
      id: "covid-19-forecasting",
      title: "COVID-19 Forecasting",
      category: "Time Series Forecasting",
      tech: ["Python", "ARIMA", "SARIMAX"],
      description:
        "Forecasts COVID-19 case trends using ARIMA and SARIMAX time-series models."
    },
    {
      id: "smart-health-workshop",
      title: "Smart Health Monitoring System (Workshop)",
      category: "IoT + Web",
      tech: ["IoT Sensors", "Embedded Systems", "Web Dashboard"],
      description:
        "IoT system tracking pulse and heart rate with a web dashboard."
    },
    {
      id: "smart-health-synergy",
      title: "Smart Health Monitoring System (Synergy)",
      category: "IoT + Web",
      tech: ["Java", "Web Development", "IoT"],
      description:
        "Java-based extension for real-time health monitoring."
    },
    {
      id: "birthday-website",
      title: "Birthday Website for Mom",
      category: "Web Development",
      tech: ["HTML", "CSS", "JavaScript"],
      description:
        "Interactive birthday celebration website.",
      github: "https://github.com/eekshith09/Birthday-website"
    }
  ],

  skills: {
    programming: ["Python", "SQL", "C", "C++", "Java"],
    ai: ["PyTorch", "TensorFlow", "Scikit-learn", "Transformers", "BERT", "CLIP"],
    domains: ["Deep Learning", "Machine Learning", "NLP", "Computer Vision", "Multimodal Retrieval"],
    tools: ["Git", "GitHub", "Linux", "VS Code"]
  },

  contact: {
    email: "eekshithsai22925@gmail.com",
    phone: "+91-8143249793",
    github: "https://github.com/eekshith09",
    linkedin: "https://www.linkedin.com/in/eekshith-sai-kandukuri-79b50a289/"
  }
};

/* ---------------- API ROUTES ---------------- */

app.get("/api/profile", (req, res) => {
  res.json(profileData);
});

app.get("/api/projects", (req, res) => {
  res.json(profileData.projects);
});

/* ---------------- JARVIS AI ---------------- */

app.post("/api/chat-jarvis", async (req, res) => {
  const { message } = req.body;

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ error: "GEMINI_API_KEY missing." });
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash"
    });

    const result = await model.generateContent(
`You are JARVIS, the AI assistant for Kandukuri Eekshith Sai's portfolio.

You answer questions about his skills, projects, experience and education.

Profile Data:
${JSON.stringify(profileData)}

User Question:
${message}`
    );

    const text = result.response.text();

    res.json({ text });

  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "JARVIS failed." });
  }
});

/* ---------------- VITE DEV SERVER ---------------- */

if (process.env.NODE_ENV !== "production") {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "spa"
  });

  app.use(vite.middlewares);
} else {
  app.use(express.static("dist"));
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});