# 🎮 2048 Game

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

A modern and responsive implementation of the classic 2048 game built with Next.js, TypeScript, and Tailwind CSS. Enjoy smooth animations and a beautiful user interface across all devices.

## 🖼️ Screenshots

![Desktop Screenshot](./public/image1.jpeg)


## ✨ Features

- 🎨 **Modern UI** with smooth animations and transitions
- 📱 **Fully responsive** design that works on all devices
- ⚡ **Blazing fast** performance with Next.js
- 🎯 **Score tracking** to monitor your progress
- 🎮 **Keyboard and touch** controls
- 🎉 **Confetti celebration** when you win
- 🌓 **Dark/Light mode** support

## 🚀 Getting Started

### Prerequisites

- Node.js 14.6.0 or later
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mogabejo7/2048.git
   cd 2048
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser** and visit [http://localhost:3000](http://localhost:3000)

## 🎮 How to Play

- Use the **arrow keys** (↑, →, ↓, ←) or **swipe gestures** to move the tiles
- When two tiles with the **same number** touch, they merge into one
- The goal is to create a tile with the number **2048**
- The game ends when there are **no more moves** possible
- Click **New Game** to start over at any time

## 🛠️ Built With

- [Next.js](https://nextjs.org/) - The React Framework for Production
- [TypeScript](https://www.typescriptlang.org/) - Type-Safe JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library for React
- [React Confetti](https://www.npmjs.com/package/react-confetti) - Confetti animation

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Original game by Gabriele Cirulli
- Inspired by [2048](https://play2048.co/)
- Built with ❤️ using modern web technologies

*Example screenshot of the game interface.*

## **Key Components**

1. **Game2048.tsx**:
   - The main game logic and grid rendering.
   - Handles tile movement, merging, and score updates.

2. **Button.tsx**:
   - A reusable button component used throughout the application, including for restarting the game.

3. **Card.tsx**:
   - A reusable card component used to display various UI elements, such as the score and game-over message.

4. **use-toast.ts**:
   - A custom hook for managing toast notifications.

5. **utils.ts**:
   - Utility functions to handle common tasks (e.g., generating random tiles).

## **Project Structure**

- `src/app/`: Contains the main app layout and pages.
- `src/components/`: Contains the core game components and UI elements.
- `src/hooks/`: Custom React hooks for state management and other reusable logic.
- `src/lib/`: Utility functions and helpers.

## **How to Contribute**

If you find any issues or want to improve the project, feel free to fork this repository and submit a pull request. Contributions are always welcome!

