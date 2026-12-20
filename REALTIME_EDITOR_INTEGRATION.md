# Real-time Code Editor Integration

This document describes the integration of the real-time code editor into the HackForge project.

## Features Added

### 1. Home Page Integration
- Added a new "Real-time Code Collaboration" section to the home page
- Features a call-to-action button that navigates to the coding room
- Includes feature highlights: Real-time Sync, Multi-user Support, Easy Sharing

### 2. Backend Integration
- Integrated Socket.IO server into the existing HackForge backend
- Added real-time communication for code synchronization
- Supports multiple users per room with username tracking
- Handles room joining, leaving, and code changes

### 3. Frontend Components
- **CodingRoomHome**: Landing page for creating/joining coding rooms
- **CodingRoomEditor**: Full-featured real-time code editor
- **Client**: Component for displaying connected users
- **Editor**: CodeMirror 6-based editor with real-time synchronization

### 4. Routing
- `/coding-room` - Landing page for coding rooms
- `/coding-room/:roomId` - Specific coding room editor

## Dependencies Added

### Backend
- `socket.io` - WebSocket server for real-time communication
- `uuid` - For generating unique room IDs

### Frontend
- `socket.io-client` - WebSocket client
- `codemirror` - Code editor component (v6)
- `@codemirror/lang-javascript` - JavaScript language support
- `@codemirror/theme-one-dark` - Dark theme for CodeMirror
- `react-avatar` - User avatar display
- `uuid` - For generating unique room IDs

## Usage

1. Navigate to the home page
2. Scroll to the "Real-time Code Collaboration" section
3. Click "Start Coding Together"
4. Either create a new room or join an existing one with a room ID
5. Share the room ID with others to collaborate

## Technical Details

### Socket Events
- `JOIN` - User joins a room
- `JOINED` - Notify all users when someone joins
- `CODE_CHANGE` - Broadcast code changes to all users
- `SYNC_CODE` - Synchronize code with new users
- `DISCONNECTED` - Handle user disconnections

### Room Management
- Each room has a unique UUID
- Users are tracked by socket ID and username
- Code changes are synchronized in real-time
- Room state persists until all users leave

## Environment Variables

Make sure your `.env` file includes:
```
VITE_BACKEND_BASE_URL=http://localhost:8000
```

### CodeMirror 6 Integration
- Uses modern CodeMirror 6 API with EditorView
- JavaScript syntax highlighting
- Dark theme (oneDark) for consistent styling
- Real-time document synchronization
- Proper cleanup on component unmount

## Environment Variables

Make sure your `.env` file includes:
```
VITE_BACKEND_BASE_URL=http://localhost:8000
```

## Styling

The real-time editor uses a dark theme consistent with the HackForge design:
- Dark gray background (#282a36)
- Teal accent colors (#4aed88)
- Responsive design with Tailwind CSS
- Custom scrollbar styling for CodeMirror
