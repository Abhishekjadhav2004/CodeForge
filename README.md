💻 CodeForge – MERN Stack Coding Platform

An interactive full-stack platform that helps developers strengthen their DSA and programming skills through structured problem-solving, AI assistance, video learning and real-time collaboration.
Demo Video: <add-link> | Author: Abhishek Jadhav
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

🛠 Tech Stack
Layer	Technology
Frontend	React.js, React Router, Axios, Monaco Editor, CSS/Tailwind
Backend	Node.js, Express.js
Database	MongoDB with Mongoose ODM
Real-time	Socket.io
Auth	JWT, Google OAuth, GitHub OAuth (Passport.js)
External APIs	YouTube Data API v3, AI/LLM API
Tools	Git/GitHub, Postman, VS Code, Code0 extension
🏗 Application Architecture

