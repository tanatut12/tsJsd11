# Product Catalog Application

A modern React + TypeScript application for browsing and filtering products by category. Built with Vite, Tailwind CSS, and React Router.

## 🚀 Prerequisites

Before you begin, ensure you have the following installed on your machine:

- **Node.js** (version 18 or higher recommended)
- **npm** (comes with Node.js) or **yarn**

You can check if you have Node.js installed by running:

```bash
node --version
npm --version
```

## 📦 Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:

   ```bash
   cd tsJsd11
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

   This will install all required packages including:

   - React 19
   - TypeScript
   - Vite
   - Tailwind CSS
   - React Router DOM

## 🏃 Running the Project

### Development Mode

To start the development server with hot module replacement (HMR):

```bash
npm run dev
```

The application will be available at:

- **Local**: `http://localhost:5173`
- The port may vary if 5173 is already in use

The development server will automatically reload when you make changes to the code.

### Build for Production

To create an optimized production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

### Linting

To check for code quality issues:

```bash
npm run lint
```

## 📁 Project Structure

```
tsJsd11/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images and other assets
│   ├── components/     # Reusable React components
│   │   └── Cards/      # ProductCard component
│   ├── constants/      # Constants and enums
│   │   ├── data/       # Mock data
│   │   └── enum/       # Enumerations
│   ├── interfaces/     # TypeScript interfaces
│   ├── pages/          # Page components
│   │   └── Home/       # Home page (Container + Screen)
│   ├── App.tsx         # Main App component
│   ├── main.tsx        # Application entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── vite.config.ts      # Vite configuration
└── tailwind.config.js  # Tailwind CSS configuration
```

## 🛠️ Technologies Used

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **ESLint** - Code linting

## ✨ Features

- Product catalog with filtering by category
- Active/Inactive product filter
- Responsive design with Tailwind CSS
- Type-safe with TypeScript
- Mock data for 21 products across 7 categories

## 📝 Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

## 🐛 Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically use the next available port. Check the terminal output for the actual URL.

### Module Not Found Errors

If you encounter module not found errors, try:

```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors

Ensure your TypeScript version matches the project requirements:

```bash
npm install typescript@~5.9.3 --save-dev
```

## 📄 License

This project is private and not licensed for public use.
