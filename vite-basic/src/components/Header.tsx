import { useState } from 'react';

export default function Header() {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount(count + 1);
  };
  return (
    <div>
      <h1 onClick={increment}>Header {count}</h1>
    </div>
  );
}
