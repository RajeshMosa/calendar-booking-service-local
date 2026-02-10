# Calendar Booking Backend Service

A backend REST API built using **Node.js, Express, Sequelize, and SQL** that allows users to schedule meetings while **preventing overlapping time slots**.

---

##  Features

- Create and fetch users
- Create, list, update, and delete meetings
- Prevent overlapping meetings for the same user
- Filter meetings by user and date range
- Proper validation and HTTP status codes

---

##  Tech Stack

- Node.js
- Express.js
- Sequelize ORM
- SQLite (local development)
- PostgreSQL (for deployment)
- Postman (API testing)

---

## 📂 Project Structure

src/
modules/
user/
model/
service/
interface/
routes/
meeting/
model/
service/
interface/
routes/
config/
app.js
server.js


---

##  API Endpoints

### Users
- **POST /users** – Create user
- **GET /users/:id** – Get user by id

### Meetings
- **POST /meetings** – Create meeting (no overlap)
- **GET /meetings** – List meetings
- **GET /meetings/:id** – Get meeting by id
- **PUT /meetings/:id** – Update meeting (no overlap)
- **DELETE /meetings/:id** – Delete meeting

---

##  Meeting Conflict Rule

A meeting cannot be created or updated if it overlaps with an existing meeting.

Conflict condition:
existing.startTime < new.endTime
AND
existing.endTime > new.startTime


If conflict exists, API returns:
400 Bad Request
{
"message": "Time slot already booked"
}


---

##  Local Setup Instructions

### 1. Clone repository
```bash
git clone <your-github-repo-url>
cd calendar-booking-service
2. Install dependencies
npm install
3. Start server
node src/server.js
Server runs on:

http://localhost:3000
🧪 Testing APIs
Use Postman to test all APIs.

Examples:

POST http://localhost:3000/users
POST http://localhost:3000/meetings
GET  http://localhost:3000/meetings