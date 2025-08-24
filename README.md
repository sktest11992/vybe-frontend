# Vybe Login Screen

A responsive login screen built with React and Tailwind CSS, designed to work across all device breakpoints.

## Features

- **Responsive Design**: Optimized for mobile, tablet, and desktop screens
- **Modern UI**: Clean, professional design with smooth animations
- **Form Handling**: React state management for form inputs
- **Social Login**: Facebook and Google login options
- **Accessibility**: Proper focus states and semantic HTML
- **Inter Font**: Uses the preferred Inter font family
- **Reusable Components**: Modular, maintainable component architecture

## Breakpoints

- **Mobile**: 375px and below
- **Tablet**: 768px and below  
- **Desktop Small**: 1024px and below
- **Desktop Large**: 1440px and above

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

## Project Structure

```
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Input.jsx   # Input component
│   │   ├── Button.jsx  # Button component
│   │   ├── Card.jsx    # Card component
│   │   ├── Divider.jsx # Divider component
│   │   ├── SocialButton.jsx # Social login button
│   │   ├── OTPInput.jsx # OTP input component
│   │   ├── Avatar.jsx  # Avatar component
│   │   ├── Badge.jsx   # Badge component
│   │   ├── IconButton.jsx # Icon button component
│   │   └── index.js    # Component exports
│   ├── App.jsx          # Main app component
│   ├── LoginScreen.jsx  # Login screen component
│   ├── SignUpScreen.jsx # Sign up screen component
│   ├── EmailVerificationScreen.jsx # Email verification screen
│   ├── ForgotPasswordScreen.jsx # Forgot password screen
│   ├── SocialMediaDashboard.jsx # Social media dashboard
│   ├── UserProfileScreen.jsx # User profile screen
│   ├── ChatApplication.jsx # Chat application
│   ├── StoriesFeature.jsx # Stories feature
│   ├── FriendsPage.jsx # Friends page
│   ├── DemoPage.jsx     # Demo page with navigation
│   └── index.css        # Global styles with Tailwind
├── tailwind.config.js   # Tailwind configuration
├── postcss.config.js    # PostCSS configuration
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies and scripts
```

## Technologies Used

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **PostCSS** - CSS processing
- **Inter Font** - Modern sans-serif typeface

## Customization

The login screen can be easily customized by modifying:

- Colors in `tailwind.config.js`
- Spacing and sizing in component classes
- Form validation logic
- Social login integration
- Branding elements

### Component Customization

All reusable components can be customized through props:

- **Input**: Labels, icons, validation states, and styling
- **Button**: Variants (primary, secondary, outline, danger, success), sizes, and states
- **Card**: Shadows, padding, and border radius
- **Divider**: Text, styling, and spacing
- **SocialButton**: Icons, variants, and platform-specific styling
- **OTPInput**: Specialized for verification codes with auto-focus and validation
- **Avatar**: Profile picture component with fallback support
- **Badge**: Status indicator component with multiple variants
- **IconButton**: Interactive icon button with hover states

See `src/components/README.md` for detailed component documentation.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
