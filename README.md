Savings Split App – Backend
📌 Project Overview

The Savings Split Backend is built using Node.js, Express.js, and MongoDB.
It handles API requests, database operations, and business logic for splitting savings amounts.

This backend connects to a local MongoDB database and provides REST APIs for managing savings data.

🛠️ Tech Stack

Node.js

Express.js

MongoDB

Mongoose

Dotenv

CORS

savings-backend/
│
├── server.js # Main server file
├── .env # Environment variables
├── package.json # Project dependencies
├── models/ # Database models
├── routes/ # API routes
└── README.md # Documentation file

Environment Variables

Create a .env file inside the backend folder:

MONGO_URI=mongodb://127.0.0.1:27017/savings-app
PORT=5000

🗄️ Database Structure
Database Name:

savings-app

Example Collection: savings
Field Name Type Description
\_id ObjectId Unique ID
amount Number Total savings amount
createdAt Date Record creation time

How to Run Backend
Step 1: Install Dependencies
npm install

Step 2: Start MongoDB
Open new terminal and run:
mongod

Step 3: Start Server
Inside backend folder:
node server.js

If successful, you will see:

Server running on port 5000
MongoDB Connected

🌐 API Example

Example endpoint:

POST /api/split

This API splits the savings amount and stores it in the database.

Developer Notes

Make sure MongoDB is running before starting the server.

Do not commit the .env file to GitHub.

Use Postman to test APIs.

Backend runs on:
http://localhost:5000

📌 Future Improvements

Add authentication

Add validation

Add transaction history

Deploy backend to cloud server

👨‍💻 Author

Akshay Bade
Savings Split Application
