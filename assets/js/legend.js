// ============================================
// Legend Toggle & Drag - Simple
// ============================================

(function() {
    const legendBtn = document.getElementById('btn-legend');
    const legendPopup = document.getElementById('legend-popup');
    const legendClose = document.getElementById('btn-close-legend');
    const legendHeader = document.querySelector('.legend-header');

    // Toggle legend on button click
    if (legendBtn && legendPopup) {
        legendBtn.addEventListener('click', function() {
            legendPopup.classList.toggle('hidden');
        });
    }

    // Close legend on × click
    if (legendClose && legendPopup) {
        legendClose.addEventListener('click', function() {
            legendPopup.classList.add('hidden');
        });
    }

    // ========== Drag Functionality ==========
    if (legendHeader && legendPopup) {
        let isDragging = false;
        let startX, startY, startLeft, startTop;

        legendHeader.style.cursor = 'move';

        legendHeader.addEventListener('mousedown', function(e) {
            // Don't drag if clicking close button
            if (e.target.closest('.legend-close')) return;
            
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            
            const rect = legendPopup.getBoundingClientRect();
            startLeft = rect.left;
            startTop = rect.top;
            
            legendPopup.style.position = 'fixed';
            legendPopup.style.left = startLeft + 'px';
            legendPopup.style.top = startTop + 'px';
            legendPopup.style.right = 'auto';
            
            e.preventDefault();
        });

        document.addEventListener('mousemove', function(e) {
            if (!isDragging) return;
            
            const deltaX = e.clientX - startX;
            const deltaY = e.clientY - startY;
            
            legendPopup.style.left = (startLeft + deltaX) + 'px';
            legendPopup.style.top = (startTop + deltaY) + 'px';
        });

        document.addEventListener('mouseup', function() {
            isDragging = false;
        });
    }
})();
