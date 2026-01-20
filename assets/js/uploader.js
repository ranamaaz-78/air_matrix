// ============================================
// Air Matrix Uploader - Reusable Class Component
// ============================================

class AirMatrixUploader {
    constructor(container, options = {}) {
        this.container = container;
        this.options = {
            accept: options.accept || '*',
            maxSize: options.maxSize || null, // in bytes
            onFileSelect: options.onFileSelect || null,
            onFileRemove: options.onFileRemove || null,
            ...options
        };
        
        this.dropzone = container.querySelector('.upload-dropzone-large');
        this.fileInput = container.querySelector('.file-input');
        this.preview = container.querySelector('.selected-file-preview');
        this.fileName = container.querySelector('.file-name');
        this.fileSize = container.querySelector('.file-size');
        this.clearBtn = container.querySelector('.btn-clear-file');
        
        this.selectedFile = null;
        
        this.init();
    }
    
    init() {
        if (!this.dropzone || !this.fileInput || !this.preview) {
            console.warn('AirMatrixUploader: Required elements not found');
            return;
        }
        
        // Set accept attribute if provided
        if (this.options.accept && this.options.accept !== '*') {
            this.fileInput.setAttribute('accept', this.options.accept);
        }
        
        // Click on dropzone to trigger file input
        this.dropzone.addEventListener('click', (e) => {
            if (e.target !== this.fileInput) {
                this.fileInput.click();
            }
        });
        
        // File input change
        this.fileInput.addEventListener('change', (e) => {
            this.handleFileSelect(e.target.files[0]);
        });
        
        // Drag and drop events
        this.dropzone.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.dropzone.classList.add('drag-over');
        });
        
        this.dropzone.addEventListener('dragleave', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.dropzone.classList.remove('drag-over');
        });
        
        this.dropzone.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.dropzone.classList.remove('drag-over');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleFileSelect(files[0]);
            }
        });
        
        // Clear button
        if (this.clearBtn) {
            this.clearBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.clearFile();
            });
        }
    }
    
    handleFileSelect(file) {
        if (!file) return;
        
        // Validate file type
        if (this.options.accept && this.options.accept !== '*') {
            const acceptedTypes = this.options.accept.split(',').map(t => t.trim());
            const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
            const isValidType = acceptedTypes.some(type => {
                if (type.startsWith('.')) {
                    return type.toLowerCase() === fileExtension;
                }
                return file.type.match(type);
            });
            
            if (!isValidType) {
                alert(`Invalid file type. Accepted types: ${this.options.accept}`);
                return;
            }
        }
        
        // Validate file size
        if (this.options.maxSize && file.size > this.options.maxSize) {
            const maxSizeMB = (this.options.maxSize / (1024 * 1024)).toFixed(2);
            alert(`File size exceeds maximum allowed size of ${maxSizeMB} MB`);
            return;
        }
        
        this.selectedFile = file;
        this.showPreview(file);
        
        // Callback
        if (this.options.onFileSelect) {
            this.options.onFileSelect(file, this);
        }
    }
    
    showPreview(file) {
        if (!this.preview || !this.fileName || !this.fileSize) return;
        
        // Update file name
        this.fileName.textContent = file.name;
        
        // Update file size
        const size = this.formatFileSize(file.size);
        this.fileSize.textContent = size;
        
        // Show preview
        this.preview.classList.remove('hidden');
    }
    
    clearFile() {
        this.selectedFile = null;
        this.fileInput.value = '';
        
        if (this.preview) {
            this.preview.classList.add('hidden');
        }
        
        // Callback
        if (this.options.onFileRemove) {
            this.options.onFileRemove(this);
        }
    }
    
    getFile() {
        return this.selectedFile;
    }
    
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    }
    
    reset() {
        this.clearFile();
    }
}

// ============================================
// Auto-initialize all uploaders on page load
// ============================================

(function() {
    function initUploaders() {
        const uploaders = document.querySelectorAll('.air-matrix-uploader');
        
        uploaders.forEach((container, index) => {
            // Get accept attribute from file input if present
            const fileInput = container.querySelector('.file-input');
            const accept = fileInput ? fileInput.getAttribute('accept') : '*';
            
            // Initialize uploader
            new AirMatrixUploader(container, {
                accept: accept
            });
        });
    }
    
    // Initialize on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initUploaders);
    } else {
        initUploaders();
    }
})();
