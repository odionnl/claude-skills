import React from 'react';

// Odion Brand Colors
const colors = {
  purple: '#6a167a',
  red: '#ea5045',
  yellow: '#ffff64',
  darkRed: '#b33556',
  white: '#ffffff',
};

// Base styles to include in your Tailwind or CSS
const baseStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap');
  
  * {
    font-family: 'Montserrat', sans-serif;
  }
`;

// Reusable Odion Button Component
export const OdionButton = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '' 
}) => {
  const baseClasses = "px-6 py-3 font-semibold rounded-lg transition-all duration-300 hover:-translate-y-0.5";
  
  const variantClasses = {
    primary: `bg-[${colors.purple}] text-white hover:opacity-90`,
    secondary: `bg-[${colors.red}] text-white hover:opacity-90`,
    outline: `border-2 border-[${colors.purple}] text-[${colors.purple}] hover:bg-[${colors.purple}] hover:text-white`,
  };
  
  return (
    <button 
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

// Reusable Odion Card Component
export const OdionCard = ({ children, className = '' }) => {
  return (
    <div className={`bg-white rounded-xl border-2 border-[${colors.purple}] p-6 hover:shadow-lg transition-shadow ${className}`}>
      {children}
    </div>
  );
};

// Reusable Odion Header Component
export const OdionHeader = ({ title, subtitle }) => {
  return (
    <header style={{ backgroundColor: colors.purple }} className="text-white py-8">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-2">{title}</h1>
        {subtitle && <p className="text-xl opacity-90">{subtitle}</p>}
      </div>
    </header>
  );
};

// Example Component Template
export default function OdionTemplate() {
  return (
    <div className="min-h-screen bg-gray-50">
      <OdionHeader 
        title="{{TITLE}}"
        subtitle="{{SUBTITLE}}"
      />
      
      <main className="max-w-6xl mx-auto px-6 py-12">
        {{CONTENT}}
      </main>
    </div>
  );
}
