// ============================================
// Raster Modal Flow Manager
// ============================================

(function() {
    // Modal elements
    const rasterTypeModal = document.getElementById('select-raster-type-modal');
    const indexTypeModal = document.getElementById('select-index-type-modal');
    const generalUploaderModal = document.getElementById('general-uploader');
    const generalUploaderTitle = document.getElementById('general-uploader-title');
    
    // Bootstrap modal instances
    let rasterTypeModalInstance = null;
    let indexTypeModalInstance = null;
    let generalUploaderModalInstance = null;
    
    // Initialize Bootstrap modals
    if (rasterTypeModal) {
        rasterTypeModalInstance = new bootstrap.Modal(rasterTypeModal);
    }
    if (indexTypeModal) {
        indexTypeModalInstance = new bootstrap.Modal(indexTypeModal);
    }
    if (generalUploaderModal) {
        generalUploaderModalInstance = new bootstrap.Modal(generalUploaderModal);
    }
    
    // Heading mappings
    const headingMap = {
        'rgb': 'Upload RGB Imagery',
        'dem': 'Upload DEM (Elevation)',
        'gndvi': 'Upload GNDVI Index',
        'ndre': 'Upload NDRE Index',
        'ndvi': 'Upload NDVI Index',
        'ndwi': 'Upload NDWI Index',
        'savi': 'Upload SAVI Index'
    };
    
    // Function to open general uploader with heading
    function openGeneralUploader(type) {
        if (!generalUploaderModalInstance || !generalUploaderTitle) return;
        
        // Update heading
        const heading = headingMap[type] || 'General Uploader';
        generalUploaderTitle.textContent = heading;
        
        // Close other modals first
        if (rasterTypeModalInstance) {
            rasterTypeModalInstance.hide();
        }
        if (indexTypeModalInstance) {
            indexTypeModalInstance.hide();
        }
        
        // Open general uploader after a short delay to ensure smooth transition
        setTimeout(() => {
            generalUploaderModalInstance.show();
        }, 150);
    }
    
    // Handle raster type option clicks
    const rasterTypeOptions = document.querySelectorAll('.raster-type-option');
    rasterTypeOptions.forEach(option => {
        option.addEventListener('click', function() {
            const type = this.getAttribute('data-type');
            
            if (type === 'index') {
                // Open index type modal
                if (rasterTypeModalInstance) {
                    rasterTypeModalInstance.hide();
                }
                setTimeout(() => {
                    if (indexTypeModalInstance) {
                        indexTypeModalInstance.show();
                    }
                }, 150);
            } else if (type === 'rgb' || type === 'dem') {
                // Open general uploader with appropriate heading
                openGeneralUploader(type);
            }
        });
    });
    
    // Handle index type option clicks
    const indexTypeOptions = document.querySelectorAll('.index-type-option');
    indexTypeOptions.forEach(option => {
        option.addEventListener('click', function() {
            const indexType = this.getAttribute('data-index');
            openGeneralUploader(indexType);
        });
    });
    
    // Close general uploader when raster/index modals are closed
    if (rasterTypeModal) {
        rasterTypeModal.addEventListener('hidden.bs.modal', function() {
            if (generalUploaderModalInstance) {
                const generalUploaderInstance = bootstrap.Modal.getInstance(generalUploaderModal);
                if (generalUploaderInstance) {
                    generalUploaderInstance.hide();
                }
            }
        });
    }
    
    if (indexTypeModal) {
        indexTypeModal.addEventListener('hidden.bs.modal', function() {
            if (generalUploaderModalInstance) {
                const generalUploaderInstance = bootstrap.Modal.getInstance(generalUploaderModal);
                if (generalUploaderInstance) {
                    generalUploaderInstance.hide();
                }
            }
        });
    }
    
    // Handle general uploader modal close/cancel buttons
    if (generalUploaderModal) {
        // Function to close modal - more robust
        function closeGeneralUploader() {
            // Try multiple methods to ensure modal closes
            let instance = bootstrap.Modal.getInstance(generalUploaderModal);
            
            if (!instance && generalUploaderModalInstance) {
                instance = generalUploaderModalInstance;
            }
            
            if (instance) {
                instance.hide();
            } else {
                // Fallback: direct DOM manipulation
                generalUploaderModal.classList.remove('show');
                generalUploaderModal.style.display = 'none';
                document.body.classList.remove('modal-open');
                document.body.style.overflow = '';
                document.body.style.paddingRight = '';
                
                // Remove backdrop
                const backdrops = document.querySelectorAll('.modal-backdrop');
                backdrops.forEach(backdrop => backdrop.remove());
            }
        }
        
        // Attach handlers when modal is shown (ensures buttons exist)
        generalUploaderModal.addEventListener('shown.bs.modal', function() {
            // Close button in header
            const closeBtn = generalUploaderModal.querySelector('.modal-close');
            if (closeBtn) {
                // Remove any existing handlers and add new one
                closeBtn.setAttribute('onclick', '');
                closeBtn.onclick = function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    closeGeneralUploader();
                    return false;
                };
            }
            
            // Cancel button in footer
            const cancelBtn = generalUploaderModal.querySelector('.modal-footer .btn-secondary[data-bs-dismiss="modal"]');
            if (cancelBtn) {
                // Keep data-bs-dismiss but also add our handler
                cancelBtn.onclick = function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    closeGeneralUploader();
                    return false;
                };
            }
        });
    }
})();
