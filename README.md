# Redux Auth Routing 🚀

A simple and clean **React + Redux Authentication System** with protected routing, Redux Toolkit state management, and mock authentication logic.  
This project demonstrates how to implement user login, registration, logout, and protected pages using **React Router v6**, **Redux Toolkit**, and **LocalStorage**.

---

## ⭐ Features

- 🔐 User Registration & Login  
- 🚫 Protected Routes (only logged-in users can access)  
- 🔄 Redux Toolkit State Management  
- 💾 LocalStorage Token Persistence  
- 🎨 Clean UI Styling (CSS)  
- 🧪 Mock Auth Service (no backend required)  
- 📂 Perfect Project Structure  
- ⚛ Built with Create React App (CRA)

---

## 📁 Folder Structure
 ~~~
src/
│
├─ store/
│ ├─ store.js
│ └─ authSlice.js
│
├─ pages/
│ ├─ Login.js
│ ├─ Register.js
│ └─ Dashboard.js
│
├─ components/
│ ├─ Navbar.js
│ └─ ProtectedRoute.js
│
├─ services/
│ └─ authService.js
│
├─ utils/
│ └─ localStorage.js
│
├─ styles/
│ ├─ global.css
│ └─ auth.css
│
├─ App.js
└─ index.js
~~~

---

## 🛠 Technologies Used

- **React JS**
- **Redux Toolkit**
- **React Router DOM v6**
- **JavaScript (ES6+)**
- **CSS3**
- **LocalStorage**
- **Create React App (CRA)**

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/TirthChhatrala/Redux-auth-routing.git
cd Redux-auth-routing
 ```
### 2️⃣ Install Dependencies
```bash
npm install
```
###3️⃣ Start Development Server
```bash
npm start
```

The app will open at:

👉 http://localhost:3000

##🔑 Available Routes
Route	Description
/login	User login page
/register	Create a new account
/dashboard	Protected page (requires login)
/	Redirects to dashboard

## 🔐 Authentication Flow

User registers → stored in mock LocalStorage database

User logs in → token + user saved in Redux & LocalStorage

ProtectedRoute checks token → allows or blocks access

Logout clears Redux + LocalStorage data



## 📦 Build for Production
```bash
npm start
```


Tirth Chhatrala
Full Stack Developer
📍 India
🌐 GitHub: @TirthChhatrala