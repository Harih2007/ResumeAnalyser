import { useEffect, useRef } from 'react';
import './StarBorder.css';

const StarBorder = ({ 
  as: Component = 'div',
  className = '',
  color = 'cyan',
  speed = '5s',
  children 
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Set CSS variables
    container.style.setProperty('--star-color', color);
    container.style.setProperty('--animation-speed', speed);
  }, [color, speed]);

  return (
    <Component 
      ref={containerRef}
      className={`star-border-container ${className}`}
    >
      <div className="star-border-content">
        {children}
      </div>
      <div className="star-border-overlay"></div>
    </Component>
  );
};

export default StarBorder;
