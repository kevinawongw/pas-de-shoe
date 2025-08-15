# Pas de Shoe - Pointe Shoe Recommendation App

A beautiful, modern React application that helps dancers find their perfect pointe shoes through intelligent tools and personalized recommendations.

## Features

### 🎯 Personalized Recommendations
- AI-powered shoe suggestions based on user profile
- Match scores and detailed reasoning
- Spec breakdowns for each recommendation

### 📏 Size Calculator
- Comprehensive measurement form
- Multiple factors considered (street size, foot width, arch height, toe shape)
- Precise sizing recommendations

### 🔄 Shoe Comparison
- Side-by-side comparison of different models
- Detailed specification analysis
- Visual comparison interface

## Tech Stack

- **React 18** - Frontend framework
- **Tailwind CSS** - Styling and design system
- **Lucide React** - Icons
- **Modern CSS** - Animations and effects

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd pas-de-shoe
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/           # React components
│   ├── Header.js        # Navigation header
│   ├── ToolCard.js      # Tool selection cards
│   ├── RecommendationCard.js  # Recommendation display
│   ├── SizeCalculator.js     # Size calculation tool
│   ├── ShoeComparison.js     # Comparison interface
│   ├── Footer.js        # Footer component
│   └── PasDeShoe.js     # Main app component
├── data/
│   └── shoeData.js      # Sample data and shoe database
├── App.js               # Root component
├── index.js             # Entry point
└── index.css            # Global styles and Tailwind imports
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (irreversible)

## Customization

### Adding New Shoes
Edit `src/data/shoeData.js` to add new shoes to the database:

```javascript
{
  id: 6,
  name: "New Shoe Model",
  brand: "Brand Name",
  image: "image-url",
  specs: {
    width: "Medium",
    shank: "Strong",
    vamp: "High",
    // ... other specs
  }
}
```

### Styling
The app uses Tailwind CSS with a custom rose and purple color scheme. Modify `tailwind.config.js` to customize colors and add new design tokens.

### Components
All components are modular and can be easily customized or extended. The main app state is managed in `PasDeShoe.js`.

## Design Features

- **Responsive Design** - Works on all device sizes
- **Modern Aesthetics** - Glass morphism and gradient effects
- **Smooth Animations** - Hover effects and transitions
- **Professional Layout** - Ballet-inspired color palette
- **Accessible** - Proper contrast and semantic markup

## Future Enhancements

- User authentication and profiles
- Backend integration for recommendations
- More sophisticated size calculation algorithms
- User reviews and ratings
- Shopping cart integration
- Mobile app version

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Ballet community for inspiration and requirements
- Unsplash for placeholder images
- Lucide for beautiful icons
- Tailwind CSS for the utility-first approach