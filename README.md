# Travel Group Finder

Travel Group Finder is a responsive, modern web application designed to help solo travelers find, explore, and join travel groups. By allowing users to search destinations and filter by budget, it serves as a central hub for backpackers, adventure seekers, and culturally curious explorers to connect and travel the world together.

## Features

- **Discover Travel Groups**: Browse a dynamic grid of travel groups.
- **Search & Filter**: Find specific groups by searching for a destination or travel group name, and filter by your travel budget.
- **Interactive UI**: View high-quality images, destinations, dates, budgets, and tags for each group. Features clean tagging and an intuitive card design.
- **Join Groups**: A simple one-click prototype button allowing you to seamlessly "Join" a group.

## Tech Stack

- **Frontend**: React (v19), Vite
- **Styling**: Vanilla CSS (`index.css`)
- **Containerization**: Docker, Docker Compose
- **Web Server**: Nginx (via Docker multi-stage build)

## Getting Started

You can run the project directly through Node or use Docker for a clean, containerized environment.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- Docker & Docker Compose (optional, for containerization)

### Local Development Setup

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <repository-url>
   cd Devops-clg-main
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   The application will usually be served at `http://localhost:5173`.

### Docker Setup

This project embraces containerization for zero-headache setups, utilizing a lightweight, multi-stage Docker build to compile the React code and serve the static files with an Nginx server.

1. **Build and Run with Docker Compose**:
   Ensure Docker is running, then execute:
   ```bash
   docker compose up -d --build
   ```

2. **Access the Application**:
   Navigate to `http://localhost:8080` in your browser. The application is served blazingly fast using Nginx.

3. **Stop the Containers**:
   ```bash
   docker compose down
   ```

## Available Scripts

In the project directory, you can run:

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds the app for production to the `dist` folder.
- `npm run lint`: Runs ESLint to identify code quality issues.
- `npm run preview`: Bootstraps a local static web server that serves the files from `dist` to preview the production build.

## Project Structure

```
├── .dockerignore
├── .gitignore
├── docker-compose.yml     # Docker Compose configuration
├── Dockerfile             # Multi-stage Dockerfile (Node + Nginx)
├── eslint.config.js
├── index.html
├── package.json
├── public/                # Public assets
├── src/
│   ├── App.jsx            # Main React component & application logic
│   ├── index.css          # Global styling
│   ├── main.jsx           # App entry point
│   └── assets/            # Static assets
└── vite.config.js         # Vite bundler configuration
```

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.
