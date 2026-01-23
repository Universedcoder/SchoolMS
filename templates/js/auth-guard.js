/**
 * Authentication Guard
 * Protects pages that require authentication
 */

(function() {
    'use strict';

        // Check authentication on page load
        document.addEventListener('DOMContentLoaded', function() {
            // Check if SessionManager is available
            if (typeof SessionManager === 'undefined') {
                console.warn('SessionManager not loaded. Authentication check skipped.');
                return;
            }
            
            // Get current page path
            const currentPath = window.location.pathname;
            const currentHref = window.location.href;
            const isLoginPage = currentPath.includes('login.html') || currentHref.includes('login.html');
            
            // If not login page, check authentication
            if (!isLoginPage) {
                try {
                    const session = SessionManager.getSession();
                    
                    if (!session) {
                        // Calculate correct login path based on current location
                        const pathParts = currentPath.split('/').filter(p => p);
                        const htmlFileIndex = pathParts.findIndex(p => p.includes('.html'));
                        const depth = htmlFileIndex > 0 ? htmlFileIndex - 1 : 0;
                        
                        let loginPath = '../login.html';
                        if (depth > 1) {
                            loginPath = '../'.repeat(depth) + 'login.html';
                        } else if (depth === 1) {
                            loginPath = '../login.html';
                        } else {
                            loginPath = 'login.html';
                        }
                        
                        window.location.href = loginPath;
                        return;
                    }

                    // Set user info in page if elements exist
                    const userInfoElements = document.querySelectorAll('[data-user-info]');
                    userInfoElements.forEach(element => {
                        try {
                            const infoType = element.getAttribute('data-user-info');
                            if (session.userData && session.userData[infoType]) {
                                // Use textContent to prevent XSS
                                element.textContent = session.userData[infoType];
                            }
                        } catch (e) {
                            console.error('Error setting user info:', e);
                        }
                    });

                    // Update role-specific elements
                    const roleElements = document.querySelectorAll('[data-role]');
                    roleElements.forEach(element => {
                        try {
                            const requiredRole = element.getAttribute('data-role');
                            if (session.role !== requiredRole) {
                                element.style.display = 'none';
                            }
                        } catch (e) {
                            console.error('Error updating role elements:', e);
                        }
                    });
                } catch (error) {
                    console.error('Authentication check error:', error);
                    // On error, redirect to login for safety
                    window.location.href = '../login.html';
                }
            } else {
                // If on login page, don't auto-redirect even if authenticated
                // This allows users to log in as different roles or test credentials
                // The login form will always be shown
            }
    });
})();

