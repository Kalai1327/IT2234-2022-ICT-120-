Smart Lab Equipment Booking System

1.Project Title :
    Smart Lab Equipment Booking System

2.Problem Statement :
    Manual lab equipment booking processes often cause confusion, scheduling conflicts, and double booking of equipment. This creates difficulties 
    for students and staff when managing laboratory resources efficiently.

3.Proposed Solution :
    This system provides a RESTful API-based booking platform that allows users to reserve lab equipment using a time-slot booking system. The system prevents overlapping bookings and ensures efficient equipment management.

4.Features :
    Create booking for lab equipment
    View all bookings
    Update booking details
    Delete bookings
    Prevent double booking using time-slot validation
    MongoDB database integration
    Input validation and error handling

5.Technologies Used :
    Node.js
    Express.js
    MongoDB
    Mongoose
    Postman
    GitHub

6.API Endpoints :

| Method | Endpoint          | Description      |
| ------ | ----------------- | ---------------- |
| POST   | /api/bookings     | Create booking   |
| GET    | /api/bookings     | Get all bookings |
| PUT    | /api/bookings/:id | Update booking   |
| DELETE | /api/bookings/:id | Delete booking   |

7.Setup Instructions :
    Install Dependencies :- npm install
    Start Development Server :- npm run dev

8.How to Run the Project :
    Clone the repository
    Open terminal in project folder
    Install dependencies using :- npm install
    Start the server :- npm run dev
    Test API endpoints using Postman

9.Testing : 
    GET requests
    POST requests
    PUT requests
    DELETE requests
    Double booking conflict validation

10.Database :
    MongoDB was used as the database system to store booking information securely and efficiently.

11.Author :
    Your Name
