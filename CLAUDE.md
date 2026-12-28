# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Escalas Abençoadas** is a Progressive Web App (PWA) for managing scale schedules (escala) for religious/community events. The application displays three main categories of activities: Reception (Recepção), Sound System (Sonorização), and Stairwell/Escalator (Escada).

## Project Structure

```
.
├── index.html          # Main HTML file for the PWA
├── styles.css          # Application styling with gradient backgrounds and responsive design
├── app.js              # Main application logic for reading JSON and handling user interactions
├── sw.js               # Service worker for PWA offline capabilities
├── manifest.json       # PWA manifest for app installation
├── escalas.json        # Data file containing scale schedules
├── server.js           # Simple HTTP server for local development
├── package.json        # Node.js configuration and scripts
└── tests/
    └── escalas.test.js  # Test suite for acceptance criteria validation
```

## Key Files and Their Purposes

### Application Files

- **index.html**: Main PWA interface with category navigation buttons and schedule display area. Uses meta tags for PWA capabilities and app-install banner.

- **styles.css**: CSS with gradient background, responsive layout, category navigation styling, and schedule entry cards with hover effects. Uses modern CSS variables and flexbox for layout.

- **app.js**: Client-side application logic that:
  - Loads scale data from `escalas.json`
  - Displays scales for selected category
  - Handles category navigation with active state management
  - Formats dates in Portuguese locale (DD/MM/YYYY (day of week))
  - Registers service worker for offline capability
  - Handles PWA installation prompts

- **sw.js**: Service worker that:
  - Caches all PWA assets (HTML, CSS, JS, JSON)
  - Provides offline fallback for cached resources
  - Manages cache versions and cleanup

- **manifest.json**: PWA configuration for:
  - App name, short name, and description
  - Theme color and background color
  - App icons (192x192 and 512x512)
  - Display mode and orientation

### Data Files

- **escalas.json**: Contains scale data structured as:
  ```json
  {
    "categorias": [
      {
        "nome": "Recepção",
        "escalas": [
          {"nome": "João", "data": "2027-01-01"},
          {"nome": "Maria", "data": "2027-01-02"}
        ]
      }
    ]
  }
  ```

### Configuration Files

- **package.json**: Defines npm scripts:
  - `npm start` - Runs the development server
  - `npm test` - Runs the acceptance criteria test suite
  - `npm run serve` - Starts http-server for quick testing

## Development Commands

### Running the Application

```bash
# Using the development server
npm start

# Or using http-server directly
npm run serve
```

Then open `http://localhost:3000` in your browser.

### Testing

```bash
# Run the acceptance criteria test suite
npm test
```

The test suite validates:
- JSON file existence and structure
- Schema compliance
- Category correctness (Recepção, Sonorização, Escada)
- Date validation (Saturdays/Sundays in January 2027)
- Name validation (first names only)
- Scale count per category (10-15 scales)
- Total scale count (30 scales)

## Architecture Notes

- **PWA Architecture**: The app is designed as a standalone PWA with offline support via service worker caching.
- **Data Loading**: Client-side data fetching from JSON file; no backend required.
- **State Management**: Simple client-side state using currentCategory variable for category switching.
- **Event Handling**: Event delegation pattern for category navigation buttons.
- **Date Formatting**: Uses toLocaleDateString() with 'pt-BR' locale for Portuguese date display.
- **Service Worker**: Implements caching strategies with stale-while-revalidate and cache-first logic.

## Key Features

1. **Progressive Web App**: Installable on mobile devices with home screen icon
2. **Offline Support**: Caches all assets for offline access
3. **Category Navigation**: Easy switching between Reception, Sound System, and Stairwell
4. **Responsive Design**: Mobile-first approach with responsive CSS
5. **Date Formatting**: Portuguese locale with day of week included
6. **Active State Indication**: Visual feedback for current category selection
7. **Hover Effects**: Interactive feedback on schedule entries

## Acceptance Criteria

The application must satisfy all acceptance criteria validated by `tests/escalas.test.js`:
- Single JSON file at project root with specific schema
- Three categories: Recepção, Sonorização, Escada
- Each category contains 10-15 scale entries
- Scale entries have NOME (name) and DATA (date) fields
- Names are valid first names from predefined list
- Dates are only Saturdays and Sundays from January 2027
- Total of 30 scales across all categories

## Browser Compatibility

- Modern browsers with Service Worker support (Chrome 40+, Firefox 44+, Safari 11.1+)
- Progressive Web App installable on iOS 11.3+ and Android 5.0+
- Requires HTTPS for service worker registration

## Performance Considerations

- Minimal JavaScript bundle size (~4KB)
- CSS uses CSS variables for maintainability
- Service worker efficiently caches static assets
- No external dependencies
