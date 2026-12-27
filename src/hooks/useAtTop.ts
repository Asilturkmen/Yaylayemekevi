import { useEffect, useState } from 'react';

/**
 * Sayfanin en ustunde miyiz: ust cubuk orada acilis fotografinin parcasi, kaydirinca kendi zeminine gecer.
 * undefined: kod henuz calismadi (onceden yazilan HTML), cubuk sayfayla birlikte kayar.
 */
export const useAtTop = () => {
  const [atTop, setAtTop] = useState<boolean>();

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return atTop;
};
