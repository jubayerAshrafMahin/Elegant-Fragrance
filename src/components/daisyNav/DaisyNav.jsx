import React, { useEffect, useState } from 'react';

const DaisyNav = () => {
    // 1. Initialize state with the value from localStorage or a default (e.g., 'light')
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    // Default to 'light' if no theme is saved
    return savedTheme || 'light'; 
  });

  // 2. Use useEffect to apply the theme to the HTML element and save it to localStorage
  useEffect(() => {
    // Apply the theme to the 'data-theme' attribute on the root HTML element
    document.documentElement.setAttribute('data-theme', theme);
    // Persist the theme choice
    localStorage.setItem('theme', theme);
  }, [theme]); // Re-run effect whenever 'theme' changes

  // 3. Toggle function
  const toggleTheme = () => {
    setTheme(currentTheme => (currentTheme === 'light' ? 'synthwave' : 'light'));
  };
  
  // 4. Determine if the checkbox should be checked (useful for persistence)
  const isChecked = theme === 'synthwave';
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm hidden">
        <div className='w-7xl mx-auto flex items-center justify-between'>
          {/* ... (Your existing navbar-start and navbar-center content) ... */}
        <div>
          <h3 className='text-xl font-semibold text-amber-300'>ArabianAroma</h3>
        </div>
        <ul className='flex justify-center items-center gap-4'>
          <li><a href="">Home</a></li>
          <li><a href="">Gallery</a></li>
          <li><a href="">About us</a></li>
          <li><a href="">Contact</a></li>
        </ul>
        <div className="navbar-end w-fit">
          {/* ... (Your existing search and notification buttons) ... */}
          
          {/* 5. Theme toggle button (Apply logic here) */}
          <label className="toggle text-base-content">
            <input 
              type="checkbox" 
              value="synthwave" 
              className="theme-controller" 
              onChange={toggleTheme} // 👈 Call toggleTheme on change
              checked={isChecked}    // 👈 Set the checked state
            />

            {/* Sun icon for light theme */}
            <svg aria-label="sun" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></g></svg>

            {/* Moon icon for dark theme */}
            <svg aria-label="moon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></g></svg>
          </label>
        </div>
        </div>
      </div>
        </div>
    );
};

export default DaisyNav;