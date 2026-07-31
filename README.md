# CampusStock - Premium College Inventory Management System

### Adithya Institute of Technology (AIT)
*An Autonomous Institution & Accredited by NAAC with A+ Grade*  
*Approved by AICTE, New Delhi & Affiliated to Anna University, Chennai*

---

## 🌟 Overview

**CampusStock** is an enterprise-grade, modern, full-stack inventory management platform created specifically for **Adithya Institute of Technology**. It unifies laboratory instruments, IT computers, library resources, sports equipment, and departmental supplies into an automated, QR-enabled digital catalog with role-based security and real-time compliance reporting.

---

## 🚀 Key Features

1. **SaaS Landing Page**:
   - Translucent glassmorphism navbar with AIT branding.
   - Interactive hero section with animated particle canvas, AIT campus visual background, and dynamic 3D-styled SVG illustration.
   - 6 Glassmorphism Feature cards with interactive detail modals.
   - Animated counter metrics (5,000+ Items, 200+ Faculty, 25+ Departments, 10,000+ Transactions).
   - Department Explorer covering CSE, AI & DS, ECE, MECH, CIVIL, EEE, MBA, Library, Sports, Admin.
   - "Why Choose Us" badges & Faculty/Student testimonial slider.

2. **Split-Screen Login Portal**:
   - Campus visual background with royal blue overlay & live statistics ticker.
   - White glassmorphism login card with role selection dropdown (Administrator, Faculty, Lab Assistant, Store Keeper, HOD, Student).
   - Quick-fill demo credentials for instant testing.
   - JWT authentication simulation with remember me and auto-logout safety.
   - Optional blurred dashboard background preview mode.

3. **Live Interactive Dashboard**:
   - Stat summaries (Total Assets, Available, Issued, Low Stock Alerts, Active Depts).
   - Real-time asset inventory table with live search and multi-criteria filters.
   - **Add Asset Modal**: Register new assets with automatic barcode/tag creation and confetti celebration.
   - **Issue / Return Modal**: Checkout items to student roll numbers with due date tracking.
   - **QR Scanner & Label Modal**: Generate tamper-proof QR codes and simulate optical camera scanning.

4. **Production Python Flask Backend**:
   - Flask REST API (`backend/app.py`).
   - Relational MySQL database schema (`backend/schema.sql`).
   - Docker & Docker Compose setup (`Dockerfile`, `docker-compose.yml`).

---

## 💻 Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide React, Canvas Confetti.
- **Backend**: Python 3.11, Flask, Flask-CORS, PyJWT.
- **Database**: MySQL 8.0 / MariaDB.
- **Deployment**: Docker, Nginx, Gunicorn.

---

## ⚙️ How to Run Locally

### Frontend:
```bash
# 1. Install dependencies
npm install

# 2. Start Vite development server
npm run dev
```

### Backend (Optional Flask REST API):
```bash
# 1. Navigate to backend directory
cd backend

# 2. Install requirements
pip install -r requirements.txt

# 3. Start API server
python app.py
```

### Docker Deployment:
```bash
docker-compose up --build
```
