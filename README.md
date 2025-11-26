# CampusBook - University Resource Booking System

A web-based application for booking university resources like study rooms, labs, and equipment.

## Prerequisites

- **Node.js**

## Installation & Setup

### 1. Clone/Download the Repository
Ensure you have the project files on your local machine.

### 2. Backend Setup
The backend runs on Node.js and uses SQLite for the database.

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  **Environment Variables**:
    *   Create a `.env` file in the `backend` directory (you can copy `.env.example` if it exists).
    *   Add the following (or ensure it exists):
        ```env
        PORT=3000
        JWT_SECRET=your_super_secret_key_change_this
        DB_PATH=campusbook.db
        ```

### 3. Frontend Setup

1.  Open a **new terminal** window/tab.
2.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```

## Running the Application

You need to run **both** the backend and frontend servers simultaneously.

### 1. Start the Backend (Creates Database)
In your **backend** terminal:
```bash
npm start
```
*The server should start on `http://localhost:3000`. This will automatically create the `campusbook.db` file and necessary tables.*

### 2. Seed the Database (Optional)
**After starting the backend server at least once**, you can populate it with default users. 
Open a new terminal in the `backend` directory and run:
```bash
node seed_users.js
```
*This will create or update the 'admin' and 'student' accounts.*

### 3. Start the Frontend
In your **frontend** terminal:
```bash
npm run dev
```
*The application should be accessible at `http://localhost:5173` (or the URL shown in the terminal).*

## Usage & Credentials

Open your browser and go to `http://localhost:5173`.

### Default Accounts

| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin` | `admin` |
| **Student** | `student` | `password` |

### Features to Test
*   **Admin**: Login to `adminDash` to manage resources (add/edit/delete), view all bookings, and approve/reject requests.
*   **Student**: Login to `userDashboard` to browse resources, view availability, and make bookings.
*   **Guest**: Browse the landing page and sign up for a new account.

## Troubleshooting

*   **Images not loading?**
    *   Ensure you are running the latest version of the code. Images are now embedded in the frontend build.
*   **Database errors?**
    *   If you encounter "Foreign Key" errors or login issues, try clearing your browser cookies/local storage and restarting the backend server.
    *   Re-run `node seed_users.js` in the backend folder to reset user accounts.
