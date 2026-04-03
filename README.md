# MERN Social

An AI-powered social media platform built with the MERN stack featuring real-time messaging, posts & reels, and intelligent chat assistance powered by Google Gemini.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Scripts](#scripts)
- [API Endpoints](#api-endpoints)
- [Real-Time Communication](#real-time-communication)
- [AI Features](#ai-features)
- [License](#license)

---

## Features

### Social
- **User Authentication** - Register/login with email & password, JWT-based session management
- **Profile Management** - Update name, bio, profile picture, and password
- **Posts & Reels** - Create, view, like, comment on, and delete image posts and video reels
- **Follow System** - Follow/unfollow users, view followers & following lists
- **User Search** - Search for users by name
- **News Feed** - Chronological feed of posts and reels

### Messaging
- **Real-Time Chat** - Instant messaging powered by Socket.io
- **Online Status** - See which users are currently online
- **Chat History** - Persistent message history stored in MongoDB

### AI-Powered (Gemini)
- **Grammar Correction** - Fix grammar and improve message tone
- **Message Rewriting** - Rewrite messages in different tones (formal, casual, etc.)
- **Conversation Summarization** - Summarize chat conversations
- **Smart Replies** - AI-generated reply suggestions
- **Translation** - Translate messages to any language

---

## Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| **Node.js** | JavaScript runtime |
| **Express 5** | Web framework |
| **TypeScript** | Type-safe development |
| **MongoDB / Mongoose** | Database & ODM |
| **Socket.io** | Real-time WebSocket communication |
| **Cloudinary** | Cloud image & video storage |
| **JWT** | Stateless authentication |
| **Bcrypt** | Password hashing |
| **Multer** | File upload handling |
| **Google Gemini API** | AI-powered features |

### Frontend
| Technology | Purpose |
|---|---|
| **React 19** | UI library |
| **Vite** | Build tool & dev server |
| **TypeScript** | Type-safe development |
| **Tailwind CSS v4** | Utility-first styling |
| **React Router v7** | Client-side routing |
| **Axios** | HTTP client |
| **Socket.io Client** | Real-time communication |
| **Radix UI** | Accessible UI primitives |
| **React Hot Toast** | Toast notifications |
| **React Icons** | Icon library |

---

## Project Structure

```
MERN-Social/
├── backend/
│   ├── controllers/          # Route handlers
│   │   ├── aiController.ts       # AI-powered features (Gemini)
│   │   ├── authController.ts     # Register, login, logout
│   │   ├── messageController.ts  # Send & retrieve messages
│   │   ├── postController.ts     # CRUD for posts & reels
│   │   └── userController.ts     # Profile, follow, search
│   ├── database/
│   │   └── db.ts                 # MongoDB connection
│   ├── middleware/
│   │   ├── isAuth.ts             # JWT authentication guard
│   │   └── multer.ts             # File upload configuration
│   ├── models/
│   │   ├── chatModel.ts          # Chat schema
│   │   ├── messagesModel.ts      # Message schema
│   │   ├── postModel.ts          # Post/Reel schema
│   │   └── userModel.ts          # User schema
│   ├── routes/
│   │   ├── aiRoutes.ts           # AI endpoint routes
│   │   ├── authRoutes.ts         # Auth routes
│   │   ├── messageRoutes.ts      # Messaging routes
│   │   ├── postRoutes.ts         # Post/Reel routes
│   │   └── userRoutes.ts         # User routes
│   ├── socket/
│   │   └── socket.ts             # Socket.io server setup
│   ├── utils/
│   │   ├── gemini.ts             # Gemini API client
│   │   ├── generateToken.ts      # JWT token generator
│   │   ├── Trycatch.ts           # Error handling wrapper
│   │   └── urlGenerator.ts       # DataURI converter for uploads
│   └── index.ts                  # Server entry point
├── frontend/
│   ├── public/                   # Static assets
│   └── src/
│       ├── components/
│       │   ├── chat/             # Chat UI components
│       │   ├── ui/               # Shared UI components
│       │   ├── AddPost.tsx       # Post creation form
│       │   ├── AIPopover.tsx     # AI assistant popover
│       │   ├── NavigationBar.tsx # App navigation
│       │   └── PostCard.tsx      # Post display card
│       ├── context/
│       │   ├── chatContext.tsx    # Chat state management
│       │   ├── postContext.tsx    # Post state management
│       │   ├── socketContext.tsx  # Socket.io state
│       │   └── userContext.tsx    # Auth & user state
│       ├── pages/
│       │   ├── Home.tsx          # Feed page
│       │   ├── Reels.tsx         # Reels page
│       │   ├── Account.tsx       # Own profile
│       │   ├── UserAccount.tsx   # Other user's profile
│       │   ├── ChatPage.tsx      # Messaging page
│       │   ├── Search.tsx        # User search page
│       │   ├── Login.tsx         # Login page
│       │   └── Register.tsx      # Registration page
│       ├── App.tsx               # Root component & routing
│       └── main.tsx              # App entry point
└── package.json                  # Root package manifest & scripts
```

---

## Prerequisites

- **Node.js** >= 18.x
- **npm** >= 9.x
- **MongoDB** instance (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **Cloudinary** account ([sign up](https://cloudinary.com/users/register/free))
- **Google Gemini API Key** ([get one](https://aistudio.google.com/apikey)) - for AI features

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Aashish733/MERN-Social.git
cd MERN-Social
```

### 2. Install dependencies

```bash
# Install root + backend dependencies
npm install

# Install frontend dependencies
cd frontend && npm install && cd ..
```

### 3. Configure environment variables

Create a `.env` file inside the `backend/` directory:

```bash
cp backend/.env.example backend/.env  # if example exists, otherwise create manually
```

See [Environment Variables](#environment-variables) for the full list of required variables.

### 4. Run in development mode

```bash
npm run dev
```

The server starts at `http://localhost:7000` by default. The frontend dev server runs via Vite on its own port during development.

### 5. Build for production

```bash
npm run build
npm start
```

This installs all dependencies, builds the React frontend into `backend/frontend/dist/`, and serves everything from the Express server.

---

## Environment Variables

Create a `backend/.env` file with the following variables:

| Variable | Description | Example |
|---|---|---|
| `PORT` | Server port | `7000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/mern-social` |
| `JWT_SECRET` | Secret key for JWT signing | `your_jwt_secret_key` |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | `your_cloud_name` |
| `CLOUDINARY_API_KEY` | Cloudinary API key | `123456789012345` |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | `your_api_secret` |
| `GEMINI_API_KEY` | Google Gemini API key | `AIza...` |

---

## Scripts

| Command | Description |
|---|---|
| `npm start` | Start the production server |
| `npm run dev` | Start the development server with hot reload (nodemon + tsx) |
| `npm run build` | Install all dependencies and build the frontend for production |

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register a new user (multipart form with profile picture) |
| `POST` | `/api/auth/login` | Login with email & password |
| `GET` | `/api/auth/logout` | Logout and clear session cookie |

### Users
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/user/me` | Get current user's profile |
| `GET` | `/api/user/:id` | Get a user's profile by ID |
| `PUT` | `/api/user/update-profile` | Update name, bio, or profile picture |
| `PUT` | `/api/user/update-password` | Change password |
| `POST` | `/api/user/follow/:id` | Follow or unfollow a user |
| `GET` | `/api/user/followdata/:id` | Get followers & following lists |
| `GET` | `/api/user/all` | Search users (query: `?search=name`) |

### Posts & Reels
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/post/new?type=post` | Create a new post (multipart form) |
| `POST` | `/api/post/new?type=reel` | Create a new reel (multipart form) |
| `GET` | `/api/post/all` | Get all posts and reels |
| `GET` | `/api/post/:id` | Get a single post by ID |
| `DELETE` | `/api/post/:id` | Delete a post |
| `PUT` | `/api/post/like/:id` | Like or unlike a post |
| `PUT` | `/api/post/comment/:id` | Add a comment to a post |
| `DELETE` | `/api/post/comment/:id?commentId=` | Delete a comment |
| `PUT` | `/api/post/edit/:id` | Edit a post's caption |

### Messaging
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/messages/send` | Send a message |
| `GET` | `/api/messages/:id` | Get all messages in a conversation |
| `GET` | `/api/chats` | Get all chat conversations for the current user |

### AI (Gemini)
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/ai/grammar` | Correct grammar & suggest professional tone |
| `POST` | `/api/ai/rewrite` | Rewrite message in a specified tone |
| `POST` | `/api/ai/summarize` | Summarize a conversation |
| `POST` | `/api/ai/smart-reply` | Generate smart reply suggestions |
| `POST` | `/api/ai/translate` | Translate a message to a target language |

> All endpoints except auth routes require authentication via JWT cookie.

---

## Real-Time Communication

The app uses **Socket.io** for real-time features:

- **Instant Messaging** - Messages are delivered in real-time without page refresh
- **Online Users** - The server tracks connected users and broadcasts online status
- **Connection Flow:**
  1. Client connects with `userId` as a handshake query parameter
  2. Server maps `userId` to `socketId` for targeted message delivery
  3. Online user list is broadcast to all connected clients
  4. On disconnect, the user is removed from the online list

---

## AI Features

MERN Social integrates **Google Gemini** to enhance the messaging experience:

| Feature | Description |
|---|---|
| **Grammar Correction** | Fixes grammar and suggests a more professional tone |
| **Tone Rewriting** | Rewrites messages in a specified tone (e.g., formal, friendly, humorous) |
| **Summarization** | Generates a summary of a conversation thread |
| **Smart Replies** | Suggests 3 natural-sounding reply options |
| **Translation** | Auto-detects language and translates to a target language |

---

## License

This project is licensed under the [ISC License](https://opensource.org/licenses/ISC).
