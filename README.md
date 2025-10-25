# ServeSphere

## Project Description
ServeSphere is a platform dedicated to empowering Non-Governmental Organizations (NGOs) by connecting them with passionate volunteers and generous donors. This project aims to increase the visibility of NGOs, streamline their operations, and facilitate impactful contributions from individuals.

## Table of Contents
1.  [Features](#features)
2.  [Getting Started](#getting-started)
    *   [Prerequisites](#prerequisites)
    *   [Installation](#installation)
3.  [Configuration (.env files)](#configuration-env-files)
4.  [Running the Application](#running-the-application)
    *   [MongoDB Setup](#mongodb-setup)
    *   [Backend Server](#backend-server)
    *   [Frontend (User-facing)](#frontend-user-facing)
    *   [NGO Admin Panel](#ngo-admin-panel)
5.  [Usage](#usage)
6.  [Technologies Used](#technologies-used)

## Features
*   **NGO Listings**: Verified NGOs can create profiles to showcase their mission, projects, and needs.
*   **Volunteer Matching**: Connects individuals with volunteer opportunities based on interests and skills.
*   **Secure Donations**: Facilitates secure online donations to chosen NGOs via Razorpay.
*   **NGO Dashboard**: A dedicated dashboard for NGOs to manage their profiles, projects, and track donations.
*   **User Authentication**: Secure login and registration for users and NGOs.

## Getting Started
To get a local copy up and running, follow these simple steps.

### Prerequisites
Make sure you have the following installed:
*   Node.js (LTS version recommended)
*   npm (Node Package Manager) or Bun
*   MongoDB (Community Server)

### Installation
1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/ServeSphere.git
    cd ServeSphere
    ```
2.  **Install root dependencies:**
    ```bash
    npm install # or bun install
    ```
3.  **Install server dependencies:**
    ```bash
    cd server
    npm install # or bun install
    cd ..
    ```
4.  **Install NGO Admin dependencies:**
    ```bash
    cd ngo-admin
    npm install # or bun install
    cd ..
    ```

## Configuration (.env files)
This project uses `.env` files to manage environment variables. You will need to create `.env` files in two locations:

1.  **Root Directory (`./.env`)**
    This `.env` file is for the main frontend application.
    ```env
    VITE_GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
    VITE_CLIENT_URL=http://localhost:5173
    ```

2.  **Server Directory (`./server/.env`)**
    This `.env` file is for the backend server.
    ```env
    MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
    JWT_SECRET=YOUR_JWT_SECRET_KEY
    RAZORPAY_KEY_ID=YOUR_RAZORPAY_KEY_ID
    RAZORPAY_KEY_SECRET=YOUR_RAZORPAY_KEY_SECRET
    GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
    GOOGLE_CLIENT_SECRET=YOUR_GOOGLE_CLIENT_SECRET
    CLIENT_URL=http://localhost:5173
    NGO_ADMIN_URL=http://localhost:5174
    ```
    *   Replace `YOUR_MONGODB_CONNECTION_STRING` with your MongoDB connection URI (e.g., `mongodb://localhost:27017/servesphere`).
    *   Replace `YOUR_JWT_SECRET_KEY` with a strong, random string for JWT token signing.
    *   Obtain `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` from your Razorpay account.
    *   Obtain `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` from Google Cloud Console for OAuth.
    *   `CLIENT_URL` should be the URL where your main frontend runs (default: `http://localhost:5173`).
    *   `NGO_ADMIN_URL` should be the URL where your NGO admin panel runs (default: `http://localhost:5174`).

## Running the Application

### MongoDB Setup
Ensure your MongoDB server is running. If you have it installed locally, you can usually start it with:
```bash
sudo systemctl start mongod # For Linux
# Or follow instructions for your OS
```

### Backend Server
Navigate to the `server` directory and start the backend:
```bash
cd server
npm run dev # or bun run dev
```
The server will typically run on `http://localhost:5000`.

### Frontend (User-facing)
Navigate back to the root directory and start the main frontend application:
```bash
cd ..
npm run dev # or bun run dev
```
The user-facing application will typically run on `http://localhost:5173`.

### NGO Admin Panel
Navigate to the `ngo-admin` directory and start the NGO administration panel:
```bash
cd ngo-admin
npm run dev # or bun run dev
```
The NGO admin panel will typically run on `http://localhost:5174`.

## Usage
*   **User-facing application**: Access the main platform at `http://localhost:5173` to browse NGOs, donate, and volunteer.
*   **NGO Admin Panel**: NGOs can log in and manage their profiles, projects, and donations at `http://localhost:5174`.

## Technologies Used
*   **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
*   **Backend**: Node.js, Express.js, TypeScript, MongoDB, Mongoose
*   **Payment Gateway**: Razorpay
*   **Authentication**: JWT, Google OAuth
