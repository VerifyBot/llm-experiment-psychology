# Running the Experiment Platform

You can run this application either locally with Node.js or using Docker.

## Prerequisites

1.  **Firebase Project:**
      * Create a project at [console.firebase.google.com](https://console.firebase.google.com).
      * Enable **Authentication** (enable "Anonymous" sign-in provider).
      * Enable **Firestore Database** (start in Test Mode for development).
      * Get your web configuration object (API Key, Project ID, etc.).

## Option 1: Running with Docker (Recommended)

1.  Create a `.env.local` file in the root directory with your Firebase config:

    ```env
    VITE_FIREBASE_API_KEY=your_api_key
    VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
    VITE_FIREBASE_PROJECT_ID=your_project_id
    VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
    VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
    VITE_FIREBASE_APP_ID=your_app_id
    ```

2.  Build the Docker image:

    ```bash
    docker build -t experiment-platform .
    ```

3.  Run the container:

    ```bash
    docker run -p 3000:3000 --env-file .env.local experiment-platform
    ```

4.  Open `http://localhost:3000` in your browser.

## Option 2: Running Locally (Node.js)

1.  Install dependencies:

    ```bash
    npm install
    ```

2.  Set up your `.env.local` file as shown above.

3.  Run the development server:

    ```bash
    npm run dev
    ```

4.  Open `http://localhost:3000` in your browser.

## Admin Panel

Access the admin dashboard at: `http://localhost:3000/admin`