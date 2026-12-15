
'use client';
import { useEffect, useRef, useState } from 'react';

export function useFocusVisible<T extends HTMLElement>(): [React.RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [isFocusVisible, setIsFocusVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') setIsFocusVisible(true);
    };
    const handleMouseDown = () => setIsFocusVisible(false);
    const handleFocus = (e: FocusEvent) => {
      if (e.relatedTarget === null) setIsFocusVisible(true);
    };
    const handleBlur = () => setIsFocusVisible(false);

    element.addEventListener('keydown', handleKeyDown);
    element.addEventListener('mousedown', handleMouseDown);
    element.addEventListener('focus', handleFocus);
    element.addEventListener('blur', handleBlur);

    return () => {
      element.removeEventListener('keydown', handleKeyDown);
      element.removeEventListener('mousedown', handleMouseDown);
      element.removeEventListener('focus', handleFocus);
      element.removeEventListener('blur', handleBlur);
    };
  }, []);

  return [ref, isFocusVisible];
}
