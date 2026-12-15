# FocusFlow AI

**Think Smart. Work Smarter.**  
An AI-inspired personal productivity prototype built with React, Vite, and Recharts.

## Features
- Responsive productivity dashboard
- Task creation and completion tracking
- LocalStorage persistence for tasks
- AI Planner demo with clearly labelled simulated responses
- Interactive Pomodoro focus timer
- Weekly productivity analytics charts
- Mobile-responsive navigation

## Run locally

1. Install [Node.js](https://nodejs.org/) (LTS).
2. Extract this ZIP and open the `FocusFlow-AI` folder in VS Code.
3. Open the VS Code terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Create a production build

```bash
npm run build
npm run preview
```

The production files are generated in the `dist` folder.

## Deploy to Vercel
1. Push this project folder to a GitHub repository.
2. In Vercel, import that GitHub repository.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

## Prototype notes
This is a front-end demonstration. AI Planner responses and some dashboard metrics are sample/demo content; no live AI API or backend is connected. Tasks are saved in the browser using LocalStorage.

## Tech stack
- React 18
- Vite 6
- Recharts
- Lucide React
- CSS
