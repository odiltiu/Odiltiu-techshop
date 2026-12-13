import { useState, useEffect } from 'react';

export function useAsync(asyncFn, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: '' });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    asyncFn()
      .then((data) => {
        if (!ignore) setState({ data, loading: false, error: '' });
      })
      .catch((err) => {
        if (!ignore) setState({ data: null, loading: false, error: err.message });
      });

    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey, ...deps]);

  const reload = () => {
    setState((s) => ({ ...s, loading: true, error: '' }));
    setReloadKey((key) => key + 1);
  };

  return { ...state, reload };
}
