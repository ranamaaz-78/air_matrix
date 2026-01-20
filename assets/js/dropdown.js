// ============================================
// Dropdown Manager - Custom Classes (No Bootstrap Conflict)
// ============================================

(function() {
    // Click on any dropdown toggle
    document.addEventListener('click', function(e) {
        const toggle = e.target.closest('.air-dropdown-toggle');
        
        if (toggle) {
            e.stopPropagation();
            const dropdown = toggle.closest('.air-dropdown');
            const menu = dropdown ? dropdown.querySelector('.air-dropdown-menu') : null;
            
            if (menu) {
                const isOpen = !menu.classList.contains('hidden');
                
                // Close all dropdowns first
                closeAllDropdowns();
                
                // If it was closed, open it. If it was open, keep it closed.
                if (!isOpen) {
                    menu.classList.remove('hidden');
                    toggle.classList.add('active');
                }
            }
        } else {
            // Click outside - close all
            closeAllDropdowns();
        }
    });

    // Close all dropdowns
    function closeAllDropdowns() {
        document.querySelectorAll('.air-dropdown-menu').forEach(menu => {
            menu.classList.add('hidden');
        });
        document.querySelectorAll('.air-dropdown-toggle').forEach(btn => {
            btn.classList.remove('active');
        });
    }

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllDropdowns();
        }
    });
})();
