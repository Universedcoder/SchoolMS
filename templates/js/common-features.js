/**
 * Common Features Module
 * Provides reusable functionality for all pages
 */

(function() {
    'use strict';

    /**
     * Modal Management
     */
    const ModalManager = {
        /**
         * Open a modal
         * @param {string} modalId - ID of the modal element
         * @param {object} options - Options for modal (title, content, etc.)
         */
        open: function(modalId, options = {}) {
            const modal = document.getElementById(modalId);
            if (!modal) {
                console.warn('Modal not found:', modalId);
                return;
            }

            // Set title if provided
            if (options.title) {
                const titleElement = modal.querySelector('[data-modal-title]') || modal.querySelector('.modal-title') || modal.querySelector('h2, h3');
                if (titleElement) {
                    titleElement.textContent = options.title;
                }
            }

            // Set content if provided
            if (options.content) {
                const contentElement = modal.querySelector('[data-modal-content]') || modal.querySelector('.modal-content') || modal.querySelector('.modal-body');
                if (contentElement) {
                    if (typeof options.content === 'string') {
                        contentElement.innerHTML = options.content;
                    } else {
                        contentElement.appendChild(options.content);
                    }
                }
            }

            // Show modal
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            
            // Animate in
            requestAnimationFrame(() => {
                modal.classList.remove('opacity-0');
                modal.classList.add('opacity-100');
                
                const modalContent = modal.querySelector('.modal-content, [data-modal-content]') || modal.querySelector('div > div');
                if (modalContent) {
                    modalContent.classList.remove('scale-95');
                    modalContent.classList.add('scale-100');
                }
            });

            // Prevent body scroll
            document.body.style.overflow = 'hidden';

            // Focus first input if exists
            const firstInput = modal.querySelector('input, textarea, select, button');
            if (firstInput && firstInput.type !== 'hidden') {
                setTimeout(() => firstInput.focus(), 100);
            }
        },

        /**
         * Close a modal
         * @param {string} modalId - ID of the modal element
         */
        close: function(modalId) {
            const modal = document.getElementById(modalId);
            if (!modal) return;

            // Animate out
            modal.classList.remove('opacity-100');
            modal.classList.add('opacity-0');
            
            const modalContent = modal.querySelector('.modal-content, [data-modal-content]') || modal.querySelector('div > div');
            if (modalContent) {
                modalContent.classList.remove('scale-100');
                modalContent.classList.add('scale-95');
            }

            // Hide after animation
            setTimeout(() => {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
                document.body.style.overflow = '';
            }, 300);
        },

        /**
         * Initialize modals with close buttons
         */
        init: function() {
            // Close on backdrop click
            document.querySelectorAll('[id$="Modal"], .modal').forEach(modal => {
                modal.addEventListener('click', function(e) {
                    if (e.target === this) {
                        ModalManager.close(this.id);
                    }
                });
            });

            // Close on escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    const openModal = document.querySelector('.modal:not(.hidden), [id$="Modal"]:not(.hidden)');
                    if (openModal && openModal.id) {
                        ModalManager.close(openModal.id);
                    }
                }
            });
        }
    };

    /**
     * Search Functionality
     */
    const SearchManager = {
        /**
         * Perform search on a list
         * @param {string} searchTerm - Search query
         * @param {NodeList|Array} items - Items to search
         * @param {Function} searchFunction - Function to extract searchable text from item
         * @returns {Array} Filtered items
         */
        search: function(searchTerm, items, searchFunction) {
            if (!searchTerm || !items) return Array.from(items);

            const term = searchTerm.toLowerCase().trim();
            if (!term) return Array.from(items);

            return Array.from(items).filter(item => {
                const searchableText = searchFunction ? searchFunction(item) : item.textContent || '';
                return searchableText.toLowerCase().includes(term);
            });
        },

        /**
         * Initialize search input
         * @param {string} inputId - ID of search input
         * @param {Function} onSearch - Callback function when search changes
         */
        init: function(inputId, onSearch) {
            const input = document.getElementById(inputId);
            if (!input) return;

            let timeout;
            input.addEventListener('input', function(e) {
                clearTimeout(timeout);
                timeout = setTimeout(() => {
                    if (onSearch) {
                        onSearch(e.target.value);
                    }
                }, 300); // Debounce
            });
        }
    };

    /**
     * Filter Functionality
     */
    const FilterManager = {
        /**
         * Apply filters to items
         * @param {Array} items - Items to filter
         * @param {object} filters - Filter criteria
         * @param {Function} filterFunction - Function to check if item matches filters
         * @returns {Array} Filtered items
         */
        apply: function(items, filters, filterFunction) {
            if (!filters || Object.keys(filters).length === 0) return items;

            return items.filter(item => {
                if (filterFunction) {
                    return filterFunction(item, filters);
                }
                return true;
            });
        }
    };

    /**
     * Tab Management
     */
    const TabManager = {
        /**
         * Switch to a tab
         * @param {string} tabId - ID of tab to show
         * @param {string} containerId - ID of tab container (optional)
         */
        switch: function(tabId, containerId) {
            const container = containerId ? document.getElementById(containerId) : document;
            
            // Hide all tab contents
            container.querySelectorAll('[data-tab-content]').forEach(content => {
                content.classList.add('hidden');
            });

            // Remove active state from all tabs
            container.querySelectorAll('[data-tab]').forEach(tab => {
                tab.classList.remove('active', 'bg-primary-600', 'text-white');
                tab.classList.add('text-gray-600', 'hover:bg-gray-100');
            });

            // Show selected tab content
            const tabContent = container.querySelector(`[data-tab-content="${tabId}"]`);
            if (tabContent) {
                tabContent.classList.remove('hidden');
            }

            // Activate selected tab
            const tab = container.querySelector(`[data-tab="${tabId}"]`);
            if (tab) {
                tab.classList.add('active', 'bg-primary-600', 'text-white');
                tab.classList.remove('text-gray-600', 'hover:bg-gray-100');
            }
        },

        /**
         * Initialize tabs
         * @param {string} containerId - ID of tab container
         */
        init: function(containerId) {
            const container = containerId ? document.getElementById(containerId) : document;
            const tabs = container.querySelectorAll('[data-tab]');
            
            tabs.forEach(tab => {
                tab.addEventListener('click', function(e) {
                    e.preventDefault();
                    const tabId = this.getAttribute('data-tab');
                    TabManager.switch(tabId, containerId);
                });
            });
        }
    };

    /**
     * Dark Mode Management
     */
    const DarkModeManager = {
        /**
         * Toggle dark mode
         */
        toggle: function() {
            const isDark = document.documentElement.classList.toggle('dark');
            localStorage.setItem('darkMode', isDark);
            
            if (typeof NotificationManager !== 'undefined') {
                NotificationManager.info(isDark ? 'Dark mode enabled' : 'Light mode enabled');
            }
        },

        /**
         * Initialize dark mode from localStorage
         */
        init: function() {
            const darkMode = localStorage.getItem('darkMode');
            if (darkMode === 'true') {
                document.documentElement.classList.add('dark');
            }
        }
    };

    /**
     * Mobile Menu Management
     */
    const MobileMenuManager = {
        /**
         * Toggle mobile menu
         * @param {string} menuId - ID of mobile menu
         */
        toggle: function(menuId = 'mobileMenu') {
            const menu = document.getElementById(menuId);
            if (!menu) return;
            menu.classList.toggle('hidden');
        }
    };

    /**
     * Form Validation Helper
     */
    const FormHelper = {
        /**
         * Validate form before submission
         * @param {HTMLFormElement} form - Form element
         * @returns {boolean} True if valid
         */
        validate: function(form) {
            if (!form) return false;

            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('border-red-500');
                    
                    // Show error message
                    let errorMsg = field.parentElement.querySelector('.error-message');
                    if (!errorMsg) {
                        errorMsg = document.createElement('p');
                        errorMsg.className = 'error-message text-red-500 text-sm mt-1';
                        field.parentElement.appendChild(errorMsg);
                    }
                    errorMsg.textContent = 'This field is required';
                } else {
                    field.classList.remove('border-red-500');
                    const errorMsg = field.parentElement.querySelector('.error-message');
                    if (errorMsg) {
                        errorMsg.remove();
                    }
                }
            });

            return isValid;
        },

        /**
         * Reset form
         * @param {HTMLFormElement} form - Form element
         */
        reset: function(form) {
            if (!form) return;
            form.reset();
            
            // Clear error messages
            form.querySelectorAll('.error-message').forEach(msg => msg.remove());
            form.querySelectorAll('.border-red-500').forEach(field => {
                field.classList.remove('border-red-500');
            });
        }
    };

    /**
     * Export to global scope
     */
    window.ModalManager = ModalManager;
    window.SearchManager = SearchManager;
    window.FilterManager = FilterManager;
    window.TabManager = TabManager;
    window.DarkModeManager = DarkModeManager;
    window.MobileMenuManager = MobileMenuManager;
    window.FormHelper = FormHelper;

    /**
     * Initialize on DOM ready
     */
    document.addEventListener('DOMContentLoaded', function() {
        ModalManager.init();
        DarkModeManager.init();
    });

})();

