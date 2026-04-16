# 📍 School Management API (Location-Based)

A RESTful API built with **Node.js**, **Express**, and **MySQL** to manage schools based on geographic location. It allows adding schools and retrieving them sorted by proximity.

---

## 🚀 Live & API Links

* 🌐 **Live API:** https://school-management-api-k36a.onrender.com
* 📮 **Postman Collection (with test cases):** https://suyash-jaiswal-d791564d-3082330.postman.co/workspace/Suyash-Jaiswal's-Workspace~ccf8c9ce-f3db-49b5-8d9e-98cb04b42ddf/collection/54084877-f12863fb-c2e4-423f-b251-854219fea8e6?action=share&creator=54084877

---

## 🔗 API Endpoints

### ➕ Add School

* **POST** `/addSchool`

**Request Body:**

```json
{
  "name": "Example School",
  "address": "123 Street",
  "latitude": 18.5204,
  "longitude": 73.8567
}
```

---

### 📍 List Schools (Sorted by Distance)

* **GET** `/listSchools`

**Query Params:**

```
latitude=<user_latitude>
longitude=<user_longitude>
```

**Example:**

```
/listSchools?latitude=18.5204&longitude=73.8567
```

---

## 📌 Features

* Add schools with geographic coordinates
* Fetch schools sorted by proximity
* MySQL database integration
* Lightweight REST API

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MySQL
* **Environment:** dotenv

---

## 📂 Project Structure

```
school-management-api/
│── config/
│── controllers/
│── routes/
│── models/
│── utils/
│── app.js
│── server.js
│── .env
│── package.json
```

---

## ⚙️ Installation & Setup

```bash
git clone https://github.com/suyash-jaiswal2/school-management-api.git
cd school-management-api
npm install
```

Create `.env` file:

```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=school_management
DB_PORT=3306
```

Run server:

```bash
npm start
```

---

## 📐 Core Logic

* Uses geographical distance calculation (Haversine)
* Returns schools sorted by nearest distance

---

## 🧪 Testing

Use Postman collection: **[Add Postman Link Here]**

**Test Cases:**

* Add valid school
* Add invalid/missing fields
* Fetch with valid coordinates
* Fetch with invalid coordinates
* Verify distance sorting

---

## 📄 License

MIT License
