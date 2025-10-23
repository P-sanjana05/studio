# Neighbourly - Help Your Community

This is a Next.js application called "Neighbourly," designed to connect neighbours who need help with volunteers within the same community. It's built to be simple, language-friendly, and usable by people of all ages.

This MVP is built with a mock backend, meaning all data is stored and retrieved from memory and local storage. This allows for rapid UI development and prototyping. It can be connected to a real backend like Supabase or Firebase in the future.

## Core Features Implemented

*   **User Authentication**: Secure user authentication (mocked) using email and password. Includes profile setup with name, location, and language preference.
*   **Help Request Posting**: Users can post help requests with a title, description, category, and urgency level.
*   **Volunteer Task Acceptance**: Volunteers can accept help requests, which initiates a private chat with the requester.
*   **Real-time Chat with AI Translation**: A real-time chat interface where messages can be translated into the user's preferred language using GenAI.
*   **Task Completion Flow**: A simple flow for volunteers and requesters to mark tasks as complete.
*   **Points and Ratings**: A basic points system where volunteers earn points for completed tasks. A leaderboard displays top volunteers.
*   **Multilingual UI**: A multilingual user interface with support for English, Hindi, and Telugu.
*   **Responsive Design**: A responsive layout that works on desktop and mobile devices, featuring a collapsible sidebar for navigation.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Tech Stack

*   **Framework**: Next.js 15 (with App Router)
*   **Styling**: Tailwind CSS
*   **UI Components**: shadcn/ui
*   **Language**: TypeScript
*   **AI**: Google Genkit for chat translation
*   **Icons**: Lucide React
