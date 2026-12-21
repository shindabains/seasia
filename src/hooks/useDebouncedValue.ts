import { useEffect, useRef, useState } from 'react';

export type UseDebouncedValueOptions<T> = {
  onDebouncedCommit?: (value: T) => void;
};

/** Debounces a value for use in API queries while keeping an immediate value for controlled inputs. */
export function useDebouncedValue<T>(
  value: T,
  delayMs: number,
  options?: UseDebouncedValueOptions<T>
): T {
  const [debounced, setDebounced] = useState(value);
  const isFirst = useRef(true);
  const onCommitRef = useRef(options?.onDebouncedCommit);
  onCommitRef.current = options?.onDebouncedCommit;

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      setDebounced(value);
      return;
    }

    const id = window.setTimeout(() => {
      setDebounced(value);
      onCommitRef.current?.(value);
    }, delayMs);
    return () => window.clearTimeout(id);
  }, [value, delayMs]);

  return debounced;
}
