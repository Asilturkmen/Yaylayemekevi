import { useRef, useState, type Touch, type TouchEvent } from 'react';

export function useSlider(length: number, initialIndex = 0) {
  const [index, setIndex] = useState(initialIndex);
  const origin = useRef<Touch>();
  const step = (by: number) => setIndex(prev => (prev + by + length) % length);
  const touchHandlers = {
    onTouchStart(event: TouchEvent) {
      origin.current = event.touches.length === 1 ? event.touches[0] : undefined;
    },
    onTouchCancel() {
      origin.current = undefined;
    },
    onTouchEnd(event: TouchEvent) {
      if (!origin.current) return;
      const dx = event.changedTouches[0].clientX - origin.current.clientX;
      const dy = event.changedTouches[0].clientY - origin.current.clientY;
      if (Math.abs(dx) > Math.max(40, 1.4 * Math.abs(dy))) step(dx < 0 ? 1 : -1);
      origin.current = undefined;
    },
  };
  return { index, setIndex, step, touchHandlers };
}
