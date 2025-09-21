# Football Analytics Dashboard

A real-time player tracking and performance monitoring system for football analytics. This application simulates sensor data from football players and provides live visualization through a professional web dashboard.

## Features

### Real-time Data Simulation
- **Heart Rate Monitoring**: Simulates heart rate data (60-180 bpm)
- **Speed Tracking**: Monitors player velocity (0-35 km/h)
- **Position Tracking**: Real-time field position coordinates (x,y)
- **Heat Map Analysis**: Visual representation of player movement patterns

### Professional Dashboard
- **Live Data Visualization**: Real-time updates every 2 seconds
- **Individual Player Views**: Focused monitoring of specific players
- **Overview Mode**: Comprehensive view of all players simultaneously
- **Interactive Controls**: Toggle heat maps and clear historical data
- **Responsive Design**: Optimized for various screen sizes

### Technical Architecture
- **WebSocket Communication**: Real-time bidirectional data transmission via Socket.IO
- **Room-based Broadcasting**: Each player has dedicated communication channels
- **Data Persistence**: Historical movement data for heat map generation
- **Modern UI**: Professional interface inspired by contemporary design systems

## Technology Stack

- **Backend**: Node.js with Express.js
- **Real-time Communication**: Socket.IO
- **Frontend**: Vanilla HTML5, CSS3, and JavaScript
- **Data Storage**: In-memory data structures for simulation

## Installation

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Setup Instructions

1. Clone the repository:
```bash
git clone https://github.com/eduumach/faculdade-ta-1.git
cd faculdade-ta-1
```

2. Install dependencies:
```bash
npm install
```

3. Start the application:
```bash
node main.js
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

### Dashboard Navigation
- **Overview**: Monitor all players simultaneously
- **Player 1-3**: Focus on individual player metrics
- **Heat Map**: Toggle movement pattern visualization
- **Clear History**: Reset heat map data for specific players

### Data Metrics
- **Heart Rate**: Displayed in beats per minute (bpm)
- **Speed**: Shown in kilometers per hour (km/h)
- **Position**: Coordinates on the field (x, y format)
- **Live Status**: Real-time connection indicator

### Heat Map Features
- **Intensity-based Coloring**: Speed determines point intensity
- **Temporal Opacity**: Recent positions are more visible
- **Historical Tracking**: Maintains last 100 position points
- **Interactive Controls**: Enable/disable and clear functionality

## Architecture Overview

### Server Components
- **Express Server**: Serves static files and handles HTTP requests
- **Socket.IO Server**: Manages real-time WebSocket connections
- **Data Simulator**: Generates realistic sensor data for three players
- **Room Management**: Handles player-specific data broadcasting

### Client Components
- **Dashboard Interface**: Professional UI with modern design patterns
- **Real-time Updates**: Automatic data refresh and visualization
- **Interactive Controls**: User interface for heat map management
- **Responsive Layout**: Adaptive grid system for various devices

### Data Flow
1. Server generates simulated sensor data every 2 seconds
2. Data is broadcast to appropriate client rooms via WebSocket
3. Client receives updates and refreshes dashboard components
4. Heat map data is accumulated and visualized on demand

## Configuration

### Server Settings
- **Port**: 3000 (configurable in main.js)
- **Update Interval**: 2000ms (2 seconds)
- **Heat Map History**: 100 data points maximum
- **CORS**: Enabled for all origins

### Player Configuration
Players are pre-configured with initial positions and can be modified in the `players` object within main.js:

```javascript
const players = {
    'player1': { name: 'Jogador 1', heartRate: 80, speed: 0, position: { x: 50, y: 50 }, heatMap: [] },
    'player2': { name: 'Jogador 2', heartRate: 85, speed: 0, position: { x: 30, y: 40 }, heatMap: [] },
    'player3': { name: 'Jogador 3', heartRate: 75, speed: 0, position: { x: 70, y: 60 }, heatMap: [] }
};
```

## API Events

### Client to Server Events
- `joinPlayer(playerId)`: Subscribe to specific player updates
- `getAllPlayers()`: Request data for all players
- `clearHeatMap(playerId)`: Clear heat map history for a player

### Server to Client Events
- `sensorData(data)`: Individual player data update
- `allPlayersData(array)`: Complete dataset for all players
- `allPlayersUpdate(data)`: Broadcast update for overview mode

## Development

### Project Structure
```
faculdade-ta-1/
├── main.js              # Backend server and data simulation
├── index.html           # Frontend dashboard interface
├── package.json         # Project dependencies and metadata
├── .gitignore          # Git ignore rules
└── README.md           # Project documentation
```

### Data Models

#### Player Data Structure
```javascript
{
    playerId: string,
    name: string,
    heartRate: number,      // 60-180 bpm
    speed: number,          // 0-35 km/h
    position: {
        x: number,          // 0-100 field coordinate
        y: number           // 0-100 field coordinate
    },
    heatMap: [
        {
            x: number,
            y: number,
            timestamp: number,
            intensity: number
        }
    ],
    timestamp: string       // ISO 8601 format
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License. See the package.json file for details.

## Support

For questions, issues, or contributions, please refer to the project repository or contact the development team.