import { useState } from 'react';

export default function Hero() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="hero">
        <img src="/img/hero.png" className="base" width="170" height="179" alt="" />
        <img src="/img/react.svg" className="framework" alt="React logo" />
        <img src="/img/vite.svg" className="vite" alt="Vite logo" />
      </div>
      <div>
        <h1>Get started</h1>
        <p>
          Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
        </p>
      </div>
      <button
        type="button"
        className="counter"
        onClick={() => setCount((count) => count + 1)}
      >
        Count is {count}
      </button>
    </>
  );
}
