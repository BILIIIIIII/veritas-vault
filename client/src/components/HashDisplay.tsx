import { useState } from "react";
import { Copy, Check, Hash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface HashDisplayProps {
  hash: string;
  label?: string;
  timestamp?: string;
}

export default function HashDisplay({ hash, label = "SHA-256 Hash", timestamp }: HashDisplayProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopied(true);
      console.log('Hash copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy hash:', err);
    }
  };

  const formatHash = (hash: string) => {
    if (hash.length <= 16) return hash;
    return `${hash.slice(0, 8)}...${hash.slice(-8)}`;
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <Hash className="h-4 w-4 text-primary" />
            <h3 className="font-medium text-foreground">{label}</h3>
          </div>
          
          <div className="bg-muted rounded-md p-3 font-mono text-sm break-all">
            <span className="text-foreground" data-testid="text-hash-full">
              {hash}
            </span>
          </div>
          
          {timestamp && (
            <p className="text-xs text-muted-foreground mt-2" data-testid="text-timestamp">
              Generated: {timestamp}
            </p>
          )}
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={copyToClipboard}
          className="shrink-0"
          data-testid="button-copy-hash"
        >
          {copied ? (
            <Check className="h-4 w-4" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
    </Card>
  );
}