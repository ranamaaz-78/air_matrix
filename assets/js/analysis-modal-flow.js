// ============================================
// Analysis Modal Flow Manager
// ============================================

(function() {
    // Elements
    const analysisModal = document.getElementById('select-analysis');
    const categoryOptions = document.querySelector('.analysis-category-options');
    const customCategoryForm = document.getElementById('custom-category-form');
    const btnCustomCategory = document.getElementById('btn-custom-category');
    const btnCancelCustom = document.getElementById('btn-cancel-custom');
    const btnConfirmCustom = document.getElementById('btn-confirm-custom');
    const customCategoryName = document.getElementById('custom-category-name');
    const colorOptions = document.querySelectorAll('.color-option');
    
    // General uploader modal
    const generalUploaderModal = document.getElementById('general-uploader');
    const generalUploaderTitle = document.getElementById('general-uploader-title');
    let generalUploaderModalInstance = null;
    
    if (generalUploaderModal) {
        generalUploaderModalInstance = new bootstrap.Modal(generalUploaderModal);
    }
    
    // Selected custom category data
    let selectedCustomColor = null;
    
    // Category heading map
    const categoryHeadingMap = {
        'lowVegetation': 'Upload Low Vegetation Analysis',
        'mediumVegetation': 'Upload Medium Vegetation Analysis',
        'highVegetation': 'Upload High Vegetation Analysis',
        'ladderFuels': 'Upload Ladder Fuels Analysis',
        'custom': 'Upload Custom Category Analysis'
    };
    
    // Function to open general uploader with heading
    function openGeneralUploader(category) {
        if (!generalUploaderModalInstance || !generalUploaderTitle) return;
        
        let heading = categoryHeadingMap[category] || 'Upload Analysis File';
        
        // If custom category, use the custom name
        if (category === 'custom' && customCategoryName && customCategoryName.value.trim()) {
            heading = `Upload ${customCategoryName.value.trim()} Analysis`;
        }
        
        // Update heading
        generalUploaderTitle.textContent = heading;
        
        // Close analysis modal
        if (analysisModal) {
            const analysisModalInstance = bootstrap.Modal.getInstance(analysisModal);
            if (analysisModalInstance) {
                analysisModalInstance.hide();
            }
        }
        
        // Open general uploader after a short delay
        setTimeout(() => {
            generalUploaderModalInstance.show();
        }, 150);
    }
    
    // Show custom category form
    function showCustomForm() {
        if (categoryOptions) {
            categoryOptions.classList.add('hidden');
        }
        if (customCategoryForm) {
            customCategoryForm.classList.remove('hidden');
        }
        // Reset form
        if (customCategoryName) {
            customCategoryName.value = '';
        }
        selectedCustomColor = null;
        updateContinueButton();
        // Reset color selection
        colorOptions.forEach(opt => opt.classList.remove('active'));
    }
    
    // Show category options
    function showCategoryOptions() {
        if (customCategoryForm) {
            customCategoryForm.classList.add('hidden');
        }
        if (categoryOptions) {
            categoryOptions.classList.remove('hidden');
        }
        // Reset form
        if (customCategoryName) {
            customCategoryName.value = '';
        }
        selectedCustomColor = null;
        colorOptions.forEach(opt => opt.classList.remove('active'));
    }
    
    // Update continue button state
    function updateContinueButton() {
        if (!btnConfirmCustom) return;
        const hasName = customCategoryName && customCategoryName.value.trim().length > 0;
        const hasColor = selectedCustomColor !== null;
        btnConfirmCustom.disabled = !(hasName && hasColor);
    }
    
    // Custom category button click
    if (btnCustomCategory) {
        btnCustomCategory.addEventListener('click', function() {
            showCustomForm();
        });
    }
    
    // Cancel custom button click
    if (btnCancelCustom) {
        btnCancelCustom.addEventListener('click', function() {
            showCategoryOptions();
        });
    }
    
    // Custom category name input
    if (customCategoryName) {
        customCategoryName.addEventListener('input', function() {
            updateContinueButton();
        });
    }
    
    // Color option clicks
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active from all
            colorOptions.forEach(opt => opt.classList.remove('active'));
            // Add active to clicked
            this.classList.add('active');
            selectedCustomColor = this.getAttribute('data-color');
            updateContinueButton();
        });
    });
    
    // Confirm custom category button
    if (btnConfirmCustom) {
        btnConfirmCustom.addEventListener('click', function() {
            if (!this.disabled) {
                openGeneralUploader('custom');
            }
        });
    }
    
    // Analysis category option clicks
    const analysisCategoryOptions = document.querySelectorAll('.analysis-category-option[data-category]');
    analysisCategoryOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Don't trigger if it's the custom category button
            if (this.id === 'btn-custom-category') return;
            
            const category = this.getAttribute('data-category');
            openGeneralUploader(category);
        });
    });
    
    // Reset form when modal is hidden
    if (analysisModal) {
        analysisModal.addEventListener('hidden.bs.modal', function() {
            showCategoryOptions();
            
            // Close general uploader if it's open
            if (generalUploaderModalInstance) {
                const generalUploaderInstance = bootstrap.Modal.getInstance(generalUploaderModal);
                if (generalUploaderInstance) {
                    generalUploaderInstance.hide();
                }
            }
        });
    }
    
    // Also handle when general uploader modal is closed - reset analysis modal state
    if (generalUploaderModal) {
        generalUploaderModal.addEventListener('hidden.bs.modal', function() {
            // Reset analysis modal form state when general uploader closes
            showCategoryOptions();
        });
        
        // Handle general uploader modal close/cancel buttons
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
