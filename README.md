<div align="center">

<h1>♿ Smart Event Access</h1>

<p>
  <strong>An AI-powered, accessibility-focused event management platform enabling people with disabilities to discover, book, and attend events seamlessly.</strong>
</p>

<p>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white" alt="Flask" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/scikit--learn-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white" alt="Scikit-learn" />
</p>

<p>
  <img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square" alt="MIT License" />
  <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen.svg?style=flat-square" alt="PRs Welcome" />
  <img src="https://img.shields.io/badge/Status-Active-success.svg?style=flat-square" alt="Status" />
  <img src="https://img.shields.io/badge/Final%20Year%20Project-2024-orange.svg?style=flat-square" alt="Final Year Project" />
</p>

<p>
  <a href="#-demo">View Demo</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-installation">Installation</a> ·
  <a href="#-api-architecture">API Docs</a> ·
  <a href="#-contributing">Contribute</a>
</p>

</div>

---

## 📋 Table of Contents

- [Problem Statement](#-problem-statement)
- [Key Objectives](#-key-objectives)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [ML Recommendation Engine](#-ml-recommendation-engine)
- [Architecture](#-api-architecture)
- [Folder Structure](#-folder-structure)
- [Database Schema](#-database-schema)
- [Screenshots](#-screenshots)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [Future Enhancements](#-future-enhancements)
- [Learning Outcomes](#-learning-outcomes)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## 🚨 Problem Statement

People with disabilities frequently encounter barriers when trying to attend public events:

- **Limited accessibility information** — event listings rarely detail wheelchair ramps, audio loops, or sign language interpretation.
- **No personalised recommendations** — generic platforms don't account for individual accessibility needs.
- **Inadequate volunteer assistance** — coordination between attendees and event helpers is largely manual and inefficient.
- **Poor communication** — accessibility facilities are often undisclosed or difficult to discover.

**Smart Event Access** resolves these gaps by delivering an intelligent, inclusive platform that recommends events tailored to each user's accessibility profile, simplifies booking, and improves the end-to-end event experience for attendees with disabilities.

---

## 🎯 Key Objectives

| # | Objective |
|---|-----------|
| 1 | Build an inclusive, accessibility-first event booking platform |
| 2 | Recommend accessible events using a Machine Learning engine |
| 3 | Improve accessibility awareness for event organisers and attendees |
| 4 | Enable secure event booking with JWT-protected APIs |
| 5 | Equip organisers with analytics and feedback dashboards |
| 6 | Deliver a seamless UX designed around accessibility standards |

---

## 🛠 Tech Stack

<details>
<summary><strong>Click to expand full tech stack</strong></summary>

### Frontend
| Technology | Purpose |
|---|---|
| React.js | UI framework for building the SPA |
| CSS | Custom styling and responsive design |
| Axios | HTTP client for API communication |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | RESTful API framework |

### Database
| Technology | Purpose |
|---|---|
| MongoDB | NoSQL document database |
| Mongoose | ODM for schema modelling |

### Machine Learning
| Technology | Purpose |
|---|---|
| Python | Core ML language |
| Flask | Microservice API wrapper |
| Scikit-learn | Cosine similarity & ML algorithms |
| NumPy | Numerical computation |
| Pandas | Data manipulation |

### Security & DevOps
| Technology | Purpose |
|---|---|
| JWT | Stateless authentication tokens |
| Git & GitHub | Version control |
| Postman | API testing and documentation |

</details>

---

## ✨ Features

<details>
<summary><strong>👤 User Module</strong></summary>

- ✅ User Registration & Login
- ✅ JWT-based Authentication
- ✅ User Profile Management
- ✅ Accessibility Preference Selection (wheelchair, audio, sign language, volunteer)

</details>

<details>
<summary><strong>🗓 Event Module</strong></summary>

- ✅ Browse All Events
- ✅ Search Events by keyword
- ✅ Filter by accessibility type and category
- ✅ Event Details Page
- ✅ Multiple Event Categories

</details>

<details>
<summary><strong>🎟 Booking Module</strong></summary>

- ✅ Secure Event Booking
- ✅ Booking History View
- ✅ Digital Ticket Generation

</details>

<details>
<summary><strong>♿ Accessibility Features</strong></summary>

- ✅ Wheelchair Accessible Event tagging
- ✅ Audio Assistance support indicators
- ✅ Sign Language Interpretation availability
- ✅ Volunteer Assistance coordination

</details>

<details>
<summary><strong>🤖 ML Recommendation Module</strong></summary>

- ✅ Personalised event recommendations based on accessibility preferences
- ✅ Cosine Similarity-powered matching engine
- ✅ Real-time recommendations via Flask microservice

</details>

<details>
<summary><strong>💬 Feedback Module</strong></summary>

- ✅ Post-event feedback submission
- ✅ Sentiment Analysis (Positive / Neutral / Negative)
- ✅ Feedback visible to event organizers

</details>

<details>
<summary><strong>🛡 Admin Module</strong></summary>

- ✅ Manage Events (CRUD)
- ✅ Manage Users
- ✅ View All Bookings
- ✅ Analytics Dashboard
- ✅ Feedback Monitoring

</details>

---

## 🤖 ML Recommendation Engine

The recommendation system uses **Cosine Similarity** to match users to events based on their accessibility preferences.

### How It Works

Each **user** and each **event** is represented as a feature vector across four accessibility dimensions:

| Feature | User Profile | Event Profile |
|---|---|---|
| Wheelchair Access | 0 or 1 | 0 or 1 |
| Volunteer Support | 0 or 1 | 0 or 1 |
| Audio Assistance | 0 or 1 | 0 or 1 |
| Sign Language Support | 0 or 1 | 0 or 1 |

The engine computes the cosine similarity between the user vector and every event vector, ranking events by similarity score and returning the top matches.

### Recommendation Workflow

```mermaid
flowchart TD
    A[👤 User logs in] --> B[Load Accessibility Preferences]
    B --> C[Build User Feature Vector]
    C --> D[Send vector to Flask ML Service]
    D --> E[Load Event Feature Vectors from MongoDB]
    E --> F[Compute Cosine Similarity Scores]
    F --> G[Rank Events by Score]
    G --> H[Return Top-N Recommended Events]
    H --> I[Display on React Dashboard]
```

### Sentiment Analysis Workflow

```mermaid
flowchart LR
    A[User submits feedback] --> B[Text sent to Flask Service]
    B --> C[Pre-process text]
    C --> D[Classify with ML Model]
    D --> E{Sentiment}
    E -->|Score > 0.6| F[🟢 Positive]
    E -->|Score 0.4–0.6| G[🟡 Neutral]
    E -->|Score < 0.4| H[🔴 Negative]
    F & G & H --> I[Store result in MongoDB]
    I --> J[Display on Admin Dashboard]
```

---

## 🏗 API Architecture

The platform follows a **microservices-inspired, layered architecture** with the React frontend, Express backend, MongoDB database, and Python Flask ML service each operating as distinct layers.

```mermaid
graph TD
    subgraph Client Layer
        A[⚛️ React Frontend<br/>Port: 3000]
    end

    subgraph API Layer
        B[🟢 Express.js Backend<br/>Port: 5000]
    end

    subgraph Database Layer
        C[(🍃 MongoDB<br/>Port: 27017)]
    end

    subgraph ML Layer
        D[🐍 Flask ML Service<br/>Port: 5001]
    end

    A -- REST API / Axios --> B
    B -- Mongoose ODM --> C
    B -- HTTP Request --> D
    D -- Similarity Scores --> B
    B -- JSON Response --> A
```

### API Communication Flow

```mermaid
sequenceDiagram
    participant U as 👤 User
    participant R as ⚛️ React
    participant E as 🟢 Express
    participant M as 🍃 MongoDB
    participant F as 🐍 Flask ML

    U->>R: Open Recommendations Page
    R->>E: GET /api/recommendations
    E->>M: Fetch User Preferences
    M-->>E: User Preference Vector
    E->>F: POST /recommend { preferences }
    F-->>E: Ranked Event IDs + Scores
    E->>M: Fetch Event Details
    M-->>E: Event Documents
    E-->>R: JSON Response
    R-->>U: Render Recommended Events
```

---

## 📁 Folder Structure

```
smart-event-access/
│
├── client/                          # ⚛️ React Frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── assets/                  # Images, icons
│       ├── components/              # Reusable UI components
│       │   ├── Navbar.jsx
│       │   ├── EventCard.jsx
│       │   └── AccessibilityBadge.jsx
│       ├── pages/                   # Route-level pages
│       │   ├── Home.jsx
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Events.jsx
│       │   ├── EventDetail.jsx
│       │   ├── Recommendations.jsx
│       │   ├── Bookings.jsx
│       │   ├── Feedback.jsx
│       │   └── AdminDashboard.jsx
│       ├── context/                 # React Context (Auth, User)
│       ├── services/                # Axios API calls
│       ├── App.jsx
│       └── index.js
│
├── server/                          # 🟢 Express.js Backend
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── controllers/                 # Business logic
│   │   ├── authController.js
│   │   ├── eventController.js
│   │   ├── bookingController.js
│   │   └── feedbackController.js
│   ├── middleware/
│   │   └── authMiddleware.js        # JWT verification
│   ├── models/                      # Mongoose schemas
│   │   ├── User.js
│   │   ├── Event.js
│   │   ├── Booking.js
│   │   ├── Feedback.js
│   │   └── Volunteer.js
│   ├── routes/                      # Express route definitions
│   │   ├── authRoutes.js
│   │   ├── eventRoutes.js
│   │   ├── bookingRoutes.js
│   │   └── feedbackRoutes.js
│   ├── .env
│   └── server.js
│
├── ml-service/                      # 🐍 Python Flask ML
│   ├── app.py                       # Flask entry point
│   ├── recommender.py               # Cosine similarity engine
│   ├── sentiment.py                 # Feedback sentiment analysis
│   ├── utils.py                     # Helper functions
│   └── requirements.txt
│
└── README.md
```

---

## 🗄 Database Schema

<details>
<summary><strong>👤 Users Collection</strong></summary>

Stores registered user accounts and their accessibility preferences.

```json
{
  "_id": "ObjectId",
  "name": "string",
  "email": "string (unique)",
  "password": "string (hashed)",
  "role": "user | admin",
  "accessibilityPreferences": {
    "wheelchairAccess": "boolean",
    "audioAssistance": "boolean",
    "signLanguage": "boolean",
    "volunteerSupport": "boolean"
  },
  "createdAt": "Date"
}
```
</details>

<details>
<summary><strong>🗓 Events Collection</strong></summary>

Stores event details including the accessibility feature vector used by the ML engine.

```json
{
  "_id": "ObjectId",
  "title": "string",
  "description": "string",
  "category": "string",
  "date": "Date",
  "location": "string",
  "organizer": "ObjectId → Users",
  "accessibilityFeatures": {
    "wheelchairAccess": "boolean",
    "audioAssistance": "boolean",
    "signLanguage": "boolean",
    "volunteerSupport": "boolean"
  },
  "capacity": "number",
  "createdAt": "Date"
}
```
</details>

<details>
<summary><strong>🎟 Bookings Collection</strong></summary>

Records all event bookings with generated ticket references.

```json
{
  "_id": "ObjectId",
  "user": "ObjectId → Users",
  "event": "ObjectId → Events",
  "ticketId": "string (unique)",
  "status": "confirmed | cancelled",
  "bookedAt": "Date"
}
```
</details>

<details>
<summary><strong>💬 Feedbacks Collection</strong></summary>

Stores post-event user feedback along with ML-generated sentiment classification.

```json
{
  "_id": "ObjectId",
  "user": "ObjectId → Users",
  "event": "ObjectId → Events",
  "review": "string",
  "rating": "number (1–5)",
  "sentiment": "positive | neutral | negative",
  "createdAt": "Date"
}
```
</details>

<details>
<summary><strong>🙋 Volunteers Collection</strong></summary>

Manages volunteer profiles and their event assignments.

```json
{
  "_id": "ObjectId",
  "name": "string",
  "email": "string",
  "skills": ["string"],
  "assignedEvent": "ObjectId → Events",
  "availability": "boolean",
  "createdAt": "Date"
}
```
</details>

---

## ⚙️ Installation

### Prerequisites

Ensure you have the following installed:

- Node.js ≥ 18.x
- Python ≥ 3.9
- MongoDB (running locally or a MongoDB Atlas URI)
- Git

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/smart-event-access.git
cd smart-event-access
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 4. Install ML Service Dependencies

```bash
cd ../ml-service
pip install -r requirements.txt
```

### 5. Configure Environment Variables

```bash
# In the server/ directory, create a .env file
cp server/.env.example server/.env
# Then fill in your values (see Environment Variables section)
```

### 6. Start MongoDB

```bash
# If running locally:
mongod

# Or use your MongoDB Atlas URI in .env (no local start needed)
```

### 7. Run the Backend Server

```bash
cd server
npm run dev
# Server starts on http://localhost:5000
```

### 8. Run the Flask ML Service

```bash
cd ml-service
python app.py
# ML service starts on http://localhost:5001
```

### 9. Run the React Frontend

```bash
cd client
npm start
# App opens on http://localhost:3000
```

> ✅ **All three services must be running simultaneously** for full functionality.

---

## 🔐 Environment Variables

Create a `.env` file inside the `server/` directory using the template below:

```env
# Server
PORT=5000

# Database
MONGO_URI=mongodb://localhost:27017/smart-event-access

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here

# ML Microservice
ML_SERVER_URL=http://localhost:5001
```

> ⚠️ Never commit your `.env` file. It is listed in `.gitignore` by default.

---

## 🚀 Future Enhancements

| Enhancement | Description |
|---|---|
| 🤖 AI Chatbot | In-app assistant to help users find accessible events |
| 🎙 Voice Navigation | Hands-free browsing for motor-impaired users |
| 📍 Live Location Tracking | Real-time navigation to event venues |
| 📱 Mobile Application | Native iOS and Android app |
| 🔲 QR Code Verification | Digital ticket check-in at events |
| 🔔 Real-time Notifications | Push alerts for booking confirmations and reminders |
| 🧠 Deep Learning Recommender | Upgrade from cosine similarity to neural collaborative filtering |
| ☁️ Cloud Deployment | AWS / GCP / Heroku production deployment with CI/CD |

---

## 📚 Learning Outcomes

Through the development of Smart Event Access, the following skills and concepts were applied and deepened:

- **Full-Stack Development** — End-to-end MERN stack application architecture
- **RESTful API Design** — Structured, resource-based API endpoints with Express.js
- **JWT Authentication** — Stateless, token-based user authentication and route protection
- **MongoDB & Mongoose** — NoSQL schema design and document modelling
- **Machine Learning Integration** — Bridging a Python ML service with a Node.js backend
- **Recommendation Systems** — Cosine similarity-based personalised content matching
- **NLP / Sentiment Analysis** — Classifying free-text feedback using ML models
- **Flask Microservices** — Building and consuming a Python REST API
- **Accessibility-First Design** — Designing software with disability inclusion as a core requirement
- **Software Engineering Practices** — Git workflows, modular code structure, and environment management

---

## 🤝 Contributing

Contributions are welcome and appreciated! Here's how to get started:

### Steps

1. **Fork** the repository
2. **Create** a new feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make** your changes with clear, descriptive commits:
   ```bash
   git commit -m "feat: add voice navigation support"
   ```
4. **Push** your branch:
   ```bash
   git push origin feature/your-feature-name
   ```
5. **Open** a Pull Request against `main` and describe your changes

### Guidelines

- Follow existing code structure and naming conventions
- Write clear commit messages (use [Conventional Commits](https://www.conventionalcommits.org/))
- Ensure all features are tested before submitting a PR
- For major changes, open an issue first to discuss the approach
- Be respectful and inclusive in all interactions

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2024 [Aditya Jadhav]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software...
```

See the full [LICENSE](./LICENSE) file for details.

---

## 👨‍💻 Author

<div align="center">

<img src="https://via.placeholder.com/100" width="100" style="border-radius:50%" alt="Author Avatar" />

### Aditya Jadhav

*Final Year Computer Science Student | Full Stack Developer | ML Enthusiast*

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/your-username)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/your-profile)
[![Portfolio](https://img.shields.io/badge/Portfolio-FF5722?style=for-the-badge&logo=google-chrome&logoColor=white)](https://your-portfolio.com)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:your.email@example.com)

</div>

---

<div align="center">

**If you found this project useful, please consider giving it a ⭐ — it means a lot!**

Made with ❤️ and a commitment to digital accessibility.

</div>
