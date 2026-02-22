import { useMemo } from "react";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";
import { useStepNavigation } from "../../hooks/useStepNavigation";

const steps = [<StepOne />, <StepTwo />, <StepThree />];

const MultiStepForm = () => {
    const { step, next, back } = useStepNavigation(steps.length);

    const CurrentStep = useMemo(() => steps[step], [step]);

    return (
        <div className="page-center">
            <div className="form-container">
                <h2 className="form-title">Multi Step Form</h2>

                <div className="step-indicator">
                    {[0, 1, 2].map((s) => (
                        <span key={s} className={`step ${step === s ? "active" : ""}`} />
                    ))}
                </div>

                {CurrentStep}

                <div className="button-group">
                    {step > 0 && (
                        <button className="btn-secondary" onClick={back}>
                            Back
                        </button>
                    )}

                    {step < 2 && (
                        <button className="btn-primary" onClick={next}>
                            Next
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MultiStepForm;
