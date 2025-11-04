# TodoApp

A modern, cross-platform todo application built with React Native and Expo. Features a clean interface with dark/light theme support, drag-and-drop reordering, and filtering capabilities.

## Features

- ✅ Add, toggle, and delete todos
- 🌓 Dark and light theme support
- 🔄 Drag and drop to reorder items
- 🔍 Filter todos (All, Active, Completed)
- 🧹 Clear all completed todos
- 📱 Cross-platform (iOS, Android, Web)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (installed globally or via npx)

## Installation

1. Clone the repository:
```bash
git clone <https://github.com/dev-star23/ToDo.git>
cd TodoApp
```

2. Install dependencies:
```bash
npm install
```

## Usage

Start the Expo development server:
```bash
npm start
```

Then choose your platform:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Press `w` for web browser

Or use the specific scripts:
```bash
npm run ios      # Start iOS simulator
npm run android  # Start Android emulator
npm run web      # Start web browser
```

## Tech Stack

- **React Native** 
- **Expo** 
- **TypeScript** 
- **React Native Gesture Handler** 
- **React Native Reanimated**

## Project Structure

```
TodoApp/
├── components/      # Reusable UI components
├── theme/          # Theme context and configuration
├── types/          # TypeScript type definitions
├── assets/         # Images and icons
└── App.tsx         # Main application component
```
