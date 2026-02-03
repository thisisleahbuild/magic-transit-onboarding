# Magic Transit Onboarding Interactive Map

An interactive visual guide for understanding the Magic Transit onboarding process. Built for Cloudflare internal teams and non-technical users.

## Features

- 📊 **Interactive Flowchart**: Visual step-by-step onboarding process
- 🔍 **Clickable Dependencies**: Explore technical terms and requirements
- 📚 **Detailed Explanations**: Non-technical descriptions with Cloudflare docs integration
- 🎨 **Cloudflare Brand**: Official Cloudflare colors and design
- ⚡ **Smooth Animations**: Framer Motion powered transitions
- 🔗 **Visual Connections**: See how dependencies relate to steps
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **React Flow** - Interactive flowchart
- **Framer Motion** - Animations
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Development

The app will run at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── FlowChart/
│   │   ├── OnboardingFlow.jsx       # Main flowchart component
│   │   └── StepNode.jsx              # Individual step nodes
│   ├── DependencyPanel/
│   │   └── DependencyPanel.jsx      # Sliding panel for dependencies
│   └── UI/
│       └── Header.jsx                # App header with help
├── data/
│   ├── onboarding-steps.js          # All onboarding steps
│   └── dependency-definitions.js    # Dependency details from docs
├── contexts/
│   └── AppContext.jsx               # Global state management
├── App.jsx                          # Root component
└── main.jsx                         # Entry point
```

## How to Use

1. **View the Flowchart**: See all Magic Transit onboarding steps
2. **Click on Steps**: Expand to see description and dependencies
3. **Click on Dependencies**: Open detailed panel with:
   - Definition from Cloudflare docs
   - Related steps (highlighted on flowchart)
   - Sub-steps for configuration
   - Links to official documentation
4. **Navigate**: Use zoom, pan, and minimap controls

## Adding New Steps or Dependencies

### Add a New Step

Edit `src/data/onboarding-steps.js`:

```javascript
{
  id: 'new-step',
  title: 'New Step',
  type: 'step',
  shortDescription: 'Brief description...',
  dependencies: [
    {
      id: 'dependency-id',
      label: 'Dependency Name',
      type: 'prerequisite' // or 'alternative', 'validation', 'action'
    }
  ],
  timeEstimate: '1-2 days',
  position: { x: 400, y: 500 }
}
```

### Add a New Dependency

Edit `src/data/dependency-definitions.js`:

```javascript
'dependency-id': {
  id: 'dependency-id',
  title: 'Dependency Title',
  category: 'Category',
  definition: {
    source: 'https://developers.cloudflare.com/...',
    content: 'Detailed explanation...',
    lastUpdated: '2025-01-27'
  },
  relatedSteps: ['step-id-1', 'step-id-2'],
  subSteps: [
    {
      order: 1,
      title: 'First sub-step',
      description: 'What to do...',
      links: ['https://...']
    }
  ],
  color: 'blue',
  icon: 'IconName' // from lucide-react
}
```

## Customization

### Colors

Edit `tailwind.config.js` to change Cloudflare brand colors:

```javascript
colors: {
  cf: {
    orange: '#F38020',
    blue: '#0051C3',
    // ...
  }
}
```

### Icons

Icons come from [Lucide React](https://lucide.dev/). Import new icons in components as needed.

## Future Enhancements

- [ ] Live fetching from Cloudflare dev docs API
- [ ] Progress tracking and save state
- [ ] Export to PDF/checklist
- [ ] Integration with Cloudflare APIs
- [ ] User authentication
- [ ] Timeline view mode
- [ ] Print-friendly version

## Support

For questions or issues, contact the Cloudflare internal team.

## License

Internal Cloudflare tool - not for external distribution.
