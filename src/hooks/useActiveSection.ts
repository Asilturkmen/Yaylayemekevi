import { useEffect, useState } from 'react';

/**
 * Okunan bolumun kimligi: ekranin yukaridan %40'indaki cizgiden gecen bolum.
 * Kimlik listesi sabit olmali (bilesenin disinda tanimlanir).
 */
export const useActiveSection = (ids: readonly string[]) => {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries)
          setActive((current) => (isIntersecting ? target.id : current === target.id ? undefined : current));
      },
      { rootMargin: '-40% 0px -59.9% 0px' }
    );
    for (const id of ids) observer.observe(document.getElementById(id)!);
    return () => observer.disconnect();
  }, [ids]);

  return active;
};
