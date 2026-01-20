// ============================================
// Color Picker Manager
// ============================================

(function() {
    const colorInput = document.getElementById('annotation-color');
    const colorPresets = document.querySelectorAll('.color-preset');
    
    if (!colorInput || colorPresets.length === 0) return;
    
    // ========== Handle Color Preset Click ==========
    colorPresets.forEach(preset => {
        preset.addEventListener('click', function() {
            const color = this.getAttribute('data-color');
            
            // Update color input value
            colorInput.value = color;
            
            // Remove active class from all presets
            colorPresets.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked preset
            this.classList.add('active');
            
            // Trigger change event on color input
            colorInput.dispatchEvent(new Event('change', { bubbles: true }));
        });
    });
    
    // ========== Handle Manual Color Input Change ==========
    colorInput.addEventListener('change', function() {
        const currentColor = this.value.toLowerCase();
        
        // Check if current color matches any preset
        let matchedPreset = null;
        colorPresets.forEach(preset => {
            const presetColor = preset.getAttribute('data-color').toLowerCase();
            if (presetColor === currentColor) {
                matchedPreset = preset;
            }
        });
        
        // Update active state
        colorPresets.forEach(p => p.classList.remove('active'));
        if (matchedPreset) {
            matchedPreset.classList.add('active');
        }
    });
    
    // ========== Initialize Active State ==========
    // Set initial active state based on input value
    const initialColor = colorInput.value.toLowerCase();
    colorPresets.forEach(preset => {
        const presetColor = preset.getAttribute('data-color').toLowerCase();
        if (presetColor === initialColor) {
            preset.classList.add('active');
        }
    });
})();
