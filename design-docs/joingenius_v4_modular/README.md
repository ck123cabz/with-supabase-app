# JoinGenius Platform - Modular Design System

This is a modular version of the JoinGenius Campaign Management interface, designed for easy iteration and maintenance.

## 📁 Structure

```
joingenius_v4_modular/
├── index.html              # Main entry point
├── styles/                 # CSS modules
│   ├── theme.css          # Color variables & theme
│   ├── layout.css         # Layout & responsive design
│   ├── components.css     # Reusable UI components
│   └── campaign-cards.css # Campaign-specific styles
├── components/            # HTML component templates
│   ├── sidebar.html       # Navigation sidebar
│   ├── header.html        # Page header with filters
│   └── campaign-card.html # Campaign card template
├── scripts/              # JavaScript modules
│   ├── main.js           # Core functionality
│   └── campaign-manager.js # Campaign logic
└── README.md            # This file
```

## 🎯 Benefits

- **Modular**: Edit individual components without affecting others
- **Maintainable**: Clear separation of concerns
- **Reusable**: Components can be used across different pages
- **Scalable**: Easy to add new features and components
- **Theme-able**: Centralized design tokens

## 🛠️ Usage

### Opening the Design
1. Open `index.html` in a web browser
2. Components will load automatically via JavaScript

### Editing Styles
- **Colors & Theme**: Edit `styles/theme.css`
- **Layout**: Edit `styles/layout.css`
- **Components**: Edit `styles/components.css`
- **Campaign Cards**: Edit `styles/campaign-cards.css`

### Editing Components
- **Sidebar**: Edit `components/sidebar.html`
- **Header**: Edit `components/header.html`
- **Campaign Cards**: Use `components/campaign-card.html` as template

### Adding Functionality
- **Core features**: Edit `scripts/main.js`
- **Campaign logic**: Edit `scripts/campaign-manager.js`

## 🎨 Design Tokens

All design tokens are centralized in `styles/theme.css`:
- Colors (status, backgrounds, text)
- Typography (fonts, weights, sizes)
- Spacing (margins, padding)
- Borders & shadows
- Transitions & animations

## 📱 Responsive Design

The layout is fully responsive with breakpoints at:
- Mobile: `< 480px`
- Tablet: `480px - 768px`
- Desktop: `> 768px`

## 🔧 Development Workflow

1. **Design Changes**: Edit CSS files for visual updates
2. **Layout Changes**: Modify `styles/layout.css`
3. **Component Updates**: Edit individual HTML components
4. **Feature Addition**: Add to appropriate JavaScript modules
5. **Testing**: Open `index.html` to see changes

## 🎯 Next Steps

- Add modal components for new campaign creation
- Implement data binding for dynamic content
- Add more campaign card variants
- Integrate with backend APIs
- Add unit tests for JavaScript modules

## 📋 Component Templates

Use the campaign card template (`components/campaign-card.html`) with these placeholders:
- `{campaign-title}` - Campaign name
- `{campaign-subtitle}` - Job title
- `{status-class}` - CSS class for status
- `{progress-percentage}` - Progress value
- `{metric-values}` - Campaign metrics
- And more...

This modular structure makes it easy to iterate on individual components while maintaining consistency across the design system.