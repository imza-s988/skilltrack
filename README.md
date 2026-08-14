# SkillTrack - Study Session Manager

SkillTrack is a MERN stack web application that helps students track and manage their study sessions.

## Tech Stack

1. React.js: Used for building the front-end user interface.
2. Redux Toolkit: Used to manage app data like auth state and sessions using createSlice and createAsyncThunk.
3. Node.js and Express.js: Used to create the back-end APIs and handle server logic.
4. MongoDB and Mongoose: Used as the database to store user and study session details.

## Project Structure and File Roles

### Client Folder (Front-end)

1. src/App.jsx: Main layout component that sets up pages and navigation routes.
2. src/main.jsx: Renders the React app and wraps it with the Redux provider.
3. src/app/store.js: Central store that holds all Redux slices.
4. src/features/auth/authSlice.js: Handles user login logic using createAsyncThunk.
5. src/features/sessions/sessionSlice.js: Handles fetch, add, edit, and delete actions for study sessions.
6. src/pages/Login.jsx: Page containing the login form for users.
7. src/pages/EditSession.jsx: Page to update and edit existing study session details.
8. src/pages/NotFound.jsx: Custom 404 page displayed when a user visits an invalid route.
9. src/components/Navbar.jsx: Displays top navigation bar and logout option.
10. src/components/ProtectedRoute.jsx: Blocks unauthorized users from private pages.
11. src/components/AddSessionForm.jsx: Form that uses local useState to collect session inputs.
12. src/components/SessionCard.jsx: Card UI to display session details nicely.
13. src/api/axios.js: Configures main backend API base URL for network requests.

### Server Folder (Back-end)

1. server.js: Main server entry file that connects to MongoDB and starts Express.
2. models/User.js: Database structure for user data.
3. models/Session.js: Database structure for study session data.
4. routes/authRoutes.js: URL paths for user authentication.
5. routes/sessionRoutes.js: URL paths for study session operations.
6. middleware/logger.js: Middleware to log incoming requests and track server activity.

## How to Run

### 1. Back-end Setup:
1. Open terminal: cd server
2. Install packages: npm install
3. Start back-end: npm run dev

### 2. Front-end Setup:
1. Open terminal: cd client
2. Install packages: npm install
3. Start front-end: npm run dev
4.