import { useState } from 'react';
function Count() 
{
  const [count, setCount] = useState(0);
  const increment = () => 
  {
    setCount(prev => prev + 1);
  };
  const decrement = () => 
  {
    setCount(prev => prev - 1);
  };
  return (
    <>
      <h2>Hello World!</h2>
      <h3>Count: {count}</h3>
      <button type="button" onClick={increment}>Increment</button>
      <button type="button" onClick={decrement}>Decrement</button>
    </>
  );
}
export default Count;
