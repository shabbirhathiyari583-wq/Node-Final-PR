<div align="center">

<img src="screenshots/banner.png" alt="JWT Login API banner" width="100%"/>

<br/>

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.x-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-9.x-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-FB015B?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![License](https://img.shields.io/badge/License-ISC-2563EB?style=for-the-badge)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=for-the-badge)

**A clean, production-minded authentication backend.**<br/>
Register users, log them in with bcrypt-verified credentials, and protect routes with signed JSON Web Tokens.

[🖼️ Screenshots](#-screenshots) &nbsp;·&nbsp; [🚀 Quick Start](#-quick-start) &nbsp;·&nbsp; [📡 API](#-api-reference) &nbsp;·&nbsp; [🏗️ Architecture](#-architecture) &nbsp;·&nbsp; [🩺 Troubleshooting](#-troubleshooting)

</div>

---

<p align="center">
  <img src="docs/screenshots/00-demo-overview.png" alt="Demo overview" width="85%"/>
</p>

## 📖 Table of Contents

<details open>
<summary>Click to expand / collapse</summary>

- [Overview](#-overview)
- [Highlights](#-highlights)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Environment Variables](#-environment-variables)
- [API Reference](#-api-reference)
- [Using the API from React](#-using-the-api-from-react)
- [Postman Collection](#-postman-collection)
- [Security](#-security)
- [Troubleshooting](#-troubleshooting)
- [FAQ](#-faq)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

</details>

---

## 📌 Overview

**JWT Login API** is a focused authentication service built with **Node.js**, **Express 5** and **MongoDB**. It covers the core flow every app needs:

1. **Register** a user and store a bcrypt-hashed password.
2. **Log in** and receive a signed JWT valid for 24 hours.
3. **Access protected data** by sending that token in the `Authorization` header.

It is intentionally small and easy to read, so it works well as the backend for a React frontend or as a starting point for a larger project.

---

## ✨ Highlights

<table>
  <tr>
    <td width="33%" valign="top">

### 🔐 Secure by default
Passwords are hashed with **bcrypt** (10 salt rounds) and the hash is never returned in a response.

</td>
    <td width="33%" valign="top">

### 🎟️ Stateless sessions
**JWT** tokens expire after **1 day**, so the server keeps no session state and scales easily.

</td>
    <td width="33%" valign="top">

### 🧱 Simple & modular
Models, middleware and routes are cleanly separated. About 100 lines of readable route code.

</td>
  </tr>
  <tr>
    <td width="33%" valign="top">

### ⚡ Modern stack
**Express 5** (async errors handled natively), **Mongoose 9**, ES Modules.

</td>
    <td width="33%" valign="top">

### ⚙️ Config-driven
All secrets and ports come from **environment variables**; nothing is hard-coded.

</td>
    <td width="33%" valign="top">

### 🔁 Developer friendly
`nodemon` hot reload, a ready **Postman collection** and a documented API.

</td>
  </tr>
</table>

---

## 🖼️ Screenshots

> 📌 Replace the placeholder images in [`docs/screenshots/`](docs/screenshots) with your own. Keep the same file names and they appear here automatically.

<details open>
<summary><b>🖥️ Server &amp; project</b></summary>
<br/>

<table>
  <tr>
    <td align="center" width="50%">
      <img src="screenshots/01-server-running.png" alt="Server running"/>
      <br/><sub><b>Server running</b> — MongoDB connected</sub>
    </td>
  </tr>
</table>

</details>

<details open>
<summary><b>🌐 Public endpoints</b></summary>
<br/>

<table>
  <tr>
    <td align="center" width="50%">
      <img src="screenshots/02-health-check.png" alt="Health check"/>
      <br/><sub><b>GET /</b> — Health check</sub>
    </td>
    <td align="center" width="50%">
      <img src="screenshots/03-register-success.png" alt="Register success"/>
      <br/><sub><b>POST /register</b> — 201 Created</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="screenshots/04-register-duplicate.png" alt="Register duplicate"/>
      <br/><sub><b>POST /register</b> — 400 User Already Exists</sub>
    </td>
    <td align="center" width="50%">
      <img src="screenshots/05-login-success.png" alt="Login success"/>
      <br/><sub><b>POST /login</b> — 200 with JWT</sub>
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <img src="screenshots/06-login-error.png" alt="Login error" width="50%"/>
      <br/><sub><b>POST /login</b> — 400 Invalid credentials</sub>
    </td>
  </tr>
</table>

</details>

<details open>
<summary><b>🔒 Protected endpoint</b></summary>
<br/>

<table>
  <tr>
    <td align="center" width="50%">
      <img src="screenshots/07-profile-success.png" alt="Profile success"/>
      <br/><sub><b>GET /profile</b> — 200 with Bearer token</sub>
    </td>
    <td align="center" width="50%">
      <img src="screenshots/08-profile-unauthorized.png" alt="Profile unauthorized"/>
      <br/><sub><b>GET /profile</b> — 401 without token</sub>
    </td>
  </tr>
</table>

</details>

<details open>
<summary><b>🗄️ Database &amp; token</b></summary>
<br/>

<table>
  <tr>
    <td align="center" width="50%">
      <img src="screenshots/09-mongodb-atlas.png" alt="MongoDB Atlas"/>
      <br/><sub><b>MongoDB Atlas</b> — hashed passwords only</sub>
    </td>
  </tr>
</table>

</details>

---

## 🛠️ Tech Stack

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| Runtime | [Node.js](https://nodejs.org/) | 18+ | JavaScript runtime (ES Modules) |
| Framework | [Express](https://expressjs.com/) | ^5.3 | HTTP server and routing |
| Database | [MongoDB Atlas](https://www.mongodb.com/atlas) | — | Cloud document database |
| ODM | [Mongoose](https://mongoosejs.com/) | ^9.13 | Schemas and queries |
| Auth | [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken) | ^9.0 | Sign and verify tokens |
| Security | [bcryptjs](https://www.npmjs.com/package/bcryptjs) | ^3.0 | Password hashing |
| Config | [dotenv](https://www.npmjs.com/package/dotenv) | ^18.0 | Environment variables |
| Dev tool | [nodemon](https://www.npmjs.com/package/nodemon) | ^3.1 | Auto-restart on changes |

---

## 🏗️ Architecture

### System overview

```mermaid
flowchart LR
    A[Client<br/>React / Postman] -->|HTTP + JSON| B[Express Server<br/>server.js]
    B --> C{Protected<br/>route?}
    C -->|Yes| D[auth middleware<br/>verify JWT]
    C -->|No| E[Route handler]
    D -->|valid token| E
    D -->|invalid / missing| F[401 Unauthorized]
    E --> G[Mongoose<br/>User model]
    G --> H[(MongoDB Atlas)]
```

### Authentication flow

```mermaid
sequenceDiagram
    autonumber
    participant C as Client
    participant S as Express Server
    participant D as MongoDB

    C->>S: POST /register (name, email, password)
    S->>D: Check if email already exists
    S->>S: Hash password with bcrypt
    S->>D: Save user
    S-->>C: 201 User Registered Successfully

    C->>S: POST /login (email, password)
    S->>D: Find user by email
    S->>S: bcrypt.compare(password, hash)
    S->>S: jwt.sign({ id }, JWT_SECRET, 1d)
    S-->>C: 200 { token }

    C->>S: GET /profile + Authorization: Bearer token
    S->>S: auth middleware verifies token
    S->>D: findById(id) without password
    S-->>C: 200 { user }
```

### Data model

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        String name
        String email UK
        String password "bcrypt hash"
    }
```

---

## 📁 Project Structure

```text
react-final-pr/
├── docs/
│   ├── assets/
│   │   └── banner.png
│   ├── postman/
│   │   └── JWT-Login-API.postman_collection.json
│   └── screenshots/              # Images used in this README
├── middleware/
│   └── auth.js                   # Verifies JWT, sets req.user
├── models/
│   └── User.js                   # Mongoose user schema
├── .env                          # Your secrets (never commit)
├── .env.example                  # Template for .env
├── .gitignore
├── LICENSE
├── package.json
├── package-lock.json
├── server.js                     # Entry point and routes
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

| Requirement | Notes |
|---|---|
| [Node.js](https://nodejs.org/) 18+ | Check with `node -v` |
| [MongoDB Atlas](https://www.mongodb.com/atlas) account | Or a local MongoDB instance |
| API client | Postman, Thunder Client, Insomnia or cURL |

### Setup in 4 steps

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd react-final-pr

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env        # then edit the values

# 4. Start the development server
npm run dev
```

### ✅ Expected output

```text
MongoDB Connected Successfully
Server running on port 5000
```

Open **http://localhost:5000** — you should see `JWT Login API Running`.

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the server with nodemon (auto-reload) |

---

## 🔧 Environment Variables

Create a file named exactly **`.env`** in the project root (a template is provided in `.env.example`).

```env
MONGODB_URI="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database-name>"
PORT=5000
JWT_SECRET=replace_with_a_long_random_string
```

| Variable | Required | Description |
|---|:---:|---|
| `MONGODB_URI` | ✅ | MongoDB connection string. Always end it with a database name. |
| `PORT` | ✅ | Port the server listens on. |
| `JWT_SECRET` | ✅ | Secret used to sign tokens. Use 32 or more random characters. |

<details>
<summary><b>💡 Generate a strong JWT secret</b></summary>

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

</details>

<details>
<summary><b>💡 Get your MongoDB Atlas connection string</b></summary>

1. Sign in to [MongoDB Atlas](https://www.mongodb.com/atlas) and open your cluster.
2. Click **Connect** → **Drivers** and copy the connection string.
3. Replace `<password>` with your database user's password.
4. Add your database name after `.mongodb.net/`.
5. Under **Network Access**, allow your IP address.

</details>

> ⚠️ **Never commit `.env`.** It is already listed in `.gitignore`.

---

## 📡 API Reference

**Base URL:** `http://localhost:5000`

| Method | Endpoint | Access | Description |
|:---:|---|:---:|---|
| `GET` | `/` | 🌐 Public | Health check |
| `POST` | `/register` | 🌐 Public | Create a new account |
| `POST` | `/login` | 🌐 Public | Authenticate and receive a JWT |
| `GET` | `/profile` | 🔒 Private | Get the logged-in user's profile |

<details open>
<summary><h3>📝 POST /register</h3></summary>

Creates a new user. Emails must be unique.

**Request body**

| Field | Type | Required | Description |
|---|---|:---:|---|
| `name` | string | ✅ | Full name |
| `email` | string | ✅ | Unique email address |
| `password` | string | ✅ | Plain password (hashed before saving) |

```json
{
  "name": "Shabbir",
  "email": "shabbir@example.com",
  "password": "mypassword123"
}
```

**✅ 201 Created**

```json
{
  "message": "User Registered Successfully",
  "user": {
    "id": "665f1c2e8a1b2c3d4e5f6a7b",
    "name": "Shabbir",
    "email": "shabbir@example.com"
  }
}
```

**❌ 400 Bad Request**

```json
{ "message": "User Already Exists" }
```

</details>

<details open>
<summary><h3>🔑 POST /login</h3></summary>

Verifies credentials and returns a token that expires in 1 day.

**Request body**

| Field | Type | Required | Description |
|---|---|:---:|---|
| `email` | string | ✅ | Registered email |
| `password` | string | ✅ | Account password |

```json
{
  "email": "shabbir@example.com",
  "password": "mypassword123"
}
```

**✅ 200 OK**

```json
{
  "message": "Login Successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**❌ 400 Bad Request**

```json
{ "message": "User Not Found" }
```

```json
{ "message": "Invalid Password" }
```

</details>

<details open>
<summary><h3>👤 GET /profile</h3></summary>

Returns the authenticated user's data (without the password).

**Required header**

```http
Authorization: Bearer <your_token>
```

**✅ 200 OK**

```json
{
  "message": "Profile Fetched Successfully",
  "user": {
    "_id": "665f1c2e8a1b2c3d4e5f6a7b",
    "name": "Shabbir",
    "email": "shabbir@example.com"
  }
}
```

**❌ 401 Unauthorized** — token missing, invalid or expired (returned by the auth middleware)

**❌ 404 Not Found**

```json
{ "message": "User Not Found" }
```

</details>

### 📋 Status codes

| Code | Meaning |
|:---:|---|
| `200` | Request successful |
| `201` | Resource created |
| `400` | Bad request (duplicate email, wrong credentials) |
| `401` | Missing, invalid or expired token |
| `404` | User not found |
| `500` | Internal server error |

### 🧪 cURL examples

```bash
# Register
curl -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Shabbir","email":"shabbir@example.com","password":"mypassword123"}'

# Login
curl -X POST http://localhost:5000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"shabbir@example.com","password":"mypassword123"}'

# Profile (replace TOKEN)
curl http://localhost:5000/profile -H "Authorization: Bearer TOKEN"
```

---

## ⚛️ Using the API from React

```js
const API = "http://localhost:5000";

// Login and keep the token
export async function login(email, password) {
  const res = await fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  localStorage.setItem("token", data.token);
  return data;
}

// Call a protected route
export async function getProfile() {
  const res = await fetch(`${API}/profile`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
  return res.json();
}
```

> 📌 A React app on a different port needs CORS enabled on the server. See [Troubleshooting](#-troubleshooting).

---

## 📮 Postman Collection

A ready-to-use collection is included: [`docs/postman/JWT-Login-API.postman_collection.json`](docs/postman/JWT-Login-API.postman_collection.json)

1. Open Postman → **Import** → select the file.
2. Run **Register**, then **Login**. The token is saved automatically to a collection variable.
3. Run **Get Profile (protected)**. It uses the saved token.

---

## 🔒 Security

| Status | Practice |
|:---:|---|
| ✅ | Passwords hashed with bcrypt, never stored in plain text |
| ✅ | Password hash excluded from API responses |
| ✅ | Tokens expire after 1 day |
| ✅ | Secrets kept in `.env`, outside the source code |
| ✅ | `.env` ignored by Git |
| 🔜 | Rate limiting on `/login` and `/register` |
| 🔜 | Input validation and generic login error messages |
| ⚠️ | Use **HTTPS** in production and rotate any secret that was ever shared |

---

## 🩺 Troubleshooting

<details>
<summary><b>Environment variables are <code>undefined</code></b></summary>

The file must be named exactly `.env` (not `_env`) and sit next to `package.json`. Restart the server after editing it.

</details>

<details>
<summary><b><code>MongoDB Connection Failed</code></b></summary>

- Check the username and password in `MONGODB_URI`.
- URL-encode special characters in the password (`@`, `#`, `/`).
- In Atlas → **Network Access**, allow your current IP address.
- Make sure the cluster is not paused.

</details>

<details>
<summary><b><code>Cannot find module './models/User.js'</code></b></summary>

Confirm the `models/` and `middleware/` folders exist. With ES Modules, imports must include the `.js` extension.

</details>

<details>
<summary><b>CORS error in the browser</b></summary>

```bash
npm install cors
```

```js
import cors from "cors";
app.use(cors());
```

Add it before your routes in `server.js`.

</details>

<details>
<summary><b><code>EADDRINUSE: port already in use</code></b></summary>

Change `PORT` in `.env` or stop the process that is using the port.

</details>

---

## ❓ FAQ

<details>
<summary><b>How long does a token stay valid?</b></summary>

24 hours (`expiresIn: "1d"`). After that the user must log in again.

</details>

<details>
<summary><b>Where should I store the token on the frontend?</b></summary>

`localStorage` is the simplest option for learning projects. For production apps, consider httpOnly cookies to reduce XSS risk.

</details>

<details>
<summary><b>Can I add more protected routes?</b></summary>

Yes. Add the `auth` middleware to any route:

```js
app.get("/orders", auth, async (req, res) => {
  // req.user.id is available here
});
```

</details>

---

## 🗺️ Roadmap

- [x] User registration with hashed passwords
- [x] JWT login
- [x] Protected profile route
- [ ] Request validation (`zod` / `express-validator`)
- [ ] Generic login error messages to prevent user enumeration
- [ ] Rate limiting on auth routes
- [ ] CORS configuration for the React frontend
- [ ] Refresh tokens and logout
- [ ] Password reset via email
- [ ] Role-based access control
- [ ] Automated tests

---

## 🤝 Contributing

Contributions, issues and feature requests are welcome.

1. Fork the repository
2. Create a branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m "Add amazing feature"`
4. Push the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

Distributed under the **ISC License**. See [`LICENSE`](LICENSE) for details.

---

## 👤 Author

<div align="center">

**<your-name>**

[![GitHub](https://img.shields.io/badge/GitHub-<your--username>-181717?style=for-the-badge&logo=github)](https://github.com/<your-username>)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/<your-profile>)
[![Email](https://img.shields.io/badge/Email-Contact-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:<your-email>)

⭐ **If this project helped you, please give it a star!** ⭐

</div>
