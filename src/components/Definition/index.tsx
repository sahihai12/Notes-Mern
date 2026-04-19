import React, { useState, useRef, useEffect } from 'react';

interface DefinitionProps {
  term: string;
  definition: string;
  title?: string;
}

const Definition: React.FC<DefinitionProps> = ({ term, definition, title }) => {
  const [isActive, setIsActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsActive(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div 
      className="def-container" 
      ref={containerRef}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onClick={() => setIsActive(!isActive)}
    >
      {term}
      <span className="def-icon">ℹ️</span>
      <div className={`def-popover ${isActive ? 'def-popover-active' : ''}`}>
        <span className="def-title">{title || term}</span>
        <div className="def-content">{definition}</div>
      </div>
    </div>
  );
};

export default Definition;
