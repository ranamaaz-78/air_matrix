// ============================================
// Panel Toggle & Collapsed Sidebar Controls
// ============================================

(function() {
    const leftPanel = document.querySelector('.viewer-left-panel');
    const rightPanel = document.querySelector('.right-panel');
    const collapsedLeft = document.querySelector('.collapsed-sidebar.left');
    const collapsedRight = document.querySelector('.collapsed-sidebar.right');
    const leftToggleBtn = document.getElementById('left-panel-toggle');
    const rightToggleBtn = document.getElementById('right-panel-toggle');

    const sectionMap = {
        raster: document.querySelector('.panel-section[data-section="raster"]'),
        analysis: document.querySelector('.panel-section[data-section="analysis"]'),
        geodatabase: document.querySelector('.panel-section[data-section="geodatabase"]'),
    };

    // Helpers
    function setLeftPanelCollapsed(collapsed) {
        if (!leftPanel || !collapsedLeft) return;
        leftPanel.classList.toggle('collapsed', collapsed);
        collapsedLeft.classList.toggle('hidden', !collapsed);
    }

    function setRightPanelCollapsed(collapsed) {
        if (!rightPanel || !collapsedRight) return;
        rightPanel.classList.toggle('collapsed', collapsed);
        collapsedRight.classList.toggle('hidden', !collapsed);
    }

    function openSection(sectionKey) {
        const target = sectionMap[sectionKey];
        if (!target) return;

        Object.entries(sectionMap).forEach(([key, section]) => {
            if (!section) return;
            const body = section.querySelector('.section-body');
            const chevron = section.querySelector('.section-chevron');
            const isActive = key === sectionKey;

            if (body) body.classList.toggle('collapsed', !isActive);
            if (chevron) chevron.classList.toggle('rotated', !isActive);
        });
    }

    // Default state: panels open, collapsed icons hidden
    setLeftPanelCollapsed(false);
    setRightPanelCollapsed(false);

    // Collapse buttons on headers
    if (leftToggleBtn) {
        leftToggleBtn.addEventListener('click', () => setLeftPanelCollapsed(true));
    }

    if (rightToggleBtn) {
        rightToggleBtn.addEventListener('click', () => setRightPanelCollapsed(true));
    }

    // Expand left panel from collapsed bar
    if (collapsedLeft) {
        collapsedLeft.querySelectorAll('.expand-panel-btn[data-panel="left"]').forEach(btn => {
            btn.addEventListener('click', () => setLeftPanelCollapsed(false));
        });

        collapsedLeft.querySelectorAll('.sidebar-icon[data-section]').forEach(icon => {
            icon.addEventListener('click', () => {
                const sectionKey = icon.getAttribute('data-section');
                setLeftPanelCollapsed(false);
                openSection(sectionKey);
            });
        });
    }

    // Expand right panel from collapsed bar
    if (collapsedRight) {
        collapsedRight.querySelectorAll('.expand-panel-btn[data-panel="right"]').forEach(btn => {
            btn.addEventListener('click', () => setRightPanelCollapsed(false));
        });

        collapsedRight.querySelectorAll('.sidebar-icon[data-panel="right"]').forEach(icon => {
            icon.addEventListener('click', () => setRightPanelCollapsed(false));
        });
    }
})();
