// import { useState } from "react";
// import Display from "./Display";
// import CalcButton from "./CalcButton";

// function Calculator() {
//   const [current, setCurrent] = useState<string>("0");
//   const [previous, setPrevious] = useState<string | null>(null);
//   const [operator, setOperator] = useState<string | null>(null);

//   // When number button is clicked
//   const handleNumber = (num: string) => {
//     if (current === "0") {
//       setCurrent(num);
//     } else {
//       setCurrent(current + num);
//     }
//   };

//   // When operator button is clicked
//   const handleOperator = (op: string) => {
//     setPrevious(current);
//     setCurrent("0");
//     setOperator(op);
//   };

//   // Calculate result
//   const handleEqual = () => {
//     if (!previous || !operator) return;

//     const a = parseFloat(previous);
//     const b = parseFloat(current);
//     let result = 0;

//     switch (operator) {
//       case "+":
//         result = a + b;
//         break;
//       case "-":
//         result = a - b;
//         break;
//       case "*":
//         result = a * b;
//         break;
//       case "/":
//         result = b !== 0 ? a / b : 0;
//         break;
//     }

//     setCurrent(result.toString());
//     setPrevious(null);
//     setOperator(null);
//   };

//   // Clear all
//   const handleClear = () => {
//     setCurrent("0");
//     setPrevious(null);
//     setOperator(null);
//   };

//     return (
//     <div className="calculator">
//       <Display value={current} />

//       <div className="row">
//         <CalcButton label="7" onClick={() => handleNumber("7")} />
//         <CalcButton label="8" onClick={() => handleNumber("8")} />
//         <CalcButton label="9" onClick={() => handleNumber("9")} />
//         <CalcButton label="+" onClick={() => handleOperator("+")} className="operator" />
//       </div>

//       <div className="row">
//         <CalcButton label="4" onClick={() => handleNumber("4")} />
//         <CalcButton label="5" onClick={() => handleNumber("5")} />
//         <CalcButton label="6" onClick={() => handleNumber("6")} />
//         <CalcButton label="-" onClick={() => handleOperator("-")} className="operator" />
//       </div>

//       <div className="row">
//         <CalcButton label="1" onClick={() => handleNumber("1")} />
//         <CalcButton label="2" onClick={() => handleNumber("2")} />
//         <CalcButton label="3" onClick={() => handleNumber("3")} />
//         <CalcButton label="*" onClick={() => handleOperator("*")} className="operator" />
//       </div>

//       <div className="row">
//         <CalcButton label="0" onClick={() => handleNumber("0")} />
//         <CalcButton label="C" onClick={handleClear} className="clear" />
//         <CalcButton label="=" onClick={handleEqual} className="equal" />
//         <CalcButton label="/" onClick={() => handleOperator("/")} className="operator" />
//       </div>
//     </div>
//   );
// }

// export default Calculator;
