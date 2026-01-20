// ============================================
// Panel Section - Collapse & Master Toggle
// ============================================

(function() {
    
    // ========== Collapse/Expand on Chevron Click ==========
    document.addEventListener('click', function(e) {
        const chevron = e.target.closest('.section-chevron');
        
        if (chevron) {
            const section = chevron.closest('.panel-section');
            const body = section ? section.querySelector('.section-body') : null;
            
            if (body) {
                body.classList.toggle('collapsed');
                chevron.classList.toggle('rotated');
            }
        }
    });

    // ========== Master Toggle - Check/Uncheck All ==========
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('section-toggle')) {
            const section = e.target.closest('.panel-section');
            const body = section ? section.querySelector('.section-body') : null;
            
            if (body) {
                const checkboxes = body.querySelectorAll('input[type="checkbox"]');
                checkboxes.forEach(function(checkbox) {
                    checkbox.checked = e.target.checked;
                });
            }
        }
    });

})();
