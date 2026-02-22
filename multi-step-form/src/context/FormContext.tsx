import { createContext, useReducer } from "react";
import type { ReactNode } from "react";

interface FormState {
  name: string;
  email: string;
  age: string;
  address: string;
}

type FormAction =
  | { type: "UPDATE_FIELD"; field: keyof FormState; value: string };

interface FormContextType {
  state: FormState;
  dispatch: React.Dispatch<FormAction>;
}

const initialState: FormState = {
  name: "",
  email: "",
  age: "",
  address: "",
};

const formReducer = (state: FormState, action: FormAction): FormState => {
  switch (action.type) {
    case "UPDATE_FIELD":
      return { ...state, [action.field]: action.value };
    default:
      return state;
  }
};

export const FormContext = createContext<FormContextType | null>(null);

export const FormProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  return (
    <FormContext.Provider value={{ state, dispatch }}>
      {children}
    </FormContext.Provider>
  );
};
