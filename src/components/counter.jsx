import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("anonymous");

  function handleShowName() {
    const newName = "Bambangx";
    alert(`hello, my name is ${newName}`);
    setName(newName);
  }

  return (
    <section className="counter-panel" aria-label="Counter demo">
      <h2>Counter Demo</h2>
      <p>Count: <span className="counter-value">{count}</span></p>
      <p>Name: <span className="counter-value">{name}</span></p>
      <div>
        <button type="button" onClick={handleShowName}>Show Name</button>
        <button type="button" onClick={() => setCount((current) => current + 1)}>Increase</button>
        <button type="button" onClick={() => setName("anonymous")}>Reset</button>
      </div>
    </section>
  );
}

export default Counter;
