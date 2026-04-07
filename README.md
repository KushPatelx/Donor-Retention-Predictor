# 🕊️Donor Retention & Prediction System

An AI Mini Project demonstrating a complete **Microservices Architecture** integrating a MERN-stack environment with a Python Machine Learning Engine.

---

## 📌 Project Overview

The **Donor-Retention-Predictor** is an intelligent dashboard designed for NGOs to predict donor retention.

Instead of randomly targeting previous donors, NGOs can use this AI-powered system to identify which donors have the highest probability of donating again based on their:
- Demographics  
- Donation frequency  
- Intent  

The core ML model is trained on **100,000 simulated real-world records** using a **Random Forest Classifier**, capturing complex human behaviors such as tax-saving intent, age brackets, and charity frequency.

---

## 🚀 Features

- 🎨 **Modern UI**: Clean and responsive React (Vite) frontend for logging donations  
- 🧩 **Microservices Architecture**: Independent Node.js backend and Python Flask AI engine  
- 🤖 **AI Prediction**: Real-time percentage confidence scores for donor return probability  
- 📊 **Smart Admin Dashboard**: Full-screen data table for targeted email campaigns  

---

## 🛠️ Tech Stack

| Layer        | Technology Used |
|-------------|----------------|
| Frontend    | React.js (Vite), CSS3 |
| Backend     | Node.js, Express.js, Axios |
| AI Engine   | Python, Flask, Scikit-Learn, Pandas, Joblib |
| Database    | PostgreSQL (for training) |

---

## ⚙️ Quick Start Guide

> ⚠️ The trained AI model (`.pkl`) is ~300MB and not hosted on GitHub.

### Step 1: Download the AI Brain 🧠

Download the pre-trained model from Google Drive:

👉 **[Download AI Model Here](https://drive.google.com/file/d/1-4bUNdJZCKtVdZ29Oa18Q88uMmPUz43_/view?usp=drive_link)**

Place the `.pkl` file inside:
```
ai_engine/
```

---

### Step 2: Start the AI Engine (Terminal 1)

```bash
cd ai_engine

# Install dependencies (if not installed)
pip install flask flask-cors pandas scikit-learn joblib

# Run Flask API
python step4_api.py
```

Runs on:
```
http://127.0.0.1:5000
```

---

### Step 3: Start the Backend Bridge (Terminal 2)

```bash
cd backend

# Install dependencies
npm install

# Start server
node server.js
```

Runs on:
```
http://localhost:3000
```

---

### Step 4: Start the Frontend UI (Terminal 3)

```bash
cd frontend

# Install dependencies
npm install

# Run app
npm run dev
```

---

## 📊 Machine Learning Model Details

- **Algorithm**: Random Forest Classifier (100 estimators)  
- **Dataset Size**: 100,000 simulated records  
- **Accuracy**: ~68% (realistic, avoids overfitting)  
- **Recall (Class 1 - Will Donate)**: 77%  

💡 This ensures NGOs successfully identify most loyal donors and maximize funding opportunities.

---

## 📁 Project Structure

```
📦 DonationAiApp
 ┣ 📂 ai_engine/       # Python ML Training & Flask API
 ┣ 📂 backend/         # Node.js Express Server
 ┣ 📂 frontend/        # React (Vite) App
 ┗ 📜 README.md
```

---

## 👨‍💻 Author

**Kush Patel**  
AI Mini Project for College

---

## ⭐ Future Improvements

- Deploy model using cloud (AWS / GCP)  
- Add real donor dataset integration  
- Improve model accuracy with deep learning  
- Email automation for targeted campaigns  

---

## 💡 Final Thought

> “Smart fundraising beats random fundraising.”

This project helps NGOs make **data-driven decisions** and maximize impact.

---
