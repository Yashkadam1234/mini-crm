# 🗂️ Mini CRM - Lead Management System

A full-stack Lead Management System built with React, Node.js, Express, and PostgreSQL. This app allows sales teams to efficiently manage and track leads through their sales pipeline.

## 📸 Screenshots
"The UI kept simple and smoothly working "

<img width="1432" height="838" alt="image" src="https://github.com/user-attachments/assets/fbfd5579-0e2f-4adf-ae7d-664bd9245bec" />
"The UI is kept simple and smoothly working "


> _Add screenshots of your app here_

---

## ✨ Features

- ➕ **Add Leads** — Capture lead details: Name, Phone, and Source (Call / WhatsApp / Field)
- 📋 **View All Leads** — Display leads in a clean, organized table
- 🔄 **Update Status** — Change lead status to Interested / Not Interested / Converted
- 🗑️ **Delete Leads** — Remove leads from the system
- 🔍 **Search Leads** — Search by name or phone number in real time
- 🎯 **Filter by Status** — Filter leads by their current status
- 📊 **Dashboard** — Live counts of Total, Interested, Not Interested, and Converted leads
- ✅ **Form Validation** — Client-side validation with inline error messages
- ⚠️ **API Error Handling** — Proper error handling on all API calls

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React.j |
| Backend | Node.js |
| Database | PostgreSQL |
| Styling | CSS |

---

## 📁 Project Structure

```
mini-crm/
│
├── backend/
│   ├── src/
│   │   ├── config/         
│   │   ├── controllers/     
│   │   ├── routes/        
│   │   ├── models/         
│   │   ├── middleware/    
│   │   └── app.js          
│   │
│   ├── server.js           
│   ├── package.json
│   └── .env                 
│
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page-level components
│   │   ├── services/       # API call functions (api.js)
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🗄️ Database Schema

```sql
CREATE TABLE leads (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  phone       VARCHAR(20)  NOT NULL,
  source      VARCHAR(20)  CHECK (source IN ('Call', 'WhatsApp', 'Field')) NOT NULL,
  status      VARCHAR(20)  CHECK (status IN ('Interested', 'Not Interested', 'Converted')) DEFAULT 'Interested',
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/leads` | Add a new lead |
| `GET` | `/api/leads` | Get all leads (supports `?search=` and `?status=` filters) |
| `PATCH` | `/api/leads/:id/status` | Update lead status |
| `DELETE` | `/api/leads/:id` | Delete a lead |

---

## ⚙️ Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 )
- [PostgreSQL](https://www.postgresql.org/) (v13)
- npm or yarn

---

## 🏗️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/mini-crm.git
cd mini-crm
```

### 2. Setup the Database

Open your PostgreSQL terminal and run:

```sql
CREATE DATABASE mini_crm;

\c mini_crm

CREATE TABLE leads (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  phone       VARCHAR(20)  NOT NULL,
  source      VARCHAR(20)  CHECK (source IN ('Call', 'WhatsApp', 'Field')) NOT NULL,
  status      VARCHAR(20)  CHECK (status IN ('Interested', 'Not Interested', 'Converted')) DEFAULT 'Interested',
  created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=Yashkadam@30
DB_NAME=mini_crm
PORT=5000
```

Start the backend server:

```bash
node server.js
```

Backend will run at: `http://localhost:5000`

### 4. Setup the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend will run at: `http://localhost:5173`

---

## 🔐 Environment Variables

Create a `.env` file in the `backend/` directory with the following:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=Yashkadam@30
DB_NAME=mini_crm
PORT=5000
```

> ⚠️ Never commit your `.env` file to GitHub. It is already included in `.gitignore`.

---

## 📝 Assignment Requirements Covered

### ✅ Frontend (React)
- [x] Form to add lead (Name, Phone, Source)
- [x] Source dropdown: Call / WhatsApp / Field
- [x] Display list of all leads
- [x] Status update per lead row
- [x] Form validation with error messages

### ✅ Backend (Node.js)
- [x] POST `/api/leads` — Add lead
- [x] GET `/api/leads` — Get all leads
- [x] PATCH `/api/leads/:id/status` — Update status
- [x] DELETE `/api/leads/:id` — Delete lead

### ✅ Database (PostgreSQL)
- [x] Leads table with proper structure
- [x] Constraints on source and status fields
- [x] Timestamps for created_at

### ✅ Basic Features
- [x] Form validation (required fields, 10-digit phone)
- [x] Proper API error handling
- [x] Clean and responsive UI

### ✅ Bonus Features
- [x] Search leads by name or phone
- [x] Filter leads by status
- [x] Dashboard with live lead counts

---

## 👨‍💻 Author

**Your Name**
  Yash Kadam;
- GitHub:(https://github.com/Yashkadam1234/mini-crm)

---

 
