# Rick & Morty Character Explorer

A modern, dark-themed web application built with React + Vite that allows users to explore characters from the Rick and Morty universe using the [Rick and Morty API](https://rickandmortyapi.com/).

![React](https://img.shields.io/badge/React-18.3.1-61dafb?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-6.0.6-646cff?style=flat&logo=vite)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-f7df1e?style=flat&logo=javascript)
![CSS3](https://img.shields.io/badge/CSS3-Dark_Mode-1572b6?style=flat&logo=css3)

## 📋 Table of Contents

- [Features](#features)
- [Demo](#demo)
- [Technologies](#technologies)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [API Reference](#api-reference)
- [Styling](#styling)
- [Components](#components)
- [Contributing](#contributing)
- [Author](#author)
- [License](#license)

## ✨ Features

- 🌙 **Dark Mode Design** - Modern dark theme with neon accents (cyan & green)
- 🎨 **Smooth Animations** - Floating images, glowing effects, and smooth transitions
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- 🔍 **Character Search** - Browse and explore Rick and Morty characters
- 💫 **Interactive Cards** - Hover effects with 3D transformations
- ⚡ **Status Indicators** - Visual alive/dead status with pulsing animations
- 🎯 **Character Details** - Display name, status, species, and episode count
- 🔄 **Easy Navigation** - Simple back-to-home functionality
- 🏷️ **Clean UI/UX** - Intuitive interface with gradient buttons and cards
- 📊 **API Integration** - Real-time data from Rick and Morty API

## 🎬 Demo

### Home Screen
- Animated Rick & Morty logo
- Floating image with neon shadows
- Gradient "Search Characters" button with shine effect

### Characters Grid
- Responsive grid layout (auto-fit columns)
- Character cards with image zoom on hover
- Status indicators (alive = green pulse, dead = red pulse)
- Episode count and species information
- Smooth animations on load

## 🛠️ Technologies

This project is built with:

- **React 18.3.1** - JavaScript library for building user interfaces
- **Vite 6.0.6** - Next generation frontend tooling (super fast HMR)
- **JavaScript ES6+** - Modern JavaScript features
- **CSS3** - Custom styling with CSS variables, animations, and gradients
- **Rick and Morty API** - RESTful API for character data
- **ESLint** - Code quality and consistency

### Development Tools

- **@vitejs/plugin-react** - Official Vite plugin for React with Fast Refresh
- **ESLint** - Linting configuration for React and React Hooks

## 📁 Project Structure

```
rick-morty/
├── public/                  # Static assets
├── src/
│   ├── components/
│   │   └── Characters.jsx   # Character grid component
│   ├── img/
│   │   └── rick-morty.jpg   # Home page image
│   ├── assets/              # Additional assets
│   ├── App.jsx              # Main application component
│   ├── App.css              # App-specific styles
│   ├── index.css            # Global styles and theme variables
│   └── main.jsx             # Application entry point
├── .eslintrc.cjs            # ESLint configuration
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
└── README.md                # Project documentation
```

## 🚀 Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rick-morty
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`
   - The app will automatically reload if you make changes

## 📖 Usage

### Running the Application

```bash
# Development mode with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### How to Use

1. **Home Page**
   - Click on "Search Characters" button to fetch characters from the API

2. **Characters Page**
   - Browse through the grid of characters
   - Hover over cards to see animations
   - View character details: name, status, species, episodes
   - Click "Go Back Home" or "Back To Home" to return

## 🔌 API Reference

This project uses the [Rick and Morty API](https://rickandmortyapi.com/documentation).

### Endpoint Used

```javascript
GET https://rickandmortyapi.com/api/character
```

### Response Structure

```javascript
{
  results: [
    {
      id: 1,
      name: "Rick Sanchez",
      status: "Alive",
      species: "Human",
      image: "https://...",
      episode: ["https://...", ...]
    },
    // ... more characters
  ]
}
```

## 🎨 Styling

### Theme Variables

The app uses CSS custom properties for consistent theming:

```css
:root {
  --bg-dark-primary: #0a0e27;      /* Main background */
  --bg-dark-secondary: #151932;     /* Secondary background */
  --bg-card-dark: #1e2139;          /* Card background */
  --accent-cyan: #00e0ff;           /* Primary accent */
  --accent-green: #97ce4c;          /* Secondary accent */
  --status-alive: #55cc44;          /* Alive indicator */
  --status-dead: #d63d2e;           /* Dead indicator */
}
```

### Key Features

- **Gradient Backgrounds** - Smooth transitions between dark colors
- **Neon Effects** - Glowing shadows and text effects
- **Animations** - Float, glow, pulse, fadeIn, slideIn
- **Responsive Grid** - Auto-fit columns with minmax()
- **Hover Effects** - 3D transforms and scale animations

## 🧩 Components

### App.jsx (Main Component)

- **State Management**: Manages `characters` state
- **API Fetching**: `reqApi()` function to fetch characters
- **Conditional Rendering**: Shows home or characters view
- **Footer**: Watermark with creator information

### Characters.jsx

- **Props**: Receives `characters` array and `setCharacters` function
- **Rendering**: Maps through characters to create cards
- **Navigation**: Reset function to return to home
- **Status Display**: Conditional rendering for alive/dead status

## 🎯 Features Breakdown

### Animations

1. **titleGlow** - Pulsing glow effect on title
2. **float** - Floating animation for home image
3. **fadeIn** - Fade in effect for characters section
4. **slideIn** - Slide up animation for character cards
5. **pulse** - Pulsing animation for status indicators

### Interactive Elements

- Hover effects on buttons (lift + glow)
- Card hover with 3D transform and border glow
- Image zoom on card hover
- Shine effect on button hover

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Standards

- Follow ESLint rules
- Use meaningful variable/function names
- Add comments for complex logic
- Keep components small and focused

## 👨‍💻 Author

**Victor Baeza Orellana**

- Created: October 2025
- Powered by Rick and Morty API

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🔧 Vite Configuration

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

### Official Plugins

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

### Expanding the ESLint Configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

⭐ **If you found this project helpful, please consider giving it a star!**

🐛 **Found a bug?** [Open an issue](../../issues)
