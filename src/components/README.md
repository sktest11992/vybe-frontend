# Reusable Components

This directory contains reusable UI components that can be used throughout the application.

## Components

### Input
A flexible input component with support for labels, icons, validation states, and various input types.

**Props:**
- `type` - Input type (text, email, password, etc.)
- `name` - Input name attribute
- `value` - Input value
- `onChange` - Change handler function
- `placeholder` - Placeholder text
- `label` - Label text (optional)
- `required` - Whether the field is required
- `error` - Error message to display
- `className` - Additional CSS classes
- `icon` - Icon component to display on the right
- `onIconClick` - Icon click handler

**Example:**
```jsx
<Input
  type="email"
  name="email"
  value={email}
  onChange={handleChange}
  label="Email Address"
  required
  placeholder="Enter your email"
/>
```

### Button
A versatile button component with multiple variants, sizes, and states.

**Props:**
- `children` - Button content
- `type` - Button type (button, submit, reset)
- `variant` - Button style variant (primary, secondary, outline, danger, success)
- `size` - Button size (sm, md, lg)
- `fullWidth` - Whether button should take full width
- `disabled` - Whether button is disabled
- `loading` - Whether to show loading spinner
- `className` - Additional CSS classes
- `onClick` - Click handler function

**Example:**
```jsx
<Button
  variant="primary"
  size="md"
  fullWidth
  loading={isSubmitting}
  onClick={handleSubmit}
>
  Submit Form
</Button>
```

### Card
A container component with configurable shadows, padding, and border radius.

**Props:**
- `children` - Card content
- `className` - Additional CSS classes
- `shadow` - Shadow level (none, sm, md, lg, xl, 2xl)
- `padding` - Padding size (none, sm, md, lg, xl)
- `rounded` - Border radius (none, sm, md, lg, xl, 2xl, full)

**Example:**
```jsx
<Card shadow="lg" padding="lg" rounded="xl">
  <h2>Card Title</h2>
  <p>Card content goes here...</p>
</Card>
```

### Divider
A horizontal divider line with optional centered text.

**Props:**
- `text` - Text to display in the center
- `className` - Additional CSS classes
- `textClassName` - CSS classes for the text
- `lineClassName` - CSS classes for the lines

**Example:**
```jsx
<Divider text="Or continue with" className="my-6" />
```

### SocialButton
A button component specifically designed for social login buttons.

**Props:**
- `children` - Button text
- `icon` - Social platform icon
- `provider` - Social platform name
- `onClick` - Click handler function
- `className` - Additional CSS classes
- `variant` - Button variant (default, facebook, google)

**Example:**
```jsx
<SocialButton
  icon={<FacebookIcon />}
  provider="facebook"
  onClick={handleFacebookLogin}
>
  Continue with Facebook
</SocialButton>
```

### OTPInput
A specialized input component for One-Time Password (OTP) verification codes.

**Props:**
- `length` - Number of OTP digits (default: 6)
- `value` - Current OTP value
- `onChange` - Change handler function
- `onComplete` - Callback when OTP is complete
- `className` - Additional CSS classes
- `autoFocus` - Whether to auto-focus first input (default: true)
- `disabled` - Whether inputs are disabled
- `error` - Whether to show error state

**Example:**
```jsx
<OTPInput
  length={6}
  value={otp}
  onChange={handleOTPChange}
  onComplete={handleOTPComplete}
  error={!!error}
/>
```

### Avatar
A profile picture component with fallback support and multiple sizes.

**Props:**
- `src` - Image source URL
- `alt` - Alt text for accessibility
- `size` - Avatar size (xs, sm, md, lg, xl, 2xl)
- `className` - Additional CSS classes
- `fallback` - Fallback text when no image is provided

**Example:**
```jsx
<Avatar
  src={user.avatar}
  alt={user.name}
  size="lg"
  fallback={user.initials}
/>
```

### Badge
A status indicator component with multiple color variants.

**Props:**
- `children` - Badge content
- `variant` - Color variant (default, primary, success, warning, danger, info)
- `size` - Badge size (sm, md, lg)
- `className` - Additional CSS classes

**Example:**
```jsx
<Badge variant="success" size="md">
  Online
</Badge>
```

### IconButton
An interactive icon button with hover states and focus management.

**Props:**
- `children` - Icon content
- `onClick` - Click handler function
- `variant` - Button variant (default, primary, secondary, danger)
- `size` - Button size (sm, md, lg)
- `disabled` - Whether button is disabled
- `className` - Additional CSS classes

**Example:**
```jsx
<IconButton
  variant="primary"
  size="md"
  onClick={handleClick}
>
  🔔
</IconButton>
```

## Usage Patterns

### Form Layout
```jsx
<Card shadow="lg" padding="lg">
  <form className="space-y-4">
    <Input
      label="Username"
      name="username"
      required
    />
    <Input
      type="password"
      label="Password"
      name="password"
      required
    />
    <Button type="submit" fullWidth>
      Sign In
    </Button>
  </form>
</Card>
```

### Button Variants
```jsx
<div className="space-x-4">
  <Button variant="primary">Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="outline">Outline</Button>
  <Button variant="danger">Danger</Button>
  <Button variant="success">Success</Button>
</div>
```

### Responsive Design
All components are built with Tailwind CSS and are fully responsive. They automatically adapt to different screen sizes and maintain consistent spacing and typography.

## Customization

### Theme Colors
Components use Tailwind's color palette. You can customize colors by modifying the `tailwind.config.js` file.

### Spacing
Components use Tailwind's spacing scale. Adjust padding, margins, and gaps using Tailwind classes.

### Typography
Components inherit the font family from the parent container. Use the `font-['Inter',sans-serif]` class for consistent typography.

## Accessibility

All components include:
- Proper ARIA labels and roles
- Keyboard navigation support
- Focus management
- Screen reader compatibility
- High contrast support

## Performance

Components are optimized for:
- Minimal re-renders
- Efficient DOM updates
- Small bundle size
- Fast rendering
