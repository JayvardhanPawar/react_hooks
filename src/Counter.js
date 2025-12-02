import { useReducer } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "INC": return { count: state.count + 1 };
    case "DEC": return { count: state.count - 1 };
    default: return state;
  }
};

export default function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div style={{ marginBottom: 20 }}>
      <h2>Counter: {state.count}</h2>
      <button onClick={() => dispatch({ type:"INC" })}>+</button>
      <button onClick={() => dispatch({ type:"DEC" })}>-</button>
    </div>
  );
}