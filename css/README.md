# IoT Dashboard CSS Framework

A modern, lightweight, and responsive CSS framework designed for building beautiful IoT dashboards with a **Neumorphic (Soft UI)** aesthetic.

![IoT Dashboard Demo](./demo-preview.png)
*(Note: Replace with actual screenshot)*

## 🚀 Features

-   **Neumorphic Design System**: Soft shadows, rounded corners, and a clean color palette (`variables.css`).
-   **Fully Responsive**:
    -   **Mobile**: Smooth stacked layout.
    -   **Tablet**: Floating "Device Frame" container.
    -   **Desktop**: Full-width dashboard with Sidebar logic.
-   **Advanced Components**:
    -   **Smart Dials**: Thermostat and RGB Lamp controls.
    -   **Arc Sliders**: Interactive brightness visualization.
    -   **Cards**: Standard, Active, and Mode Selection variants.
    -   **Animations**: Ripple and orbit effects.
-   **Interactive**: Vanilla JavaScript (`main.js`) handles all logic without external framework dependencies.

## 📂 Project Structure

```bash
.
├── index.html          # Demo Dashboard (Live Preview)
├── README.md           # Documentation
└── src
    ├── css
    │   ├── iot.css     # Main entry point (Imports all modules)
    │   ├── variables.css # Design tokens
    │   ├── layout.css  # Grid & Responsive logic
    │   └── components  # Individual component styles
    │       ├── button.css
    │       ├── card.css
    │       ├── dial.css
    │       ├── nav.css
    │       └── ...
    └── js
        └── main.js     # Interaction logic
```

## 🛠 Usage

1.  **Link the CSS**:
    Add `iot.css` to your `<head>`:
    ```html
    <link rel="stylesheet" href="src/css/iot.css">
    ```

2.  **Add Structure**:
    Wrap your content in the responsive container:
    ```html
    <body>
        <div class="iot-container">
            <nav class="iot-nav">...</nav>
            <main class="iot-main-content">
                <!-- Dashboard Content -->
            </main>
        </div>
    </body>
    ```

3.  **Use Components**:
    Example of a basic card:
    ```html
    <div class="iot-card">
        <h3>Living Room</h3>
        <p class="iot-text-secondary">Connected</p>
    </div>
    ```

4.  **Enable Interactivity**:
    Include `main.js` at the end of your `<body>`:
    ```html
    <script src="src/js/main.js"></script>
    ```

## 🧩 Components Guide

### Thermostat Dial (`.iot-dial`)
A circular control for temperature.
-   **Usage**: See `dial.css` and `index.html` demo.
-   **Interaction**: Click to toggle between warm/cool states (Demo logic).

### RGB Lamp (`.iot-dial--rgb`)
A full-spectrum color picker.
-   **Usage**: Add `.iot-dial--rgb` class.
-   **Interaction**: Click the center to toggle ON/OFF. Click the ring to pick a color.

### Brightness Arc (`.iot-arc-slider`)
Interactive SVG slider.
-   **Interaction**: Drag horizontally across the component to adjust brightness percentage.

## 📱 Responsive Breakpoints

-   **SM (< 768px)**: Mobile View.
-   **MD (768px - 1200px)**: Tablet "Frame" View.
-   **XL (> 1200px)**: Desktop Sidebar View.

## 📄 License

Open Source. Use freely for your IoT projects.
