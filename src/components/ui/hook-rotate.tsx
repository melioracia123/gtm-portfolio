import { useEffect, useState } from 'react';
import { TextRotate } from './text-rotate';

// The changing half of the home headline. Starts on the first phrase (that is also what the server renders),
// and stays still for visitors who ask for reduced motion.
export default function HookRotate({ texts, interval = 2700 }: { texts: string[]; interval?: number }) {
  const [still, setStill] = useState(true);
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const set = () => setStill(mq.matches);
    set(); mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);
  return (
    <TextRotate
      texts={texts}
      auto={!still}
      rotationInterval={interval}
      mainClassName="it pk-rot"
      splitLevelClassName="pk-rot-w"
      staggerFrom="last"
      staggerDuration={0.022}
      initial={{ y: '105%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: '-110%', opacity: 0 }}
      transition={{ type: 'spring', damping: 30, stiffness: 380 }}
    />
  );
}
