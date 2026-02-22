import { useState, useCallback } from "react";

export const useStepNavigation = (totalSteps: number) => {
  const [step, setStep] = useState(0);

  const next = useCallback(() => {
    setStep((prev) => Math.min(prev + 1, totalSteps - 1));
  }, [totalSteps]);

  const back = useCallback(() => {
    setStep((prev) => Math.max(prev - 1, 0));
  }, []);

  return { step, next, back };
};
