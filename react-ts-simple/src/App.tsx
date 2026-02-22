import "./App.css";
import Header from "./components/Header";
import Counter from "./components/Counter";
// import Calculator from "./components/Calculator";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <Header title="My First React + TypeScript App" />
      <Counter />
      {/* <h2>Simple Calculator</h2>
      <Calculator /> */}
    </div>
  );
}

export default App;
