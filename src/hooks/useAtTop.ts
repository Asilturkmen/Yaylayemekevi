import { useEffect, useState } from 'react';

/** Sayfanin en ustunde miyiz: ust cubuk orada acilis fotografinin parcasi, kaydirinca kendi zeminine gecer. */
export const useAtTop = () => {
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return atTop;
};
