// app/hooks/useCounter.ts
import { useState } from "react";

type Mode = "both" | "plusOnly" | "minusOnly";

const useCounter = (initialCount: number = 0) => {
  const [count, setCount] = useState(initialCount);
  const [mode, setMode] = useState<Mode>("both");

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(initialCount);

  return {
    count,
    mode,
    setMode,
    increment,
    decrement,
    reset,
  };
};

export default useCounter;