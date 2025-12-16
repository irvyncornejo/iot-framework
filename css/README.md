# IoT Dashboard CSS Framework

A modern, Neumorphic (Soft UI) CSS framework designed for building beautiful IoT dashboards and controller interfaces. Mobile-first, lightweight, and customizable.

## 🌈 New Feature: Pastel Color Themes
You can now apply soft pastel backrounds to your cards.

**Colors Available:**
- `bg-pastel-blue` (#E3F2FD)
- `bg-pastel-green` (#E8F5E9)
- `bg-pastel-yellow` (#FFFDE7)
- `bg-pastel-red` (#FFEBEE)
- `bg-pastel-purple` (#F3E5F5)

**Usage:**
Add the class to any `.iot-card` logic:
```html
<div class="iot-card bg-pastel-blue">
    <h3>Cool Blue Card</h3>
</div>
```

**Selection UI:**
The "Add Device" modal includes a fully functional color picker. Clicking a color applies an active state with checkmark validation.

## 🚀 Features

*   **Neumorphic Aesthetics**: Soft shadows, rounded corners, and subtle gradients.
*   **Mobile-First Grid**: Responsive using CSS Grid and Flexbox.
*   **IoT Components**:
    *   **Thermostat Dial**: Circular control for temperature.
    *   **RGB Lamp**: Interactive color picker dial.
    *   **Smart Light Slider**: Arc-based brightness control.
    *   **Mode Selector**: Card-based radio toggles.
*   **Interactivity**:
    *   Draggable sliders (Touch & Mouse support).
    *   Clickable toggle switches.
    *   Animated ripple effects for device discovery.
    *   **New**: Modal for creating devices with generic form fields.

## 📂 Project Structure

```bash
css/
├── src/
│   ├── css/
│   │   ├── components/
│   │   │   ├── button.css
│   │   │   ├── card.css      # Card styles + modifiers
│   │   │   ├── control.css   # Switches & Sliders
│   │   │   ├── dial.css      # Circular components
│   │   │   ├── modal.css     # New Device Modal
│   │   │   └── ...
│   │   ├── layout.css        # Grid & Pastel Utilities
│   │   ├── variables.css     # Colors & Tokens
│   │   └── iot.css           # Main bundle
│   └── js/
│       └── main.js           # All interaction logic
├── index.html                # Demo Dashboard
└── README.md
```

## 🛠 Usage

1.  **Link CSS**:
    ```html
    <link rel="stylesheet" href="src/css/iot.css">
    ```

2.  **HTML Structure**:
    Use the `iot-container` class to wrap your app.

3.  **Components**:
    See `index.html` for full examples of all components in action.

## 📜 License
MIT
