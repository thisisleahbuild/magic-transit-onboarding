# Quick Start Guide

## 🚀 Running the App

The app is already running at: **http://localhost:5173**

Open your browser and navigate to this URL to see the interactive Magic Transit onboarding map!

## 🎯 What You'll See

### Main Interface
- **Header**: Cloudflare-branded header with Help button
- **Flowchart**: Interactive diagram of all onboarding steps
- **Controls**: Bottom-left corner (zoom, fit view)
- **Minimap**: Bottom-right corner (quick navigation)

### Interaction Flow

1. **Click on a Step** (e.g., "Configure Tunnels")
   - Step expands to show details
   - See short description
   - View all dependencies

2. **Click on a Dependency** (e.g., "GRE/IPsec support")
   - Panel slides in from right
   - Shows definition from Cloudflare docs
   - Related steps highlight on flowchart with blue color
   - Visual connection lines appear
   - See sub-steps for configuration

3. **Navigate**
   - Scroll wheel = Zoom in/out
   - Click & drag = Pan around
   - Click minimap = Jump to location
   - Click "Fit View" = Reset zoom

## 📁 Key Files

### Data Files (Easy to Edit)
- `src/data/onboarding-steps.js` - All steps in the flow
- `src/data/dependency-definitions.js` - All dependency details

### Components
- `src/components/FlowChart/StepNode.jsx` - Individual step cards
- `src/components/DependencyPanel/DependencyPanel.jsx` - Side panel
- `src/components/UI/Header.jsx` - Top header with help

## 🎨 Features Implemented

✅ Interactive flowchart with React Flow
✅ Expandable step nodes
✅ Clickable dependencies
✅ Sliding dependency panel
✅ Visual connection highlighting
✅ Sub-steps for each dependency
✅ Links to Cloudflare documentation
✅ Cloudflare brand colors
✅ Smooth animations with Framer Motion
✅ Responsive design
✅ Help modal with instructions
✅ Minimap and controls
✅ Related steps highlighting

## 🔧 Customization

### Add a New Step
Edit `src/data/onboarding-steps.js` and add:

```javascript
{
  id: 'my-new-step',
  title: 'My New Step',
  type: 'step',
  shortDescription: 'What this step does...',
  dependencies: [
    { id: 'dependency-id', label: 'Dependency Name', type: 'prerequisite' }
  ],
  timeEstimate: '1-2 days',
  position: { x: 400, y: 1200 } // Position on canvas
}
```

Don't forget to add the connection in `stepConnections` array!

### Add a New Dependency
Edit `src/data/dependency-definitions.js` and add:

```javascript
'my-dependency': {
  id: 'my-dependency',
  title: 'My Dependency',
  category: 'Configuration',
  definition: {
    source: 'https://developers.cloudflare.com/...',
    content: 'Detailed explanation from docs...',
    lastUpdated: '2025-01-27'
  },
  relatedSteps: ['step-id-1', 'step-id-2'],
  subSteps: [
    {
      order: 1,
      title: 'First thing to do',
      description: 'How to do it...',
      links: ['https://docs.link']
    }
  ],
  color: 'blue',
  icon: 'Settings' // Any Lucide icon name
}
```

### Change Colors
Edit `tailwind.config.js`:

```javascript
colors: {
  cf: {
    orange: '#F38020',  // Change these
    blue: '#0051C3',    // to your colors
    // ...
  }
}
```

## 📦 Commands

```bash
# Start dev server (already running)
npm run dev

# Stop dev server
# Press Ctrl+C in terminal

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🐛 Troubleshooting

### App Not Loading?
- Check console for errors: Open browser DevTools (F12)
- Make sure port 5173 isn't already in use
- Try: `npm install` then `npm run dev` again

### Dependencies Not Showing?
- Make sure dependency ID in step matches ID in definitions
- Check console for "dependency not found" errors

### Visual Connection Not Appearing?
- Verify `relatedSteps` array in dependency definition
- Check step IDs match exactly (case-sensitive)

## 💡 Tips

1. **Test Your Changes**: Save files and browser auto-refreshes
2. **Use Browser DevTools**: Great for debugging (F12)
3. **Check Console**: Any errors will show there
4. **Read the Data**: Look at existing steps/dependencies as examples
5. **Icons**: Browse all available icons at https://lucide.dev/

## 📚 Next Steps

Want to add more features? Consider:
- [ ] Export flowchart as image/PDF
- [ ] Progress tracking with localStorage
- [ ] Search functionality
- [ ] Filter by category
- [ ] Timeline view mode
- [ ] Live docs fetching API
- [ ] Keyboard shortcuts

## 🎉 You're Ready!

The app is fully functional and ready to use. Click around, explore the flow, and see how dependencies connect to different steps!

For any questions, check the main README.md or the code comments.
