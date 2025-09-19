# Bobyard Full Stack Engineer Challenge: Comments 
This is my submission for the Bobyard Full Stack Engineer Challenge: Comments project. For the sake of time, parts of this project were written with the assistance of AI tools for generating boilerplate code, explanations, and debugging help. If given more time, I would have explored using Django Rest framework with PostgreSQL. While I haven't had any direct experience working with them yet, working on this challenge encourages me to learn more!

### Overview
* **Backend**: Express.js server (server.js)
* **Frontend**: React app that fetches, displays, adds, edits, and deletes comments using Axios

### Requirements
Please have these installed:
* [Node.js](https://nodejs.org/)
* npm

### Setup
1. Extract folder
- On Windows: right-click `bobyard.zip` → "Extract All..."
- On Mac: double-click `bobyard.zip`
- On Linux: run `unzip bobyard.zip`

2. Set up backend (Express)
```
cd bobyard
npm install
node server.js
```

3. Set up frontend (React)
```
cd bobyard/client
npm install
npm start
```

### Instructions
1. Go to http://localhost:3000 in your browser.
2. The frontend will fetch comments from http://localhost:5000/comments.
3. You can add, edit, and delete comments.
