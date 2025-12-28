import { useState, useCallback } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  const increase = useCallback(() => {
    setCount(count + 1);
  }, [count]);

  return (
    <>
      <h1>{count}</h1>
      <button onClick={increase}>+</button>
    </>
  );
}
