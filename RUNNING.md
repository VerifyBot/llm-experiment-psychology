# Running the Experiment Platform

You can run this application either locally with Node.js or using Docker.

## Prerequisites

1.  **Firebase Project:**
      * Create a project at [console.firebase.google.com](https://console.firebase.google.com).
      * Enable **Authentication** (enable "Anonymous" sign-in provider).
      * Enable **Firestore Database** (start in Test Mode for development).
      * Get your web configuration object (API Key, Project ID, etc.).

2.  **Environment Variables:**
      Create a `.env.local` file in the root directory with your Firebase config:

      ```env
      VITE_FIREBASE_API_KEY=your_api_key
      VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
      VITE_FIREBASE_PROJECT_ID=your_project_id
      VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
      VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
      VITE_FIREBASE_APP_ID=your_app_id
      ```

## Option 1: Running with Docker Compose (Recommended)

This is the easiest way to run the application locally with hot reload.

1.  Make sure you have Docker and Docker Compose installed.

2.  Start the application:

    ```bash
    docker-compose up
    ```

3.  Open `http://localhost:3000` in your browser.

4.  To stop the application:

    ```bash
    docker-compose down
    ```

## Option 2: Running with Docker (Manual)

1.  Build the Docker image:

    ```bash
    docker build -t experiment-platform .
    ```

2.  Run the container:

    ```bash
    docker run -p 3000:3000 --env-file .env.local experiment-platform
    ```

3.  Open `http://localhost:3000` in your browser.

## Option 3: Running Locally (Node.js)

1.  Install dependencies:

    ```bash
    npm install
    ```

2.  Run the development server:

    ```bash
    npm run dev
    ```

3.  Open `http://localhost:3000` in your browser.

## Admin Panel

Access the admin dashboard at: `http://localhost:3000/admin`

The admin panel displays:
- All completed experiment sessions
- Tab usage statistics (swap counts and time spent)
- Final summaries submitted by participants
- Export to CSV functionality

## Production Deployment

For production deployment:

1.  **Build the application:**

    ```bash
    npm run build
    ```

2.  **Serve the built files** from the `dist/` directory using a static file server or hosting platform (Vercel, Netlify, Firebase Hosting, etc.).

3.  **Update Firestore Security Rules** to restrict access appropriately for production.

4.  **Disable DevConfig** by setting an environment variable or removing it from the App component.

## Firestore Structure

The application creates the following Firestore structure:

```
experiments/
  {uid}/
    - conditionGroup: string
    - aiFamiliarity: string
    - articleId: string
    - articleContent: string
    - phase: string
    - status: 'in_progress' | 'completed'
    - tabStats: object
    - preSurveyData: object
    - postSurveyData: object
    - taskData: object
    - timestamps...
    
    events/
      {eventId}/
        - event: string
        - timestamp: timestamp
        - data: object
```

## Troubleshooting

- **Firebase errors**: Verify your `.env.local` file has correct credentials
- **Port already in use**: Change the port in `vite.config.ts` and `docker-compose.yml`
- **Module not found**: Run `npm install` to install dependencies