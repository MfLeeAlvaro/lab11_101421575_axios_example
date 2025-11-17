# Lab 11 - Working with Axios and Fetch API

This React application demonstrates how to fetch data from an API using both Axios and the native Fetch API.

## Student ID
101421575

## Installation

The required packages are already installed. If you need to reinstall:

```bash
npm install
```

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

## Project Structure

- `src/PersonList.js` - Component that fetches data using Axios
- `src/PersonListFetch.js` - Component that fetches data using Fetch API
- `src/App.js` - Main application component with tabs to switch between Axios and Fetch implementations

## Features

- Fetches 10 random users from the Random User API
- Displays user information in a card layout
- Two implementations: one using Axios, one using Fetch API
- Bootstrap styling for a modern UI
- Error handling and loading states

## API Used

The application fetches data from: `https://randomuser.me/api/?results=10`

