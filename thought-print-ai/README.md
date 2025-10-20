# Thought-Print AI

> **From Chaos to Clarity** — Transform unstructured text into perfectly structured presentations

A sophisticated, minimalist website for Thought-Print AI, an application that acts as a "Thought-Print Interpreter," transforming speech transcripts, articles, and notes into elegant, structured slide shows.

![Thought-Print AI](https://img.shields.io/badge/React-18.3-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8) ![Vite](https://img.shields.io/badge/Vite-7.1-646cff) ![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12.x-ff0055)

## ✨ Features

### 🏠 Homepage
- **Hero Section** with animated background showing transformation from chaos to structure
- **Interactive Input** for text or URL submission
- **Philosophy Section** explaining the "Presentation is Thought" principle
- **Three-Step Process**: Geologist, Journalist, Architect metaphors
- **Differentiator** highlighting loyalty to intent over text
- **Final Outcome** showcasing clean, semantic HTML output

### 📖 About Us Page
- Mission statement and philosophy
- Four core beliefs presented in an elegant grid
- Deep dive into the Thought-Print Interpreter concept

### 🎯 Features Page
- **Interactive Before/After Demo** with slider control
- Split-view transformation visualization
- Detailed three-stage process breakdown
- Output specifications

### 🎨 Design System
- **Colors**: Deep charcoal, off-white, deep blue, subtle gold
- **Typography**: Inter font family with clear hierarchy
- **Layout**: Generous white space, strong grid alignment
- **Animations**: Smooth Framer Motion transitions

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd thought-print-ai

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to view the application.

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build
npm run preview
```

The build output will be in the `dist/` directory.

## 📁 Project Structure

```
thought-print-ai/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── home/
│   │       ├── HeroSection.jsx
│   │       ├── InputSection.jsx
│   │       ├── PhilosophySection.jsx
│   │       ├── ThreeStepProcess.jsx
│   │       ├── DifferentiatorSection.jsx
│   │       └── FinalOutcome.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── Features.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## 🛠 Tech Stack

- **Frontend Framework**: React 18.3
- **Build Tool**: Vite 7.1
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion 12.x
- **Routing**: React Router DOM 7.x
- **Language**: JavaScript (JSX)

## 🎯 Core Philosophy

The website embodies three powerful metaphors:

1. **The Geologist** - Surveying semantic boundaries in text
2. **The Journalist** - Distilling precise headlines from content
3. **The Architect** - Constructing logical, refined structures

### Key Principle
> "When clarity and original expression conflict, clarity always wins."

## 📱 Responsive Design

The website is fully responsive with mobile-first approach:
- **Mobile**: Single column, stacked content
- **Tablet (768px+)**: Two-column grids, optimized spacing
- **Desktop (1024px+)**: Three-column grids, maximum width containers

## 🎨 Customization

### Colors

Edit `src/index.css` to customize the color palette:

```css
@theme {
  --color-charcoal: #1a1a1a;
  --color-off-white: #fafafa;
  --color-deep-blue: #1e40af;
  --color-subtle-gold: #d4af37;
}
```

### Typography

Change the font by updating the Google Fonts import in `src/index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700&display=swap');
```

## 🚢 Deployment

### Vercel/Netlify
1. Connect your Git repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy

### Static Hosting
1. Run `npm run build`
2. Upload the contents of `dist/` to your web server
3. Configure server to serve `index.html` for all routes (SPA routing)

## 📊 Performance

- Optimized bundle sizes with Vite
- Tree-shaking enabled
- GPU-accelerated animations
- Code splitting via React Router
- Lazy loading where appropriate

**Build Output:**
- HTML: 0.65 kB (gzipped: 0.39 kB)
- CSS: 34.86 kB (gzipped: 6.15 kB)
- JS: 390.85 kB (gzipped: 120.74 kB)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary software. All rights reserved.

## 📞 Support

For questions or support, please:
- Check the [dev_documentation.txt](./dev_documentation.txt) file
- Open an issue in the repository
- Contact the development team

## 🙏 Acknowledgments

- **React** - Facebook/Meta
- **Vite** - Evan You and team
- **Tailwind CSS** - Tailwind Labs
- **Framer Motion** - Framer
- **Inter Font** - Rasmus Andersson

---

**Built with ❤️ for knowledge workers who demand clarity**

*"We are archaeologists of the mind, excavating the structures that lie beneath the surface of words."*
