🚀 Mini CRM - Lead Management System

A full-stack Lead Management System (Mini CRM) built to manage sales leads efficiently.
It allows users to add, view, update, delete, search, and filter leads with a clean dashboard interface.

🛠️ Tech Stack
⚛️ Frontend: React (Vite)
🟢 Backend: Node.js + Express
🐘 Database: PostgreSQL
🎨 Styling: CSS (or Tailwind if used)
✨ Features
➕ Add new leads (Name, Phone, Source)
📋 View all leads in a structured table
🔄 Update lead status (Interested / Not Interested / Converted)
❌ Delete leads
🔍 Search leads by name
🎯 Filter leads by status
📊 Dashboard summary cards (basic analytics)
📁 Project Structure
mini-crm/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── db/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
⚙️ Prerequisites

Make sure you have installed:

Node.js (v16+ recommended)
PostgreSQL
Git
📦 Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/your-username/mini-crm.git
cd mini-crm
2️⃣ Setup Backend
cd backend
npm install
3️⃣ Setup Frontend
cd frontend
npm install
🔐 Environment Variables

Create a .env file inside /backend:

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=mini_crm
PORT=5000
🗄️ Database Setup

Run this SQL in PostgreSQL:

CREATE TABLE leads (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    source VARCHAR(50),
    status VARCHAR(50) DEFAULT 'Interested',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
▶️ Running the App
Start Backend
cd backend
npm run dev

Server runs on:

http://localhost:5000
Start Frontend
cd frontend
npm run dev

Frontend runs on:

http://localhost:5173
🔌 API Endpoints
Method	Endpoint	Description
POST	/api/leads	Add new lead
GET	/api/leads	Get all leads (search/filter supported)
PATCH	/api/leads/:id/status	Update lead status
DELETE	/api/leads/:id	Delete a lead
📸 Screenshots

Add screenshots of your UI here

Dashboard View
Add Lead Form
Leads Table
Status Update Feature
👨‍💻 Author

Yash Kadam

Full Stack Developer (Learning MERN Stack)
Passionate about building real-world SaaS apps
🚀 Project Status

✔ MVP Completed
✔ CRUD Working
✔ Backend + Frontend Connected
🔜 Future: Validation, Analytics, Deployment