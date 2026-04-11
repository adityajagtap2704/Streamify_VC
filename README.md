# 📹 Streamify VC – Real-Time Video Conferencing App

## 🚀 Overview

Streamify VC is a real-time video conferencing web application built using the MERN stack. It enables seamless peer-to-peer video/audio communication along with real-time chat functionality.

The application uses WebRTC for media streaming and Socket.IO for signaling, ensuring low latency and high performance communication.

---

## ✨ Features

* 🎥 Real-time video calling
* 🔊 High-quality audio streaming
* 💬 Live chat during meetings
* 👥 Multi-user room support
* 🔗 Unique room-based meeting links
* ⚡ Low latency communication using WebRTC
* 📱 Responsive user interface

---

## 🛠️ Tech Stack

### Frontend

* React.js
* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Real-Time Communication

* WebRTC
* Socket.IO

### Database (Optional)

* MongoDB

---

## 📂 Project Structure

```bash
streamify_vc/
├── client/                     # React Frontend
│   ├── public/                # Static assets
│   ├── src/                   # Source files
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # Application pages (Home, Room, etc.)
│   │   ├── hooks/             # Custom React hooks
│   │   ├── context/           # Context API / state management
│   │   ├── utils/             # Helper functions
│   │   ├── App.js             # Root component
│   │   └── index.js           # Entry point
│   ├── package.json
│   └── .env

├── server/                     # Backend (Node.js + Express)
│   ├── controllers/           # Business logic
│   ├── models/                # MongoDB schemas
│   ├── routes/                # API routes
│   ├── middleware/            # Custom middlewares
│   ├── config/                # DB & server configs
│   ├── utils/                 # Helper functions
│   ├── socket/                # Socket.IO logic
│   ├── server.js              # Main server file
│   ├── package.json
│   └── .env

├── .gitignore
├── README.md
└── package.json               # Root config (optional)
```


---

## ⚙️ Installation & Setup

### 1. Clone the Repository

git clone https://github.com/adityajagtap2704/streamify_vc.git
cd streamify_vc

### 2. Install Dependencies

#### Client

cd client

npm install

#### Server

cd ../server

npm install

---

## ▶️ Run the Application

### Start Backend

npm run dev

### Start Frontend

cd client

npm start

---

## 🌐 How It Works

1. User joins a room using a unique room ID
2. Socket.IO handles signaling between users
3. WebRTC establishes peer-to-peer connection
4. Audio and video streams are shared directly
5. Chat messages are exchanged in real time

---

## 📸 Screenshots

(Add your project screenshots here)

---

## 🔮 Future Enhancements

* 🔐 User authentication (JWT/OAuth)
* 📹 Screen sharing feature
* 🎙️ Mute/unmute controls
* 📼 Call recording
* ☁️ Cloud deployment (AWS/Vercel/Render)

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch (git checkout -b feature-name)
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📜 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Aditya Jagtap
GitHub: https://github.com/adityajagtap2704

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
