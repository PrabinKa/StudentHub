import { useEffect, useRef, useState } from 'react';
import { Keyboard, KeyboardEvent, ScrollView } from 'react-native';

export const useKeyboardScroll = () => {
  const scrollRef = useRef<ScrollView>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', (e: KeyboardEvent) => {
      setKeyboardHeight(e.endCoordinates.height);
      requestAnimationFrame(() => {
        scrollRef.current?.scrollTo({ y: 9999, animated: true });
      });
    });
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboardHeight(0));

    return () => { show.remove(); hide.remove(); };
  }, []);

  return { scrollRef, keyboardHeight };
};