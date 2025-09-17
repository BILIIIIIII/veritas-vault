import { useState } from "react";
import Header from "@/components/Header";
import FileUpload from "@/components/FileUpload";
import ProgressIndicator from "@/components/ProgressIndicator";
import DualOutput from "@/components/DualOutput";
import StatusBadge from "@/components/StatusBadge";
import HashDisplay from "@/components/HashDisplay";
import { Card } from "@/components/ui/card";
import { EncryptionService, type FileProcessingProgress } from "@/lib/encryption";
import { ApiClient } from "@/lib/api";
import { type UploadResponse } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

type AppState = "upload" | "processing" | "complete" | "error";

export default function Home() {
  const [appState, setAppState] = useState<AppState>("upload");
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileHash, setFileHash] = useState<string>("");
  const [uploadResult, setUploadResult] = useState<UploadResponse | null>(null);
  const [error, setError] = useState<string>("");
  const { toast } = useToast();

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setAppState("processing");
    setCurrentStep(0);
    setError("");
    
    try {
      // Step 0: Calculate hash
      setCurrentStep(0);
      const hash = await EncryptionService.calculateFileHash(file);
      setFileHash(hash);
      
      // Step 1: Encrypt file
      setCurrentStep(1);
      const encryptionKey = EncryptionService.generateEncryptionKey();
      
      const encryptionResult = await EncryptionService.encryptFile(
        file,
        encryptionKey,
        (progress: FileProcessingProgress) => {
          console.log(`Processing: ${progress.message} (${progress.progress}%)`);
        }
      );
      
      // Step 2: Upload to ExaDrive
      setCurrentStep(2);
      const uploadResponse = await ApiClient.uploadFile(
        file,
        encryptionResult.encryptedData,
        encryptionResult.fileHash,
        encryptionResult.encryptionKey
      );
      
      // Step 3: Complete
      setCurrentStep(3);
      
      if (uploadResponse.success && uploadResponse.data) {
        setUploadResult(uploadResponse);
        setAppState("complete");
        toast({
          title: "File Successfully Secured",
          description: `${file.name} has been encrypted and stored securely.`,
        });
      } else {
        throw new Error(uploadResponse.error || "Upload failed");
      }
      
    } catch (err) {
      console.error('File processing error:', err);
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
      setAppState("error");
      toast({
        title: "Upload Failed",
        description: err instanceof Error ? err.message : "An unexpected error occurred",
        variant: "destructive",
      });
    }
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
            
            {fileHash && (
              <HashDisplay 
                hash={fileHash} 
                timestamp={new Date().toLocaleString()}
              />
            )}
          </div>
        )}

        {appState === "complete" && uploadResult?.data && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-2">
                File Successfully Secured
              </h3>
              <StatusBadge status="verified" message="Ready for use" />
            </div>
            
            <DualOutput 
              privateKey={uploadResult.data.privateKey}
              publicProof={uploadResult.data.publicProof}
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

        {appState === "error" && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Upload Failed
              </h3>
              <StatusBadge status="error" message="Processing failed" />
            </div>
            
            <Card className="p-6 border-destructive/20">
              <div className="text-center space-y-4">
                <p className="text-muted-foreground">
                  {error}
                </p>
                <button
                  onClick={handleReset}
                  className="text-primary hover:underline"
                  data-testid="button-try-again"
                >
                  Try Again
                </button>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}