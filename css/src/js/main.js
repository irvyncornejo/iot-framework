document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Toggle Switches Logging ---
    const toggles = document.querySelectorAll('.iot-switch input[type="checkbox"]');
    toggles.forEach(toggle => {
        toggle.addEventListener('change', (e) => {
            const card = e.target.closest('.iot-card');
            const deviceName = card ? card.querySelector('h3, p')?.innerText : 'Device';
            console.log(`${deviceName} is now ${e.target.checked ? 'ON' : 'OFF'}`);

            // Optional: Visual feedback on the card itself (simple opacity change example)
            // if(card && card.classList.contains('iot-card')) {
            //    card.style.opacity = e.target.checked ? '1' : '0.8';
            // }
        });
    });

    // --- 2. Sliders (Range Input) ---
    const sliders = document.querySelectorAll('.iot-range');
    sliders.forEach(slider => {
        // Find the display element. We assume it's in a sibling container or nearby.
        // For the demo "Smart Light", the text is in an adjacent div.
        const card = slider.closest('.iot-card');
        if (card) {
            const display = card.querySelector('h2'); // The "56%" text
            if (display) {
                slider.addEventListener('input', (e) => {
                    display.innerText = `${e.target.value}%`;
                });
            }
        }
    });

    // --- 3. Arc Slider Logic (Brightness) ---
    const arcFill = document.querySelector('.iot-arc-fill');
    const arcDisplay = document.querySelector('.iot-percentage-display h2');
    const arcSliderContainer = document.querySelector('.iot-arc-slider');

    // Total path length of arc is approx 126
    const arcLength = 126;

    function setArc(percent) {
        // Clamp 0-100
        percent = Math.max(0, Math.min(100, percent));

        // Map percent to dashoffset
        // 0% = full offset (126), 100% = 0 offset
        const offset = arcLength - (percent / 100) * arcLength;

        if (arcFill) arcFill.style.strokeDashoffset = offset;
        if (arcDisplay) arcDisplay.innerText = Math.round(percent) + '%';
    }

    if (arcSliderContainer) {
        let isDraggingArc = false;

        function updateArcFromEvent(e) {
            const rect = arcSliderContainer.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const x = e.clientX - centerX;
            const maxDist = rect.width / 2;

            // Map x (-100 to 100) to percen (0 to 100)
            let percent = ((x + maxDist) / (maxDist * 2)) * 100;

            setArc(percent);
        }

        arcSliderContainer.addEventListener('mousedown', (e) => {
            isDraggingArc = true;
            updateArcFromEvent(e);
            arcSliderContainer.style.cursor = 'grabbing';
        });

        window.addEventListener('mousemove', (e) => {
            if (isDraggingArc) {
                e.preventDefault();
                updateArcFromEvent(e);
            }
        });

        window.addEventListener('mouseup', () => {
            if (isDraggingArc) {
                isDraggingArc = false;
                arcSliderContainer.style.cursor = 'grab';
            }
        });

        // Touch support
        arcSliderContainer.addEventListener('touchstart', (e) => {
            isDraggingArc = true;
            const touch = e.touches[0];
            updateArcFromEvent(touch);
        });

        window.addEventListener('touchmove', (e) => {
            if (isDraggingArc) {
                e.preventDefault();
                const touch = e.touches[0];
                updateArcFromEvent(touch);
            }
        }, { passive: false });

        window.addEventListener('touchend', () => isDraggingArc = false);

        // Initialize (e.g. 56%)
        setArc(56);
        arcSliderContainer.style.cursor = 'grab';
    }

    // --- 4. Navigation Active State ---
    const navItems = document.querySelectorAll('.iot-nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active from all
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add to clicked
            item.classList.add('active');

            // Logic to change icons color if needed (CSS handles most of this via class)
            // But we might want to swap SVG stroke colors if not using `currentColor` perfectly
            // In our CSS, .active sets color: white, others have color: var(--text-secondary)
            // The Inner SVGs use 'stroke="currentColor"' which works perfect.
            // EXCEPT the active one in HTML example had hardcoded stroke="white".
            // Let's fix that in HTML cleanup or just rely on CSS inheritance.

            const svg = item.querySelector('svg');
            if (svg) svg.style.stroke = 'currentColor';
        });
    });

    // --- 5. Mode Selection (Radio Behavior) ---
    const modeCards = document.querySelectorAll('.iot-card-select');
    modeCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove active from siblings
            const parent = card.parentElement;
            parent.querySelectorAll('.iot-card-select').forEach(c => c.classList.remove('active'));

            // Activate this one
            card.classList.add('active');
            console.log(`Mode selected: ${card.innerText.trim()}`);
        });
    });

    // --- 6. Dial Interaction (Simple Visual Hack) ---
    // Making the thermostat dial draggable
    // Simple Dial Interaction (Demo)
    const dial = document.querySelector('.iot-dial');
    const dialThumb = document.querySelector('.iot-dial-thumb');
    const dialTemp = document.querySelector('.iot-dial-center h2');

    if (dial && dialThumb) {
        let isCool = true;
        dial.addEventListener('click', () => {
            // Simple toggle logic for demo
            if (isCool) {
                dialThumb.style.transform = 'rotate(230deg)';
                dialTemp.innerText = '24°';
                isCool = false;
            } else {
                dialThumb.style.transform = 'rotate(45deg)';
                dialTemp.innerText = '18°';
                isCool = true;
            }
        });
    }

    // --- 7. RGB Lamp Interaction ---
    const rgbContainer = document.querySelector('.iot-dial--rgb-container');

    if (rgbContainer) {
        const rgbDial = rgbContainer.querySelector('.iot-dial--rgb');
        const rgbThumb = rgbContainer.querySelector('.iot-dial-thumb');
        const rgbCenter = rgbDial.querySelector('.iot-dial-center');
        const rgbTitle = rgbCenter.querySelector('h2');
        const rgbSub = rgbCenter.querySelector('span');

        let isRGBOn = false;
        let currentColor = '#ffffff';

        function getColorFromAngle(angle) {
            // HSL: 0=Red, 120=Green, 240=Blue.
            // Our dial starts at top (0deg visual).
            // Conic gradient: Red(0deg top) -> Orange -> Yellow...
            // So Angle 0-360 maps directly to HSL Hue 0-360.
            return `hsl(${angle}, 100%, 50%)`;
        }

        // 1. Center Toggle
        rgbCenter.addEventListener('click', (e) => {
            e.stopPropagation(); // Don't trigger dial color pick
            isRGBOn = !isRGBOn;

            if (isRGBOn) {
                rgbTitle.innerText = 'ON';
                rgbSub.innerText = 'Color Mode';
                rgbCenter.style.backgroundColor = currentColor;
                rgbCenter.style.boxShadow = `0 0 30px ${currentColor}, var(--neumorphic-out)`;
                rgbThumb.style.opacity = '1';
            } else {
                rgbTitle.innerText = 'OFF';
                rgbSub.innerText = 'Tap to Start';
                rgbCenter.style.backgroundColor = 'var(--bg-color)';
                rgbCenter.style.boxShadow = 'var(--neumorphic-out)';
                rgbThumb.style.opacity = '0.3';
            }
        });

        // 2. Color Picker (Click on Ring)
        rgbContainer.addEventListener('click', (e) => {
            // Only if ON? Or turn ON if clicked? Let's turn ON.

            const rect = rgbContainer.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            // Interaction Point
            const x = e.clientX - centerX;
            const y = e.clientY - centerY;

            // Check radius to ensure we are clicking the ring, not outside
            const radius = Math.sqrt(x * x + y * y);

            // Adjust angle
            // Math.atan2(y,x): 0 is East (Right). +PI is West. +PI/2 is South.
            let angleRad = Math.atan2(y, x);
            let angleDeg = angleRad * (180 / Math.PI);

            // We want 0 at Top.
            // Atan2: Right=0, Down=90, Left=180, Up=-90.
            // CSS Rotate: Top=0, Right=90, Down=180.

            // Transform Atan2 scale to CSS scale:
            // CSS = Atan2 + 90.
            angleDeg += 90;
            if (angleDeg < 0) angleDeg += 360;

            // Update Thumb
            rgbThumb.style.transform = `rotate(${angleDeg}deg)`;

            // Update Color
            currentColor = getColorFromAngle(angleDeg);

            // Auto turn on
            if (!isRGBOn) {
                isRGBOn = true;
                rgbTitle.innerText = 'ON';
                rgbSub.innerText = 'Color Mode';
                rgbThumb.style.opacity = '1';
            }

            rgbCenter.style.backgroundColor = currentColor;
            rgbCenter.style.boxShadow = `0 0 30px ${currentColor}, var(--neumorphic-out)`;
        });
    }

    // --- 8. Add Device Modal Logic ---
    const addBtn = document.querySelector('.btn-add-device');
    const modal = document.getElementById('addDeviceModal');
    const cancelBtn = document.querySelector('.btn-cancel');
    const createBtn = document.querySelector('#addDeviceForm'); // Form submission

    if (addBtn && modal) {
        // Open
        addBtn.addEventListener('click', () => {
            modal.classList.add('open');
        });

        // Close on Cancel
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                modal.classList.remove('open');
            });
        }

        // Close on Background Click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('open');
            }
        });

        // --- 9. Color Picker Logic ---
        const swatches = document.querySelectorAll('.soft-color-swatch');
        swatches.forEach(swatch => {
            swatch.addEventListener('click', () => {
                // Remove active from all
                swatches.forEach(s => s.classList.remove('active'));
                // Add to clicked
                swatch.classList.add('active');

                // Trigger the radio input inside (redundant if label, but ensures safety)
                const input = swatch.querySelector('input');
                if (input) input.checked = true;
            });
        });

        // Handle Form Submit
        if (createBtn) {
            createBtn.addEventListener('submit', (e) => {
                e.preventDefault();
                // Gather data
                const name = document.getElementById('deviceName').value || 'New Device';
                const type = document.getElementById('deviceType').value;
                const modal = document.getElementById('addDeviceModal');

                // Get Color Class
                const colorInput = document.querySelector('input[name="card-color"]:checked');
                const colorClass = colorInput ? colorInput.value : '';

                if (name) {
                    // Create Card
                    const grid = document.getElementById('devices-grid');
                    const newCard = document.createElement('div');
                    newCard.className = 'iot-card'; // Note: check if iot-card-sm exists in this version, using standard iot-card

                    if (colorClass) {
                        newCard.classList.add(colorClass);
                    }

                    // Map Type to Icon/Emoji (Simple mapping for demo)
                    let iconEmoji = '🔌';
                    if (type === 'light') iconEmoji = '💡';
                    if (type === 'thermostat') iconEmoji = '❄️';
                    if (type === 'tv') iconEmoji = '📺';
                    if (type === 'lock') iconEmoji = '🔒';
                    if (type === 'fan') iconEmoji = '🌪';

                    newCard.innerHTML = `
                        <div class="iot-flex iot-justify-between iot-mb-md">
                            <span style="font-size: 24px;">${iconEmoji}</span>
                        </div>
                        <h3 class="iot-mb-sm">${name}</h3>
                        <p class="iot-text-secondary iot-mb-md">Just Added</p>
                        <div class="iot-switch">
                            <input type="checkbox">
                            <span class="iot-slider-toggle"></span>
                        </div>
                    `;

                    grid.appendChild(newCard);

                    // Close & Reset
                    if (modal) modal.classList.remove('open');
                    createBtn.reset();
                }
            });
        }
    }

});
