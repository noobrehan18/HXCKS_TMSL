# Let's Talk - College Support Community

## Overview

Let's Talk is a web-based college support community platform designed to help students connect, share problems, access mentorship, maintain personal journals, and find academic resources. The application provides a safe space for college students to seek support, share experiences, and build meaningful connections within their academic community. The platform features a problems feed where students can post anonymously, a mentorship system with available mentors, personal journaling capabilities, and a curated resource library.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Single-page application (SPA)** built with vanilla JavaScript, HTML5, and CSS3
- **Component-based UI design** using semantic HTML elements and custom CSS classes
- **Responsive design** implemented with Tailwind CSS framework for consistent styling across devices
- **Modular JavaScript architecture** with separate functions for different features (posts, journal, mentors, resources)

### Data Storage Solution
- **Client-side storage** using browser localStorage API for data persistence
- **JSON-based data structure** for storing posts, mentors, resources, and user information
- **Automatic data initialization** with default mentor profiles when storage is empty
- **Real-time data synchronization** between UI and localStorage

### User Interface Framework
- **Tailwind CSS** as the primary CSS framework for utility-first styling
- **Font Awesome** integration for consistent iconography throughout the application
- **Google Fonts (Inter)** for typography consistency
- **Custom CSS variables** for theme colors and consistent design tokens

### Core Features Architecture
- **Problems Feed**: Anonymous posting system with local storage persistence
- **Mentorship System**: Pre-populated mentor profiles with expertise areas, ratings, and availability status
- **Personal Journaling**: Auto-save functionality with clear and restore capabilities
- **Resource Library**: Categorized academic resources with search and filtering capabilities
- **Real-time Chat**: Simulated mentor communication interface

### State Management
- **Local state management** through JavaScript variables and localStorage
- **Event-driven updates** using DOM event listeners for user interactions
- **Automatic UI re-rendering** when data changes occur

## External Dependencies

### CDN Dependencies
- **Tailwind CSS**: Utility-first CSS framework loaded via CDN for rapid UI development
- **Font Awesome 6.4.0**: Icon library for consistent visual elements across the platform
- **Google Fonts API**: Inter font family for modern typography

### Browser APIs
- **localStorage API**: Primary data persistence mechanism for all user data
- **DOM API**: For dynamic content rendering and user interaction handling
- **CSS Custom Properties**: For theme customization and consistent styling

### Development Dependencies
- **No build tools required**: Direct browser execution with vanilla JavaScript
- **No server infrastructure**: Fully client-side application architecture
- **No external databases**: All data stored locally in browser storage