# Quixotic - SaaS Dashboard

A modern, fully responsive SaaS dashboard application built with React, TailwindCSS, and Recharts.

## Features

- 📊 Interactive engagement rate charts
- 💳 Payment card management
- 📈 Real-time payment tracking
- 📋 Payment history table
- 🎨 Modern UI with TailwindCSS
- 📱 Fully responsive design

## Tech Stack

- **React** - Frontend framework
- **TailwindCSS** - Utility-first CSS framework
- **Recharts** - Chart library for data visualization
- **Lucide React** - Icon library

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
saascloneCover/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Dashboard.js
│   │   ├── EngagementChart.js
│   │   ├── Header.js
│   │   ├── PaymentCard.js
│   │   ├── PaymentGoal.js
│   │   ├── PaymentHistory.js
│   │   └── Sidebar.js
│   ├── App.js
│   ├── index.css
│   └── index.js
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## Dashboard Components

- **Sidebar** - Navigation menu with icons
- **Header** - Top navigation bar with search and notifications
- **Payment Card** - VISA card display with balance
- **Engagement Chart** - Monthly/Annual engagement rate visualization
- **Payment Goal** - Balance tracking with send/receive actions
- **Payment History** - Recent transactions table

## License

MIT
