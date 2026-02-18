import { useEffect } from 'react';

export const useScrollLock = (isOpen) => {
    useEffect(() => {
        if (!isOpen) return;

        // Save initial state
        const originalStyle = window.getComputedStyle(document.body).overflow;
        const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;

        // Lock scroll
        document.body.style.overflow = 'hidden';

        // Prevent layout shift if scrollbar disappears
        if (scrollBarWidth > 0) {
            document.body.style.paddingRight = `${scrollBarWidth}px`;
        }

        return () => {
            // Restore state
            document.body.style.overflow = originalStyle;
            document.body.style.paddingRight = '0px';
        };
    }, [isOpen]);
};

export default useScrollLock;
