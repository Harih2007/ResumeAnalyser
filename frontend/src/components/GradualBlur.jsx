// Component added by Ansh - github.com/ansh-dhanani
import { useEffect, useRef } from 'react';

const GradualBlur = ({
  target = 'parent',
  position = 'bottom',
  height = '6rem',
  strength = 2,
  divCount = 5,
  curve = 'bezier',
  exponential = true,
  opacity = 1
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const targetElement = target === 'parent' ? container.parentElement : document.querySelector(target);
    if (!targetElement) return;

    // Clear existing blur divs
    container.innerHTML = '';

    // Create blur layers
    for (let i = 0; i < divCount; i++) {
      const div = document.createElement('div');
      
      // Calculate blur amount
      let blurAmount;
      if (exponential) {
        blurAmount = Math.pow((i + 1) / divCount, 2) * strength;
      } else {
        blurAmount = ((i + 1) / divCount) * strength;
      }

      // Calculate opacity for this layer
      const layerOpacity = curve === 'bezier' 
        ? Math.pow((i + 1) / divCount, 0.5) * opacity
        : ((i + 1) / divCount) * opacity;

      // Position styles
      const positionStyles = {
        top: position === 'top' ? '0' : 'auto',
        bottom: position === 'bottom' ? '0' : 'auto',
        left: position === 'left' ? '0' : 'auto',
        right: position === 'right' ? '0' : 'auto'
      };

      // Size styles
      const sizeStyles = position === 'top' || position === 'bottom'
        ? { width: '100%', height: height }
        : { height: '100%', width: height };

      Object.assign(div.style, {
        position: 'absolute',
        pointerEvents: 'none',
        backdropFilter: `blur(${blurAmount}px)`,
        WebkitBackdropFilter: `blur(${blurAmount}px)`,
        opacity: layerOpacity,
        zIndex: 10 + i,
        ...positionStyles,
        ...sizeStyles
      });

      container.appendChild(div);
    }
  }, [target, position, height, strength, divCount, curve, exponential, opacity]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        ...(position === 'top' && { top: 0, left: 0, right: 0 }),
        ...(position === 'bottom' && { bottom: 0, left: 0, right: 0 }),
        ...(position === 'left' && { left: 0, top: 0, bottom: 0 }),
        ...(position === 'right' && { right: 0, top: 0, bottom: 0 })
      }}
    />
  );
};

export default GradualBlur;
