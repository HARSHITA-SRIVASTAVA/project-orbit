import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: 1,
    slug: "preptracker",
    title: "PrepTracker",
    subtitle: "MERN-Based Interview Preparation Platform",
    description:
      "A full-stack platform for tracking coding progress, organizing revision schedules, and visualizing preparation analytics.",
    overview:
      "PrepTracker is a full-stack MERN interview preparation platform that helps developers organize coding problems, track progress, maintain revision schedules, and build consistent problem-solving habits.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt",
      "Recharts",
      "Tailwind CSS",
      "Axios",
      "Vercel",
      "Render",
      "MongoDB Atlas",
    ],
    category: "Full Stack",
    status: "Completed",
    featured: true,
    problem:
      "Coding interview preparation often involves solving hundreds of problems across topics like arrays, dynamic programming, graphs, trees, and greedy algorithms. Tracking progress manually through spreadsheets becomes inefficient and makes it difficult to identify weak areas, maintain revision schedules, and stay consistent.",
    solution:
      "Built a centralized MERN platform with authentication, problem tracking, analytics, revision management, and smart recommendations to help users manage their DSA preparation journey more effectively.",
    features: [
      "JWT-based authentication with protected routes",
      "Problem tracking with status updates, search, filtering, and difficulty categorization",
      "Analytics dashboard showing progress metrics, streaks, solved vs unsolved breakdown, and performance insights",
      "Revision center for reviewing previously solved problems and identifying overdue problems",
      "Smart recommendations to encourage balanced practice and improve weak areas",
      "Interactive progress visualization using Recharts",
      "Cloud deployment with Vercel, Render, and MongoDB Atlas",
    ],
    challenges: [
      "Managing authentication and protected routes across multiple pages",
      "Transforming raw problem tracking data into meaningful analytics charts",
      "Designing date-based revision tracking logic for long-term retention",
      "Maintaining UI consistency as dashboard pages increased",
      "Handling deployment across separate frontend and backend services",
    ],
    learnings: [
      "Full-stack MERN application development",
      "REST API design and backend MVC structure",
      "JWT authentication and protected route handling",
      "MongoDB data modeling with Mongoose",
      "Dashboard UI design and data visualization with Recharts",
      "Cloud deployment workflow using GitHub, Vercel, Render, and MongoDB Atlas",
    ],
    architecture: [
      "User interacts with the React frontend",
      "React Router handles page navigation",
      "Axios sends requests to the Express backend",
      "Express routes forward requests to controllers",
      "JWT middleware protects authenticated routes",
      "Controllers execute business logic",
      "MongoDB stores users, problems, tracking data, and activity history",
      "Analytics and recommendation logic generate preparation insights",
    ],
    deployment: {
      frontend: "Vercel",
      backend: "Render",
      database: "MongoDB Atlas",
      note:
        "The backend is hosted on Render's free tier, so the first request after inactivity may take 20–30 seconds due to cold start.",
    },
    futureEnhancements: [
      "Dark mode",
      "Export progress reports",
      "Contest tracking",
      "LeetCode API integration",
      "Weekly email reports",
      "Topic-wise learning paths",
      "AI-powered revision suggestions",
      "Spaced repetition system",
    ],
    screenshots: [
      {
        title: "Landing Page",
        src: "/projects/preptracker/landing-page.png",
      },
      {
        title: "Dashboard Overview",
        src: "/projects/preptracker/dashboard.png",
      },
      {
        title: "Problem Tracking",
        src: "/projects/preptracker/problem-tracking.png",
      },
      {
        title: "Revision Center",
        src: "/projects/preptracker/revision-center.png",
      },
      {
        title: "Analytics Page",
        src: "/projects/preptracker/analytics.png",
      },
    ],
    demoVideo: "https://youtu.be/8R4NLIKPTWI",
    githubUrl:
      "https://github.com/HARSHITA-SRIVASTAVA/InterviewPrepPlatform_Project",
    liveUrl: "https://interview-prep-platform-project.vercel.app",
  },
  {
    id: 2,
    slug: "emotion-sentiment-analysis",
    title: "Emotion & Sentiment Analysis",
    subtitle: "Flask-Based Mental Health Risk Analysis API",
    description:
      "A Flask backend that combines NLP-based emotion detection and machine learning-based questionnaire analysis to generate mental health risk levels and recommendations.",
    overview:
      "This academic team project analyzes user mental health signals using both text input and questionnaire data. It combines emotion detection, stress/risk prediction, hybrid logic, and a recommendation system through a REST API.",
    technologies: [
      "Python",
      "Flask",
      "NLP",
      "Machine Learning",
      "Transformer Model",
      "REST API",
      "Scikit-learn",
    ],
    category: "Machine Learning",
    status: "Completed",
    featured: true,
    problem:
      "Student mental health signals can appear in both written text and questionnaire responses. Analyzing only one source may miss important patterns, making it difficult to estimate stress or risk accurately.",
    solution:
      "Built a Flask-based REST API that analyzes text using emotion detection, evaluates questionnaire responses using a machine learning model, combines both outputs through hybrid logic, and returns a final risk level with recommendations.",
    features: [
      "Emotion detection from text input",
      "Stress and risk prediction using questionnaire data",
      "Hybrid intelligence combining emotion and risk score",
      "Recommendation system based on final risk level",
      "REST API endpoint for frontend integration",
      "Robust error handling for invalid inputs",
    ],
    challenges: [
      "Combining NLP output with structured questionnaire-based prediction",
      "Handling invalid or incomplete API inputs gracefully",
      "Structuring the backend for model loading and prediction flow",
      "Working in a team-based academic project environment",
    ],
    learnings: [
      "Flask REST API development",
      "NLP and emotion detection workflow",
      "Machine learning model integration",
      "Hybrid decision logic",
      "API testing and backend error handling",
    ],
    architecture: [
      "User sends text and questionnaire data",
      "Flask API receives POST request at /predict",
      "Text input is processed by emotion detection model",
      "Questionnaire data is processed by ML risk model",
      "Hybrid logic combines emotion and risk score",
      "Final risk level and recommendation are returned as JSON",
    ],
    deployment: {
      note:
        "The project was tested locally using Flask development server. Datasets are managed locally and are not included in the repository.",
    },
    futureEnhancements: [
      "Chatbot integration",
      "Multi-language support",
      "Real-time monitoring system",
      "Deployment on AWS or GCP",
      "Advanced dashboard",
    ],
    screenshots: [
      {
        title: "Project Structure",
        src: "/projects/emotion-analysis/project-structure.png",
        description:
          "Add screenshot here: public/projects/emotion-analysis/project-structure.png",
      },
      {
        title: "API Testing",
        src: "/projects/emotion-analysis/api-testing.png",
        description:
          "Add screenshot here: public/projects/emotion-analysis/api-testing.png",
      },
      {
        title: "Invalid Input Handling",
        src: "/projects/emotion-analysis/error-handling.png",
        description:
          "Add screenshot here: public/projects/emotion-analysis/error-handling.png",
      },
    ],
    githubUrl: "https://github.com/HARSHITA-SRIVASTAVA/Major-Project-",
  },
  {
    id: 3,
    slug: "whatsapp-bot-backend",
    title: "WhatsApp Bot Backend",
    subtitle: "Spring Boot Webhook Simulation",
    description:
      "A Java Spring Boot backend simulation that accepts WhatsApp-style message events, logs incoming requests, and responds with predefined replies.",
    overview:
      "This assignment project simulates a simple WhatsApp chatbot backend using Java and Spring Boot. It exposes a webhook endpoint that receives JSON messages, logs incoming requests, and returns predefined automated responses.",
    technologies: ["Java", "Spring Boot", "Maven", "REST API", "Postman"],
    category: "Backend",
    status: "Completed",
    featured: false,
    problem:
      "Backend systems often need to receive external events through webhook endpoints and respond with structured outputs. This assignment focused on simulating that request-response flow.",
    solution:
      "Built a Spring Boot REST API endpoint at /webhook that accepts WhatsApp-style JSON messages and returns predefined replies such as Hi → Hello, Bye → Goodbye, and fallback responses for unsupported messages.",
    features: [
      "POST /webhook endpoint",
      "JSON request handling",
      "Predefined automated replies",
      "Incoming message logging",
      "Postman-based API testing",
    ],
    challenges: [
      "Designing a clean REST endpoint",
      "Handling JSON request payloads",
      "Testing request-response flow using Postman",
      "Understanding deployment limitations for Spring Boot projects",
    ],
    learnings: [
      "Spring Boot REST API basics",
      "Webhook request-response flow",
      "Maven project structure",
      "Local backend testing with Postman",
      "Basic chatbot simulation logic",
    ],
    architecture: [
      "User sends JSON message through Postman",
      "POST request reaches /webhook endpoint",
      "Spring Boot controller reads message payload",
      "Message is logged",
      "Predefined response is returned based on message content",
    ],
    deployment: {
      note:
        "The project was tested locally. Deployment attempts were made on Render and Railway but faced environment-related issues.",
    },
    futureEnhancements: [
      "Add real WhatsApp Business API integration",
      "Store chat logs in a database",
      "Add more intent-based responses",
      "Deploy backend on a stable cloud service",
    ],
    screenshots: [
      {
        title: "Postman Test",
        src: "/projects/whatsapp-bot/postman-test.png",
        description:
          "Add screenshot here: public/projects/whatsapp-bot/postman-test.png",
      },
    ],
    demoVideo:
      "https://drive.google.com/file/d/1yEs_pG5GmButfHzlI-lGFCsWYnyeVRTv/view?usp=sharing",
    githubUrl: "https://github.com/HARSHITA-SRIVASTAVA/WhatsApp-bot-Assignment",
  },
];