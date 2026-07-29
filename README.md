# ⚖️ e-CourtFlow

A modern **Judiciary Management System** built to streamline court operations by digitizing case management, hearing scheduling, user management, and document handling. The platform provides role-based access for different users and offers an intuitive dashboard for efficient court administration.

---

## 🚀 Features

### 👤 Authentication & Authorization
- Secure user authentication
- Role-based access control
- Protected routes
- Session management

### ⚖️ Case Management
- Create new cases
- Update case details
- Track case status
- Search and filter cases
- View complete case history

### 📅 Hearing Management
- Schedule hearings
- Reschedule hearings
- Hearing calendar
- Hearing status tracking

### 👨‍⚖️ User Roles
- Admin
- Judge
- Lawyer
- Client/Litigant

Each role has dedicated permissions and dashboards.

### 📂 Document Management
- Upload legal documents
- View case documents
- Download files
- Organize documents by case

### 📊 Dashboard
- Total cases
- Pending cases
- Completed cases
- Upcoming hearings
- User statistics
- Recent activities

### 🔍 Search & Filters
- Search by Case ID
- Search by Party Name
- Filter by Status
- Filter by Court
- Filter by Hearing Date

---

# 🛠️ Tech Stack

## Frontend
- React.js
- TypeScript
- Tailwind CSS
- React Router
- Axios

## Backend
- Node.js
- Express.js

## Database
- MongoDB

## Authentication
- JSON Web Token (JWT)

## Version Control
- Git
- GitHub

---

# 📁 Project Structure

```
e-CourtFlow/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── package.json
│
├── README.md
└── .gitignore
```

---

# ⚙️ Installation

## Clone the repository

```bash
git clone https://github.com/your-username/e-CourtFlow.git
```

## Navigate to the project

```bash
cd e-CourtFlow
```

---

## Install Frontend Dependencies

```bash
cd client
npm install
```

---

## Install Backend Dependencies

```bash
cd ../server
npm install
```

---

## Environment Variables

Create a `.env` file inside the **server** directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

---

## Run Backend

```bash
npm run dev
```

---

## Run Frontend

```bash
npm run dev
```

---


# 📌 Future Enhancements

- Email notifications
- SMS reminders
- AI-powered case recommendations
- Video hearing integration
- Online fee payment
- Digital signatures
- Multi-language support
- Analytics dashboard

---

# 📄 License

This project is licensed under the MIT License.

---

## Developed with ❤️ using React, TypeScript, Node.js, Express.js, MongoDB, and Tailwind CSS.