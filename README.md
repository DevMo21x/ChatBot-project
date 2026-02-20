# Chatbot Project

A conversational chatbot web application built with React and Vite. Users can send messages and receive instant responses from an AI-powered bot in a clean, real-time chat interface.

## Table of Contents

- [Demo](#demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the App](#running-the-app)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Contributing](#contributing)
- [License](#license)

---

## Demo

> Start the dev server and open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Features

- Send messages to a chatbot and receive instant responses
- Timestamped messages for each chat entry
- Distinct styling for user and bot messages
- Controlled input with real-time state management
- Component-based architecture for easy extensibility

---

## Tech Stack

| Technology                                                     | Purpose                 |
| -------------------------------------------------------------- | ----------------------- |
| [React 19](https://react.dev/)                                 | UI library              |
| [Vite](https://vitejs.dev/)                                    | Build tool & dev server |
| [supersimpledev](https://www.npmjs.com/package/supersimpledev) | Chatbot response API    |
| [dayjs](https://day.js.org/)                                   | Timestamp formatting    |
| [ESLint](https://eslint.org/)                                  | Code linting            |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation

```bash
git clone https://github.com/your-username/chatbot-project.git
cd chatbot-project
npm install
```

### Running the App

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```
chatbot-project/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── ChatInput.jsx   # Message input and send button
│   │   ├── ChatInput.css
│   │   ├── ChatMessage.jsx # Individual message bubble
│   │   ├── ChatMessage.css
│   │   ├── ChatMessages.jsx# Scrollable message list
│   │   └── ChatMessages.css
│   ├── App.jsx             # Root component & state management
│   ├── App.css
│   ├── main.jsx            # React entry point
│   └── index.css
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

---

## Available Scripts

| Script            | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Build the app for production         |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint across the project        |

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## License

This project is open source and available under the [MIT License](LICENSE).
