import { useState } from "react";
import Header from "@/components/Header";
import FileUpload from "@/components/FileUpload";
import ProgressIndicator from "@/components/ProgressIndicator";
import DualOutput from "@/components/DualOutput";
import StatusBadge from "@/components/StatusBadge";
import HashDisplay from "@/components/HashDisplay";
import { Card } from "@/components/ui/card";

type AppState = "upload" | "processing" | "complete";

export default function Home() {
  const [appState, setAppState] = useState<AppState>("upload");
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  // Mock data for demo //todo: remove mock functionality
  const mockPrivateKey = {
    url: "https://exadrivecdn.com/vault/encrypted/abc123def456",
    password: "K7mN9pQ2rT8wX3vY6zB1cE4"
  };

  const mockPublicProof = {
    hash: "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3",
    timestamp: new Date().toISOString(),
    receiptUrl: "https://veritas-vault.com/proof/abc123"
  };

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setAppState("processing");
    setCurrentStep(0);
    console.log('File selected for processing:', file.name);
    
    // Simulate processing steps //todo: remove mock functionality
    const steps = [0, 1, 2, 3, 4];
    steps.forEach((step, index) => {
      setTimeout(() => {
        setCurrentStep(step);
        if (step === 4) {
          setAppState("complete");
          console.log('File processing completed');
        }
      }, (index + 1) * 2000);
    });
  };

  const handleReset = () => {
    setAppState("upload");
    setCurrentStep(0);
    setSelectedFile(null);
    console.log('Application reset');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="mx-auto max-w-4xl px-6 py-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Secure Document Vault
          </h2>
          <p className="text-muted-foreground">
            Upload sensitive files with cryptographic proof of existence and integrity
          </p>
        </div>

        {appState === "upload" && (
          <div className="space-y-6">
            <FileUpload onFileSelect={handleFileSelect} />
            
            <Card className="p-6 bg-muted/30">
              <h3 className="font-semibold text-foreground mb-3">How it works:</h3>
              <div className="grid gap-3 md:grid-cols-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <StatusBadge status="pending" />
                  <span>Files are encrypted locally in your browser</span>
                </div>
                <div className="flex items-start gap-2">
                  <StatusBadge status="encrypted" />
                  <span>Encrypted files stored on ExaDrive network</span>
                </div>
                <div className="flex items-start gap-2">
                  <StatusBadge status="verified" />
                  <span>SHA-256 hash proves file integrity</span>
                </div>
                <div className="flex items-start gap-2">
                  <StatusBadge status="verified" message="Immutable" />
                  <span>Public timestamp cannot be altered</span>
                </div>
              </div>
            </Card>
          </div>
        )}

        {appState === "processing" && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Processing {selectedFile?.name}
              </h3>
              <StatusBadge status="uploading" message="Securing your file..." />
            </div>
            
            <ProgressIndicator currentStep={currentStep} />
            
            {selectedFile && (
              <HashDisplay 
                hash="Computing hash..." 
                timestamp={new Date().toLocaleString()}
              />
            )}
          </div>
        )}

        {appState === "complete" && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-2">
                File Successfully Secured
              </h3>
              <StatusBadge status="verified" message="Ready for use" />
            </div>
            
            <DualOutput 
              privateKey={mockPrivateKey}
              publicProof={mockPublicProof}
            />
            
            <div className="text-center">
              <button
                onClick={handleReset}
                className="text-primary hover:underline"
                data-testid="button-upload-another"
              >
                Upload Another File
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}