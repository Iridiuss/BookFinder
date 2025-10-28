📚 BookFinder — Personalized Book Discovery App
🌟 Overview

BookFinder is a React web app that lets users discover, search, and explore books based on their favorite genres. It uses Firebase Authentication for secure Google login and integrates the OpenLibrary API to fetch real-time book details including titles, authors, and summaries.

🚀 Features

✅ Google Sign-In with Firebase Auth — Seamless and secure login experience.
✅ Genre Selection — Users can select preferred genres on first login.
✅ Dynamic Book Feed — Personalized recommendations powered by OpenLibrary.
✅ Book Details Modal — Displays author info, high-quality cover, and summary.
✅ Search Functionality — Find any book by title instantly.
✅ Responsive UI — Clean and adaptive interface built with React and inline CSS.

🧩 Tech Stack
Category	Technologies Used
Frontend	React (Create React App), Axios
Backend / Auth	Firebase Authentication
API Integration	OpenLibrary API
Styling	Inline CSS (for simplicity & reusability)

🛠️ Installation & Setup
Clone this repository:

```bash
git clone https://github.com/Iridiuss/BookFinder.git
cd book-finder
```

Install dependencies:

```bash
npm install
```

Add Firebase config:

- Create a new Firebase project.
- Enable Google Authentication in Firebase Console.
- Add your app’s domain (localhost + deployed domain) under Authentication → Settings → Authorized Domains.
- Replace Firebase config inside src/context/AuthContext.jsx.

Run the development server:

```bash
npm start
```

🪶 Author

✨ Developed by Soumya V.

