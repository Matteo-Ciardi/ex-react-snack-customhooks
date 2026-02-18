import { useState, useEffect } from 'react';

function useCustomPointer(customPointer) {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        document.addEventListener('mousemove', handleMouseMove);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
        };
    }, [])

    return (
        <div
            style={{
                position: 'fixed',
                left: `${position.x - 12}px`,
                top: `${position.y - 12}px`,
                pointerEvents: 'none',
                zIndex: 9999,
                fontSize: '24px',
                transition: 'all 0.08s ease-out'
            }}
        >
            {customPointer}
        </div>
      );
}

export default useCustomPointer