import { useState, useEffect } from "react";
import ProgressIndicator from '../ProgressIndicator'
import { Button } from "@/components/ui/button";

export default function ProgressIndicatorExample() {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && currentStep < 4) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setCurrentStep(current => {
              if (current < 3) {
                setProgress(0);
                return current + 1;
              } else {
                setIsRunning(false);
                return current + 1;
              }
            });
            return 0;
          }
          return prev + 10;
        });
      }, 300);
    }
    return () => clearInterval(interval);
  }, [isRunning, currentStep]);

  const startDemo = () => {
    setCurrentStep(0);
    setProgress(0);
    setIsRunning(true);
    console.log('Progress demo started');
  };

  const reset = () => {
    setCurrentStep(0);
    setProgress(0);
    setIsRunning(false);
    console.log('Progress demo reset');
  };

  return (
    <div className="max-w-2xl mx-auto p-8 space-y-4">
      <div className="flex gap-2 mb-4">
        <Button onClick={startDemo} disabled={isRunning} data-testid="button-start-demo">
          Start Demo
        </Button>
        <Button variant="outline" onClick={reset} data-testid="button-reset-demo">
          Reset
        </Button>
      </div>
      <ProgressIndicator 
        currentStep={currentStep} 
        progress={currentStep < 4 ? progress : 100}
      />
    </div>
  );
}