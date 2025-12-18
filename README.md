🧪 AI Trade-Off Experiment Platform

A specialized, web-based research instrument designed to study Human-AI Interaction (HAI) dynamics. This platform facilitates controlled psychological experiments regarding user trust, effort trade-offs, and reliance on AI assistants during cognitive tasks.

📋 Project Overview

This application is a self-contained experiment environment that guides participants through a multi-stage workflow: Demographics $\to$ Task Instructions $\to$ Experimental Task $\to$ Post-Task Survey.

It is engineered to capture high-granularity telemetry data without disrupting the user experience, providing researchers with deep insights into participant behavior beyond simple outcome metrics.

Key Research Capabilities

Condition Randomization: Automatically assigns participants to experimental groups (e.g., No AI, Automated AI, Tunable AI) and AI personas (Familiar vs. Unfamiliar).

Simulated AI Environment: Features a mock Large Language Model (LLM) interface with configurable latency and response generation, ensuring consistent stimuli across participants.

Granular Telemetry: Tracks tab switching behavior, time-on-task, scroll depth, and interaction events (clicks, pastes, slider adjustments) with millisecond precision.

Session Recording: Integrated PostHog session replay (masked for privacy) allows researchers to qualitative analyze participant workflow during the critical task phase.

🏗️ Technical Architecture

The platform is built on a modern, type-safe stack designed for reliability and ease of deployment.

Frontend

React 19 & TypeScript: Component-based architecture for maintainability and complex state management.

Vite: High-performance build tool ensuring fast load times for participants.

Tailwind CSS: Utility-first styling for a clean, academic, and distraction-free UI.

Backend & Data

Firebase Authentication: Anonymous authentication to maintain participant privacy while securing database access.

Cloud Firestore: NoSQL database for real-time syncing of experiment state and event logs.

PostHog: Advanced product analytics for session replay and heatmap generation.

🧬 Experiment Design

The platform currently supports a 3x2 Factorial Design (customizable via src/services/experimentService.ts).

Independent Variables

AI Autonomy Level:

no_ai: Control group; text editor and source text only.

automated_ai: One-click summary generation.

tradeoff_ai: Users must adjust parameters (Speed, Quality, Trust) to "tune" the AI.

AI Familiarity:

familiar: Interface mimics ChatGPT.

unfamiliar: Generic, sterile bot interface.

Data Collection Metrics

The system logs events to Firestore in the experiments/{uid}/events subcollection:

Navigation: Tab switches (Tab_Switch) with dwell time.

Engagement: Scroll depth on source text (Article_Scroll).

AI Usage: Prompt generation counts, latency acceptance, and parameter tuning (Slider_Adjusted).

Performance: Final word count, editing behavior, and copy-paste frequency.

Psychometrics: Pre/Post-task survey responses (Likert scales).

🚀 Getting Started

Prerequisites

Node.js (v18+)

Docker (Optional, for containerized deployment)

Firebase Project (Firestore & Auth enabled)

Local Development

Clone the repository

git clone [https://github.com/your-username/ai-experiment-platform.git](https://github.com/your-username/ai-experiment-platform.git)
cd ai-experiment-platform


Install dependencies

npm install


Configure Environment
Create a .env.local file in the root directory:

VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
# ... other firebase config
VITE_PUBLIC_POSTHOG_KEY=your_posthog_key
VITE_PUBLIC_POSTHOG_HOST=[https://us.i.posthog.com](https://us.i.posthog.com)


Run the application

npm run dev


Docker Deployment

For consistent deployment across different research lab machines:

docker-compose up --build


The app will be available at http://localhost:5959.

📊 Admin & Data Export

The platform includes a built-in Administrator Dashboard for monitoring data collection progress.

Access: Navigate to /admin (e.g., http://localhost:5959/admin).

Features:

Real-time view of completed sessions.

Summary of experimental conditions per participant.

One-click CSV Export for direct import into SPSS, R, or Python/Pandas.

🔒 Privacy & Compliance

Mobile Blocker: Automatically detects and blocks mobile devices to ensure experimental consistency.

Consent Management: Built-in modular phases for Welcome/Consent screens.

Privacy-First Recording: PostHog integration is configured to mask text inputs by default, capturing interaction patterns without recording sensitive keystrokes.

📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

Built for academic research. For collaboration inquiries, please contact [Your Name/Lab].