import { useEffect } from 'react';

const useAutoScroll = (speed = 0.5) => {
  useEffect(() => {
    let animationFrameId;
    let isAutoScrolling = true;

    // Wait 2 seconds before starting so the user can orient themselves
    const startTimeout = setTimeout(() => {
      const scroll = () => {
        if (!isAutoScrolling) return;

        // Don't scroll past the bottom
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
          isAutoScrolling = false;
          return;
        }

        window.scrollBy(0, speed);
        animationFrameId = requestAnimationFrame(scroll);
      };
      scroll();
    }, 2000);

    const stopScroll = () => {
      isAutoScrolling = false;
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };

    // Stop auto-scrolling if the user interacts with the page
    window.addEventListener('wheel', stopScroll, { passive: true });
    window.addEventListener('touchstart', stopScroll, { passive: true });
    window.addEventListener('mousedown', stopScroll, { passive: true });
    window.addEventListener('keydown', stopScroll, { passive: true });

    return () => {
      clearTimeout(startTimeout);
      stopScroll();
      window.removeEventListener('wheel', stopScroll);
      window.removeEventListener('touchstart', stopScroll);
      window.removeEventListener('mousedown', stopScroll);
      window.removeEventListener('keydown', stopScroll);
    };
  }, [speed]);
};

export default useAutoScroll;
