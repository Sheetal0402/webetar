# WellTrack - Wellness App Demo

A professional wellness tracking application built with Angular 17+ and Angular Material for an internship project demo. This is a **UI-only** application with mock data (no real backend integration).

## Features

### 🏠 Landing Page
- Hero banner with wellness theme
- Feature highlights (Track Habits, Journal Moods, See Progress)
- Call-to-action buttons leading to authentication

### 🔐 Authentication
- Login/Signup forms with reactive validation
- Email and password fields with proper validation
- "Continue as Guest" option for quick access
- Mock authentication (always succeeds)

### 📊 Dashboard Layout
- Responsive sidebar navigation
- Material Design toolbar with user profile
- Clean, professional layout for mobile and desktop

### 📈 Dashboard Overview
- Today's wellness stats cards:
  - Water Intake: Progress tracking with visual indicators
  - Meditation: Session time tracking
  - Sleep: Hours logged with quality indicators
- Quick action cards for easy navigation
- Interactive progress bars and statistics

### ✅ Habits Tracking
- List of daily wellness habits
- Checkbox completion tracking
- Visual progress indicators
- Add/Edit/Delete functionality (UI ready)

### 📝 Mood Journal
- Mood tracking interface (placeholder)
- Journal entry form (coming soon)
- Previous entries display (planned)

### 📊 Progress Analytics
- Tabbed interface for different time periods
- Chart.js integration ready (placeholder)
- Weekly and monthly views (planned)

## Technology Stack

- **Framework**: Angular 20.0.0
- **UI Library**: Angular Material 20.2.5
- **Styling**: SCSS with custom Material theme
- **Charts**: Chart.js & ng2-charts (ready for implementation)
- **Routing**: Angular Router with guards
- **Architecture**: Standalone components, reactive services

## Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn
- Angular CLI

### Installation

1. **Clone and navigate to the project**:
   ```bash
   cd webetar
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   # or
   ng serve
   ```

4. **Open your browser** and navigate to `http://localhost:4200`

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
