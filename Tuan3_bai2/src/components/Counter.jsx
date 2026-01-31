import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  return (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      flexDirection: "column",
    }}
  >
    <h2>Counter App</h2>

    {/* Hiển thị màu đỏ khi > 10 */}
    <h1 style={{ color: count > 10 ? "red" : "black" }}>
      {count}
    </h1>

    <button onClick={increase}>+</button>
    <button
      onClick={decrease}
      disabled={count === 0}
      style={{ margin: "0 10px" }}
    >
      -
    </button>
    <button onClick={reset}>Reset</button>
  </div>
);

}

export default Counter;
