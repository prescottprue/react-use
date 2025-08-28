import { useEffect, useState } from 'react';
import useMount from './useMount';

const useKeystrokes = (combination: string | string[]) => {
  const [state, set] = useState<[boolean, null | KeyboardEvent]>([false, null]);
  const [keystrokes, setkeystrokes] = useState<any>(null);

  useMount(() => {
    import('keystrokes').then((k) => setkeystrokes(k.default || k));
  });

  useEffect(() => {
    if (!keystrokes) {
      return;
    }

    const down = (event) => set([true, event]);
    const up = (event) => set([false, event]);
    keystrokes.bind(combination, down, up, true);

    return () => {
      keystrokes.unbind(combination, down, up);
    };
  }, [combination, keystrokes]);

  return state;
};

export default useKeystrokes;
