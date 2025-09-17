import { CheckCircle, Lock, Upload, Hash } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProgressStep {
  id: string;
  title: string;
  description: string;
  status: "pending" | "active" | "completed";
  icon: React.ReactNode;
}

interface ProgressIndicatorProps {
  currentStep: number;
  progress?: number;
}

export default function ProgressIndicator({ currentStep, progress = 0 }: ProgressIndicatorProps) {
  const steps: ProgressStep[] = [
    {
      id: "hash",
      title: "Calculate Hash",
      description: "Computing SHA-256 fingerprint",
      status: currentStep > 0 ? "completed" : currentStep === 0 ? "active" : "pending",
      icon: <Hash className="h-4 w-4" />
    },
    {
      id: "encrypt",
      title: "Encrypt File",
      description: "Client-side AES-256 encryption",
      status: currentStep > 1 ? "completed" : currentStep === 1 ? "active" : "pending",
      icon: <Lock className="h-4 w-4" />
    },
    {
      id: "upload",
      title: "Upload to ExaDrive",
      description: "Secure decentralized storage",
      status: currentStep > 2 ? "completed" : currentStep === 2 ? "active" : "pending",
      icon: <Upload className="h-4 w-4" />
    },
    {
      id: "complete",
      title: "Generate Outputs",
      description: "Creating keys and proof receipt",
      status: currentStep > 3 ? "completed" : currentStep === 3 ? "active" : "pending",
      icon: <CheckCircle className="h-4 w-4" />
    }
  ];

  const getStepColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600 dark:text-green-400";
      case "active":
        return "text-primary";
      case "pending":
      default:
        return "text-muted-foreground";
    }
  };

  const getStepBg = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 dark:bg-green-500/10";
      case "active":
        return "bg-primary/10";
      case "pending":
      default:
        return "bg-muted";
    }
  };

  const getStepBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400">Done</Badge>;
      case "active":
        return <Badge variant="secondary" className="bg-primary/10 text-primary">Processing</Badge>;
      case "pending":
      default:
        return <Badge variant="secondary">Waiting</Badge>;
    }
  };

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">Processing File</h3>
        {currentStep >= 0 && currentStep <= 3 && (
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.max(progress, (currentStep / 3) * 100)}%` }}
              data-testid="progress-bar"
            />
          </div>
        )}
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-start gap-4">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${getStepBg(step.status)}`}>
              <span className={getStepColor(step.status)}>
                {step.icon}
              </span>
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className={`font-medium ${getStepColor(step.status)}`}>
                  {step.title}
                </h4>
                {getStepBadge(step.status)}
              </div>
              <p className="text-sm text-muted-foreground">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {currentStep === 2 && (
        <div className="mt-4 p-3 bg-primary/5 rounded-md">
          <p className="text-sm text-muted-foreground">
            Your encrypted file is being securely uploaded to ExaDrive's decentralized network...
          </p>
        </div>
      )}
    </Card>
  );
}