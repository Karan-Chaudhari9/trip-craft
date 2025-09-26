# TripCraft - Travel Booking Platform

A modern travel booking platform built with React, featuring a beautiful UI similar to MakeMyTrip.

## Features

### Flight Search
- **Search Interface**: Modern search form with dropdown selections for cities, dates, passengers, and class
- **Flight Results**: Display flight options with airline logos, timing, pricing, and features
- **Filters**: Price range, airline selection, and stop preferences
- **Sorting**: Sort by price, duration, departure time, or arrival time
- **Loading States**: Smooth loading animations during search
- **Responsive Design**: Works perfectly on desktop and mobile devices

### Home Page
- **Hero Section**: Beautiful video background with search tabs for different travel services
- **Dynamic Search**: Different search fields based on selected service (flights, hotels, trains, etc.)
- **Navigation**: Seamless navigation from home search to dedicated service pages

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## How to Use Flight Search

1. **From Home Page**:
   - Select the "Flight" tab in the hero section
   - Fill in departure city, arrival city, date, passengers, and class
   - Click "Search" to navigate to the flight results page

2. **From Flight Page**:
   - Use the search bar at the top to modify your search criteria
   - Apply filters on the left sidebar (price, airlines, stops)
   - Sort results using the dropdown in the top right
   - Click "Book Now" on any flight to proceed with booking

## Technology Stack

- **React 19**: Latest React with hooks and modern patterns
- **React Router**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Fast build tool and development server

## Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   ├── pages/
│   │   ├── home/           # Home page components
│   │   ├── flight/         # Flight search page
│   │   └── routes/         # Routing configuration
│   ├── App.jsx             # Main app component
│   └── main.jsx            # App entry point
├── public/                 # Static assets
└── package.json
```

## Future Enhancements

- Hotel booking functionality
- Train booking interface
- User authentication
- Booking management
- Payment integration
- Real-time flight data API integration
