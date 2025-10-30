## React + Vite + Axios: Delayed API Message Fetch

## Project Overview
This project demonstrates how to fetch asynchronous data using axios in a React 19 app powered by Vite. The component MessageComponent performs a real HTTP request to a public API with a simulated 3-second delay, clearly showing the loading state. The result is displayed once the Promise resolves, or an error message appears if the request fails.

## Technologies Used
- React 19
- Vite
- Axios
- JavaScript (ES6+)

## Project Structure
my-react-app/
├── src/
│   ├── components/
│   │   └── MessageComponent.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── README.md
└── ...

## Installation & Setup
- Clone the repository:
git clone https://github.com/your-username/my-react-app.git
cd my-react-app

- Install dependencies:
npm install

- Start the development server:
npm run dev

- Open in browser:
http://localhost:5173

## What You'll See
- Initial state: ⏳ Loading message (3 sec)...
- After 3 seconds: a message fetched from the API (jsonplaceholder.typicode.com)
- If the request fails: ❌ Failed to fetch message