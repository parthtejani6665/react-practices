import { useContext, useEffect, useRef } from "react";
import { FormContext } from "../../context/FormContext";

const StepOne = () => {
  const form = useContext(FormContext);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  if (!form) return null;

  const { state, dispatch } = form;

  return (
    <>
      <input
        ref={nameRef}
        placeholder="Name"
        value={state.name}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "name",
            value: e.target.value,
          })
        }
      />

      <input
        placeholder="Email"
        value={state.email}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "email",
            value: e.target.value,
          })
        }
      />
    </>
  );
};

export default StepOne;
