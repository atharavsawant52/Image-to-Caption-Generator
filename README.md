# 🖼️ Image to Caption Generator – Backend Project

This is a backend-only AI-powered image captioning service built using Node.js, Express, and Google Gemini AI. It supports user authentication, secure APIs, image upload via `multer`, and image hosting on **ImageKit**. The core functionality allows users to upload an image and receive a human-like caption generated using Google Gemini.

## 🚀 Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for Authentication
- bcrypt for Password Hashing
- Multer for Image Upload
- ImageKit for Image Hosting
- Google Gemini AI for Image Captioning
- Cookie-parser & CORS for cross-origin session handling

---

## 🔐 Authentication Routes (`/auth`)

| Method | Endpoint          | Description         |
|--------|-------------------|---------------------|
| POST   | `/auth/register`  | Register new user   |
| POST   | `/auth/login`     | Login existing user |

- Uses JWT and cookies to manage secure sessions.

---

## 📷 Caption Generation Route (`/post`)

| Method | Endpoint     | Description                        |
|--------|--------------|------------------------------------|
| POST   | `/post/`     | Upload image and get AI caption    |

- This route is **protected** using JWT middleware.
- You must be logged in.
- Send image in `form-data` with the key `image`.
- The uploaded image is stored on **ImageKit**, and then processed by Google Gemini AI.

Example request body (form-data):

