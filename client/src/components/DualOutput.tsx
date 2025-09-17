import { useState } from "react";
import { Key, Eye, EyeOff, Shield, Copy, Check, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface DualOutputProps {
  privateKey: {
    url: string;
    password: string;
  };
  publicProof: {
    hash: string;
    timestamp: string;
    receiptUrl: string;
  };
}

export default function DualOutput({ privateKey, publicProof }: DualOutputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [copiedItems, setCopiedItems] = useState<Set<string>>(new Set());

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedItems(prev => new Set(Array.from(prev).concat(type)));
      console.log(`${type} copied to clipboard`);
      setTimeout(() => {
        setCopiedItems(prev => {
          const newSet = new Set(prev);
          newSet.delete(type);
          return newSet;
        });
      }, 2000);
    } catch (err) {
      console.error(`Failed to copy ${type}:`, err);
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Private Key Card */}
      <Card className="p-6 border-2 border-primary/20">
        <div className="flex items-center gap-2 mb-4">
          <Key className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Private Key</h3>
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            Confidential
          </Badge>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Secure Access URL
            </label>
            <div className="flex gap-2">
              <div className="flex-1 bg-muted rounded-md p-3 text-sm font-mono break-all text-muted-foreground">
                {privateKey.url}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(privateKey.url, 'url')}
                data-testid="button-copy-url"
              >
                {copiedItems.has('url') ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Decryption Password
            </label>
            <div className="flex gap-2">
              <div className="flex-1 bg-muted rounded-md p-3 text-sm font-mono">
                {showPassword ? (
                  <span className="text-foreground" data-testid="text-password-revealed">
                    {privateKey.password}
                  </span>
                ) : (
                  <span className="text-muted-foreground" data-testid="text-password-hidden">
                    ••••••••••••••••
                  </span>
                )}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPassword(!showPassword)}
                data-testid="button-toggle-password"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(privateKey.password, 'password')}
                data-testid="button-copy-password"
              >
                {copiedItems.has('password') ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-primary/5 rounded-md">
          <p className="text-xs text-muted-foreground">
            <Shield className="h-3 w-3 inline mr-1" />
            Store these credentials securely. They cannot be recovered if lost.
          </p>
        </div>
      </Card>

      {/* Public Proof Receipt Card */}
      <Card className="p-6 border-2 border-green-500/20">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="h-5 w-5 text-green-600" />
          <h3 className="text-lg font-semibold text-foreground">Public Proof Receipt</h3>
          <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400">
            Verifiable
          </Badge>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              File Hash (SHA-256)
            </label>
            <div className="flex gap-2">
              <div className="flex-1 bg-muted rounded-md p-3 text-sm font-mono break-all text-foreground">
                {publicProof.hash}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(publicProof.hash, 'hash')}
                data-testid="button-copy-hash"
              >
                {copiedItems.has('hash') ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Timestamp
            </label>
            <div className="bg-muted rounded-md p-3 text-sm font-mono text-foreground" data-testid="text-public-timestamp">
              {publicProof.timestamp}
            </div>
          </div>

          <Button 
            variant="outline" 
            className="w-full gap-2" 
            onClick={() => window.open(publicProof.receiptUrl, '_blank')}
            data-testid="button-view-receipt"
          >
            <ExternalLink className="h-4 w-4" />
            View Public Receipt
          </Button>
        </div>

        <div className="mt-4 p-3 bg-green-50 dark:bg-green-500/5 rounded-md">
          <p className="text-xs text-muted-foreground">
            This receipt proves your file existed at this timestamp without revealing its contents.
          </p>
        </div>
      </Card>
    </div>
  );
}