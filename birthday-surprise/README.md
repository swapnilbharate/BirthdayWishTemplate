# A Journey For Aishwarya - MERN Stack Birthday Surprise

A cinematic, interactive, and emotional birthday surprise web application built with the MERN stack.

## Architecture
- **Frontend**: React (Vite), TailwindCSS, Framer Motion, GSAP, Canvas Confetti, Howler.js.
- **Backend**: Node.js, Express, MongoDB Atlas, Mongoose, JWT.

## Features
- **Animations & Interactivity**: Floating balloons, a custom heart cursor, interactive cake blowing, and opening gifts.
- **Music & Sound**: Global music player with soft instrumental music.
- **Booking Flow**: Multi-step calendar and location selector with smooth transitions.
- **Admin Dashboard**: Secured via JWT cookies to view response data.

## Getting Started

### 1. Backend Setup
1. Navigate to the backend directory:
   \`\`\`bash
   cd birthday-surprise/backend
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Create a \`.env\` file based on \`.env.example\` and provide your MongoDB URI and a secret for JWT.
4. Start the server:
   \`\`\`bash
   npm run dev
   \`\`\`
   The server will run on port \`5000\`.

### 2. Frontend Setup
1. Navigate to the frontend directory:
   \`\`\`bash
   cd birthday-surprise/frontend
   \`\`\`
2. Install dependencies (ensure you have installed the ones scaffolded):
   \`\`\`bash
   npm install
   \`\`\`
3. Start the dev server:
   \`\`\`bash
   npm run dev
   \`\`\`
4. Visit \`http://localhost:5173\`

## Admin Dashboard
Access the admin dashboard at \`/admin-secret-route-123\`. You will need to write a quick script or insert a document into your MongoDB \`admins\` collection to login, as the registration route is disabled by default for security.

*Made Especially For Aishwarya ❤️ By Swapnil*
