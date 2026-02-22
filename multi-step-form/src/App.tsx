import { FormProvider } from "./context/FormContext";
import MultiStepForm from "./pages/multiStepForm/MultiStepForm";
import './App.css';

const App = () => {
  return (
    <FormProvider>
      <MultiStepForm />
    </FormProvider>
  );
};

export default App;
