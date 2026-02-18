# Bounty-Bug Web Application

A web platform for reporting, tracking, and solving software bugs with bounty rewards. Users can submit bugs, developers can provide solutions, and the system tracks approvals, all in a secure and interactive environment.

---

## 🚀 Features

- **User Authentication**
  - Signup, login, and secure JWT-based authentication
- **Bug Management**
  - Create, view, and track bugs
  - View all bugs or only your reported bugs
- **Solution Submission**
  - Submit solutions for bugs with proof
  - Approve or reject submitted solutions (admin/bug owner)
- **Bounty Rewards**
  - Assign bounty amounts to bugs
  - Track solved bugs and earned rewards
- **API Documentation**
  - Fully documented REST API using Swagger

---

## 📦 Tech Stack

- **Frontend:** React.js, Tailwind CSS 
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT
- **API Documentation:** Swagger (v2.0)

---

## ⚙️ Installation

1. Clone the repository:

```bash
git clone https://github.com/username/bounty-bug-web.git
cd bounty-bug-web

npm install
PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

npm start
# or for development
npm run dev
http://localhost:5001/api/docs/v1


