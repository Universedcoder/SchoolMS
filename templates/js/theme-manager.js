// -------------------------
    // 1. Theme Management
    // -------------------------
    function toggleDarkMode() {
      const html = document.documentElement;
      const isDark = html.classList.toggle('dark');
      
      // Update the icon immediately
      updateThemeIcon(isDark);
      
      // Save the user's preference
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    }
    
    function updateThemeIcon(isDark) {
        const btn = document.querySelector('button[onclick="toggleDarkMode()"]');
        if(btn) {
            // Simple logic: If dark, show Sun. If light, show Moon.
            // Note: In the HTML, we have two <i> tags with 'hidden' classes 
            // relying on the parent 'dark' class, so CSS handles the icon switch automatically.
            // But if you want to force specific logic:
            // btn.innerHTML = isDark ? '<i class="fas fa-sun text-amber-400"></i>' : '<i class="fas fa-moon"></i>';
        }
    }

    // ✅ INIT THEME: FORCE LIGHT DEFAULT
    // Logic: Only enable dark mode if the user explicitly saved 'dark' in localStorage.
    // We removed the system preference check (window.matchMedia).
    if (localStorage.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      // Optional: Explicitly save 'light' on first visit if you want
      // localStorage.setItem('theme', 'light'); 
    }