import { useReducer } from "react";

// Step 1: Define state type
type State = {
  count: number;
};

// Step 2: Define action type (union type)
type Action =
  | { type: "INCREMENT" }
  | { type: "DECREMENT" }
  | { type: "RESET" };

// Step 3: Initial state
const initialState: State = {
  count: 0,
};

// Step 4: Reducer function
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };

    case "DECREMENT":
      return { count: state.count - 1 };

    case "RESET":
      return { count: 0 };

    default:
      return state;
  }
}

// Step 5: Component
function ReducerCounter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ padding: "30px" }}>
      <h2>useReducer Counter</h2>
      <p>Count: {state.count}</p>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        Increase
      </button>

      <button onClick={() => dispatch({ type: "DECREMENT" })} style={{ marginLeft: "10px" }}>
        Decrease
      </button>

      <button onClick={() => dispatch({ type: "RESET" })} style={{ marginLeft: "10px" }}>
        Reset
      </button>
    </div>
  );
}

export default ReducerCounter;
