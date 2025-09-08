# 🛒 Shop Application

This is a **Full Stack Shop Application** built with **Spring Boot (Java)** for the backend and **React.js** for the frontend.  
It supports **JWT authentication**, item filtering, and a cart system.

---

## 🚀 Features

### Backend (Spring Boot)
- User authentication with **JWT**
- Register and login APIs
- CRUD APIs for items
- Item filtering by:
  - Category
  - Min/Max Price
- Add to cart APIs

### Frontend (React.js)
- Signup and Login pages
- Item listing page with filters
- Cart page:
  - Add and remove items
  - Cart persists after logout

---

## 🛠️ Tech Stack
- **Backend:** Java, Spring Boot, Spring Security, JWT, Maven
- **Frontend:** React.js, Fetch API, LocalStorage
- **Database:** H2 (can be switched to MySQL/PostgreSQL)

---

## ▶️ How to Run

### Backend
1. Navigate to `ShopApplication/`
2. Run:
   ```bash
   mvn spring-boot:run
