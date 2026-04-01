# TruthLens AI

### Fake Content Detection Assistant (Multi-Model AI System)

---

## Overview

TruthLens AI is a full-stack AI-powered system designed to detect fake or manipulated images and videos (including deepfakes and synthetic media). The system leverages multiple AI model families and combines their outputs to improve detection accuracy, robustness, and reliability in real-world scenarios.

---

## Problem Statement

Design advanced systems that leverage multiple AI model families to detect and analyze fake or manipulated images and videos. The goal is to combine diverse model capabilities to improve detection accuracy and robustness.

---

## Key Features

* Image fake detection
* Video deepfake detection (frame-based analysis)
* Multi-model AI fusion
* Confidence score visualization
* Explainable AI output
* Real-time processing
* Web-based interface

---

## System Architecture

Frontend (HTML/CSS/JS)
↓
Flask API (Backend)
↓
Multi-Model Detection Engine
↓
Result + Confidence + Explanation

---

## AI Models Used

### 1. Classical Computer Vision

* Noise Analysis (pixel variation detection)
* Blur Detection (Laplacian variance)

### 2. Deep Learning Inspired Model

* CNN-like scoring based on image characteristics

### 3. Video Analysis Model

* Frame extraction using OpenCV
* Per-frame scoring and aggregation

---

## Multi-Model Fusion

The system combines outputs from multiple models using weighted scoring:

Fake Score =
0.4 × Noise + 0.3 × Blur + 0.3 × CNN Score

---

## Project Structure

```
truthlens-ai/
│
├── backend/
│   ├── app.py
│   ├── detector.py
│   ├── utils.py
│   ├── requirements.txt
│   └── models/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── sample_tests/
│   ├── real.jpg
│   └── fake.jpg
│
└── README.md
```

---

## Tech Stack

### Backend

* Python 3
* Flask
* OpenCV
* NumPy

### Frontend

* HTML
* CSS
* JavaScript (Fetch API)

---

## How to Run

### 1. Start Backend

```
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3 app.py
```

---

### 2. Start Frontend

```
cd frontend
python3 -m http.server 5500
```

Open in browser:

```
http://localhost:5500
```

---

## Usage

### Image Detection

* Upload .jpg or .png file
* Click "Analyze"
* View result, confidence, and explanation

### Video Detection

* Upload .mp4 video
* System analyzes frames
* Returns aggregated result

---

## Sample Output

* Image Result: Real (Confidence: 0.32)
* Video Result: Fake (Confidence: 0.68, Frames analyzed: 20)

---

## Explainability

The system provides reasoning such as:

* High noise detected
* Unnatural blur patterns
* CNN-based anomaly score

---

## Real-World Applicability

* Social media content verification
* Fake news detection
* Deepfake identification
* Scalable to browser extensions and messaging platforms

---

## Future Improvements

* Integration of pretrained deep learning models (EfficientNet, CNNs)
* Browser extension support
* WhatsApp message verification system
* Face-level deepfake detection
* Real-time video stream analysis

---

## Conclusion

TruthLens AI demonstrates a robust and scalable approach to fake media detection by combining multiple AI model families. The system is designed for real-world use and can be extended with advanced deep learning models for production-level deployment.

---

## Authors

* Shivam Rana

---

## Acknowledgment

This project was developed as part of a hackathon to address the growing challenge of fake and manipulated media.

---
