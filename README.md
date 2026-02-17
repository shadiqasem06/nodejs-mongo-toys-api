# NODEJS + MONGO API (Toys)

## Install & Run
1. Install:
```bash
npm install
```
2. Create `.env` file (do **not** upload it to GitHub):
```env
MONGO_URI=mongodb://127.0.0.1:27017/toys_db
JWT_SECRET=123
PORT=3001
```
3. Run:
```bash
npm start
```

Base URL: `http://localhost:3001`

## Auth
Protected routes require a JWT token in header:
- Header name: **`key-api-x`**

## Users
- **POST** `/users`  (register)
  - body: `{ "name": "...", "email": "...", "password": "..." }`
- **POST** `/users/login`
  - body: `{ "email": "...", "password": "..." }`
  - response: `{ "token": "..." }`

## Toys
- **GET** `/toys?skip=0`  (limit 10)
- **GET** `/toys/search?s=...&skip=0`
- **GET** `/toys/category/:catname?skip=0`
- **GET** `/toys/prices?min=0&max=999999&skip=0`
- **GET** `/toys/single/:id`
- **GET** `/toys/count`

### Protected
- **POST** `/toys`
- **PUT** `/toys/:id`
- **DELETE** `/toys/:id`
