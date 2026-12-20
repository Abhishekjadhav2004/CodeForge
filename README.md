💻 CodeForge – MERN Stack Coding Platform

An interactive full-stack platform that helps developers strengthen their DSA and programming skills through structured problem-solving, AI assistance, video learning and real-time collaboration.
Demo Video: https://drive.google.com/file/d/1VY3t-j-Zcrsk2yY8xStjNZXW5mTOobQs/view?usp=drive_link | Author: Abhishek Jadhav
📌 Table of Contents
Problem Statement
Features
User Workflows
Tech Stack
Application Architecture
Database Design
API Reference
Project Structure
Setup & Installation
Running the Application
Validation & Error Handling
Testing
Screenshots
AI Development Experience (Code0)
Known Limitations
Future Improvements
🎯 Problem Statement

Learners preparing for coding interviews use many disconnected tools: one site for problems, YouTube for lectures, a spreadsheet for tracking progress, and a separate tool for pair programming. This fragmentation breaks focus and makes progress hard to measure.

CodeForge solves this by bringing everything into one platform:

Practice problems organised by topic and difficulty
Video lectures linked to each topic
An AI tutor that gives hints (not just answers)
Progress tracking, analytics and a leaderboard
Real-time collaborative coding for pair programming
✨ Features
Core Learning
📚 Topic-wise DSA problems (Arrays, Strings, Linked List, Trees, Graphs, DP, etc.) with Easy / Medium / Hard levels
💡 Monaco Code Editor – syntax highlighting, auto-completion, dark/light themes
🎥 Video explanations & reference solutions per problem
📺 YouTube API integration – lecture-based learning resources fetched per topic
AI Tutor
🤖 Progressive problem-solving hints (without spoiling the full solution)
⏱️ Time & space complexity guidance
🎯 Adaptive learning support based on user performance
User Dashboard
📊 Progress tracking and submission history
🔖 Bookmarked problems
🏃 Custom sprints (user-defined goal sets)
🏆 Leaderboard and performance analytics
Authentication & Security
🔐 JWT authentication (access token)
🔑 Google & GitHub OAuth login
🔒 Password hashing, protected routes, role-based access
⚡ CodeForge Studio (Real-time Collaboration)
👥 Multi-user live code editing
🔄 Real-time synchronisation via Socket.io
💬 Built-in chat for pair programming sessions
🔁 User Workflows

1. Practice workflow Register/Login → Browse problems by topic/difficulty → Open problem → Write code in Monaco → Submit → View result → Progress & leaderboard update

2. Learning workflow Pick a topic → Watch YouTube lecture → Attempt problems → Ask AI tutor for a hint → Review reference solution/video

3. Collaboration workflow (CodeForge Studio) Create a session → Share room ID/link → Partner joins → Live co-editing + chat → Session ends

4. Tracking workflow Dashboard → View submission history → Bookmarks → Create a custom sprint → Monitor analytics

🛠 Tech Stack: 
Frontend :	React.js, React Router, Axios, Monaco Editor, CSS/Tailwind
Backend	: Node.js, Express.js
Database : MongoDB with Mongoose ODM
Real-time	: Socket.io
Auth	: JWT, Google OAuth, GitHub OAuth (Passport.js)
External APIs : 	YouTube Data API v3, AI/LLM API
Tools : 	Git/GitHub, Postman, VS Code, Code0 extension

🏗 Application Architecture

<img width="2392" height="1374" alt="mermaid-diagram (2)" src="https://github.com/user-attachments/assets/eae9fbca-c16c-4dff-a9c6-56e4dddb4be4" />

# Real-time collaboration architecture
<img width="1408" height="536" alt="mermaid-diagram (3)" src="https://github.com/user-attachments/assets/0b42a4ad-5ada-4473-8aca-3b196a56d51c" />

🔌 API Reference

Base URL: /api

Module	Method	Endpoint	Description	Auth
Auth	POST	/auth/register	Register new user	❌
Auth	POST	/auth/login	Login, returns JWT	❌
Auth	GET	/auth/google , /auth/github	OAuth login	❌
Auth	GET	/auth/me	Current user profile	✅
Problems	GET	/problems?topic=&difficulty=	List/filter problems	✅
Problems	GET	/problems/:id	Problem details	✅
Submissions	POST	/submissions	Submit solution	✅
Submissions	GET	/submissions/me	Submission history	✅
Bookmarks	POST/DELETE	/bookmarks/:problemId	Add/remove bookmark	✅
Sprints	GET/POST	/sprints	List/create sprints	✅
Leaderboard	GET	/leaderboard	Top users	✅
Analytics	GET	/analytics/me	Personal stats	✅
AI Tutor	POST	/ai/hint	Get hint / complexity guidance	✅
Videos	GET	/videos?topic=	YouTube lectures for a topic	✅
Studio	POST	/studio/create	Create collaboration room	✅

Socket.io events: join-room, leave-room, code-change, code-update, chat-message, user-joined, user-left

✏️ Match these routes to your actual route files.

📁 Project Structure
codeforge/
├── client/                     # React frontend
│   ├── public/
│   └── src/
│       ├── components/         # Reusable UI (Navbar, Editor, ProblemCard...)
│       ├── pages/              # Login, Dashboard, Problems, Studio...
│       ├── context/            # AuthContext
│       ├── hooks/              # Custom hooks
│       ├── services/           # Axios API calls
│       └── App.jsx
├── server/                     # Node + Express backend
│   ├── config/                 # DB, passport, env config
│   ├── controllers/
│   ├── middleware/             # auth, validate, errorHandler
│   ├── models/                 # Mongoose schemas
│   ├── routes/
│   ├── services/               # AI, YouTube logic
│   ├── sockets/                # Studio socket handlers
│   ├── tests/
│   └── server.js
├── .env.example
└── README.md

⚙️ Setup & Installation
Prerequisites
Node.js v18+
MongoDB (local or MongoDB Atlas)
Git
Google/GitHub OAuth credentials, YouTube API key, AI API key
1. Clone
bash
git clone https://github.com/<your-username>/codeforge.git
cd codeforge
2. Install dependencies
bash
cd server && npm install
cd ../client && npm install
3. Environment variables

Create server/.env (see .env.example):

env
   
PORT=3000

DB_CONNECTION_STRING=mongodb+srv://abhi12345:Abhi%4012345@cluster0.xprrmkw.mongodb.net/Hackforg

JWT_KEY=21ddc1af1496e4f1453c17d1447ccad0fa3e43b79178309d023cb51a8e879eaa

REDIS_URL="rediss://default:gQAAAAAAATzOAAIgcDFjNDg2NDVhNDRmNjY0MDMzODFiMzQ1NTk2NTg1Yzk1Nw@safe-garfish-81102.upstash.io:6379"

JUDGE0_URL=https://judge0-ce.p.rapidapi.com/submissions
X_RAPID_API_KEY=e5a8e7194amsh84ef2c886858e46p12ed0ajsnb5bc8777b3d5
X_RAPID_API_KEY_PRIM=
X_RAPID_API_HOST=judge0-ce.p.rapidapi.com  

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REDIRECT_URI=http://localhost:3000/authentication/google/callback



GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
GITHUB_REDIRECT_URI=

FRONTEND_ORIGIN=http://localhost:5173

EMAIL_USER =abhijitj293@gmail.com
EMAIL_PASS=Abhi@12345

AI_API_KEY=AIzaSyBgWl7gpowNwDoFtZmHvg0t1WEWsK28DTY

CLOUDINARY_CLOUD_NAME=dpfsrualx
CLOUDINARY_API_KEY=852623167487658
CLOUDINARY_API_SECRET=YhKCjcXOYr_dbqbqNMtzECvB-_Q

Create client/.env:

env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
4. (Optional) Seed sample data
bash
cd server && npm run seed
▶️ Running the Application

Backend

bash
cd server
npm run dev        # http://localhost:5000

Frontend

bash
cd client
npm run dev        # http://localhost:5173

Open http://localhost:5173 in your browser. To test CodeForge Studio, open the app in two browser windows and join the same room.

🛡 Validation & Error Handling
Input validation on all write endpoints (e.g. express-validator / Joi): email format, password strength, required fields
Centralised error middleware returning consistent JSON: { success: false, message, errors }
HTTP status codes: 400 bad input, 401 unauthenticated, 403 forbidden, 404 not found, 409 duplicate, 500 server error
Duplicate-user checks, safe handling of invalid ObjectIds, and graceful handling of third-party API failures (YouTube/AI) with fallback messages
Frontend: form validation, loading and error states, protected routes redirecting unauthenticated users
🧪 Testing
Manual workflow testing
#	Workflow	Expected Result	Status
1	Register with valid details	Account created, JWT returned	✅
2	Register with duplicate email	409 error shown	✅
3	Login with wrong password	401 error shown	✅
4	Google/GitHub OAuth login	Redirect and logged in	✅
5	Filter problems by topic/difficulty	Correct list returned	✅
6	Submit solution	Saved in DB, stats updated	✅
7	Bookmark / unbookmark	DB updated, UI reflects	✅
8	Create custom sprint	Sprint stored for user	✅
9	Access protected route without token	401 returned	✅
10	Studio: two users editing	Changes sync in real time	✅
11	Studio: chat message	Delivered to all participants	✅

✏️ Only keep ✅ for tests you have genuinely run. Mark failures honestly.

API testing

All endpoints were tested with Postman (collection in /docs/postman), verifying status codes, response bodies and corresponding MongoDB documents.

Automated tests (optional but recommended)
bash
cd server
npm test           # Jest + Supertest for auth and problem APIs
Bugs found & fixed
Bug	Cause	Fix
<describe a real bug>	<cause>	<fix>
📸 Screenshots
Page	Screenshot
Landing / Login	![Login](docs/screenshots/login.png)
Problem List	![Problems](docs/screenshots/problems.png)
Code Editor	![Editor](docs/screenshots/editor.png)
AI Tutor	![AI](docs/screenshots/ai-tutor.png)
Dashboard	![Dashboard](docs/screenshots/dashboard.png)
Leaderboard	![Leaderboard](docs/screenshots/leaderboard.png)
CodeForge Studio	![Studio](docs/screenshots/studio.png)

🎥 Demo video: <YouTube/Drive link – 2 to 3 minutes>

🤖 AI Development Experience (Code0)

I used the Code0 VS Code extension as an AI pair-programmer throughout development, for understanding code, generating boilerplate, debugging, refactoring and testing. I treated its output as a draft: I reviewed every suggestion, tested it, and modified it where needed.

Code0 Usage Log

⚠️ Fill this section with what you actually did. The examples below show the expected format and level of detail. Replace them with your real experiences, because evaluators will ask about them.

1. <Example: Debugging Socket.io sync issue in CodeForge Studio>
Prompt given to Code0: "Code changes from user A are echoing back to A and causing cursor jumps. Find the cause."
How it helped: Pointed out that I was broadcasting to the whole room including the sender, and suggested socket.to(roomId).emit().
What I verified independently: Tested with two browser windows, checked the socket event logs, and confirmed there was no duplicate update.
Outcome: Sync works smoothly with no echo.
2. <Example: Refactoring auth middleware and centralised error handler>
Prompt: "Refactor repeated try/catch in controllers into a reusable error handler."
How it helped: Suggested an asyncHandler wrapper and a global error middleware.
Verified: Triggered invalid IDs, missing tokens and DB errors via Postman to check consistent responses.
Outcome: Cleaner controllers and uniform error format.
3. <Example: Generating API validation>
Prompt: "Add validation for the submission endpoint."
How it helped: Generated validation rules for the required fields.
Verified: Sent malformed payloads and adjusted rules for language and code length limits.
Outcome: Invalid requests return clear 400 messages.
4. <Example: Writing unit/API tests>
Prompt: "Write Jest + Supertest tests for login and register."
How it helped: Produced the test skeleton and edge cases.
Verified: Ran the suite, fixed an incorrect mock, confirmed that tests fail when I deliberately break the code.
Outcome: Auth flow covered by automated tests.
5. <Example: Understanding and optimising a MongoDB query>
Prompt: "Why is my leaderboard query slow? Suggest improvements."
How it helped: Recommended an index on score and projection of only the required fields.
Verified: Compared response time before and after, and checked with explain().
Outcome: Faster leaderboard response.
Reflection

Code0 sped up boilerplate and debugging, but the architecture, the schema design and final decisions were mine. I can explain each module, including the authentication flow, socket events and database queries.

⚠️ Known Limitations
Code execution is limited to <describe: e.g. predefined test cases / sandbox not fully isolated>
Studio uses <last-write-wins> synchronisation; heavy simultaneous edits on the same line may conflict (no CRDT/OT yet)
AI tutor responses depend on the third-party API's availability and rate limits
YouTube API has a daily quota
No email verification or password reset yet
Limited automated test coverage on the frontend
🚀 Future Improvements
Sandboxed multi-language code execution (Docker)
CRDT-based (Yjs) conflict-free collaboration
Video/voice calls in Studio
Contests and discussion forums
Redis caching for leaderboard
CI/CD with GitHub Actions and Docker deployment



