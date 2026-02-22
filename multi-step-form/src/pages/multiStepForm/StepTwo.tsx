import { useContext } from "react";
import { FormContext } from "../../context/FormContext";

const StepTwo = () => {
  const form = useContext(FormContext);
  if (!form) return null;

  const { state, dispatch } = form;

  return (
    <input
      placeholder="Age"
      value={state.age}
      onChange={(e) =>
        dispatch({
          type: "UPDATE_FIELD",
          field: "age",
          value: e.target.value,
        })
      }
    />
  );
};

export default StepTwo;
