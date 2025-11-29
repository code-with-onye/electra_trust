import React, { useEffect, useState } from 'react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('[data-hoverable="true"]')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-50 mix-blend-difference flex items-center justify-center transition-transform duration-100 ease-out"
      style={{
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${isHovering ? 2 : 1})`,
      }}
    >
      <div className={`
        ${isHovering ? 'w-8 h-8 bg-neon opacity-50' : 'w-4 h-4 border border-neon'} 
        transition-all duration-200
      `} />
      {!isHovering && (
        <span className="absolute -right-4 -bottom-4 text-[10px] text-neon font-mono opacity-60">
          {`{${Math.round(position.x)},${Math.round(position.y)}}`}
        </span>
      )}
    </div>
  );
};

export default CustomCursor;