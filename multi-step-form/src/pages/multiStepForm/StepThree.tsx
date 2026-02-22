import { useContext } from "react";
import { FormContext } from "../../context/FormContext";

const StepThree = () => {
  const form = useContext(FormContext);
  if (!form) return null;

  const { state, dispatch } = form;

  return (
    <input
      placeholder="Address"
      value={state.address}
      onChange={(e) =>
        dispatch({
          type: "UPDATE_FIELD",
          field: "address",
          value: e.target.value,
        })
      }
    />
  );
};

export default StepThree;
