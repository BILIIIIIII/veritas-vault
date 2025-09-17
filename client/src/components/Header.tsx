import { Shield } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-border bg-background px-6 py-4">
      <div className="mx-auto flex max-w-4xl items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Shield className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-foreground">Veritas Vault</h1>
            <p className="text-sm text-muted-foreground">Secure Document Storage</p>
          </div>
        </div>
        <div className="text-sm text-muted-foreground">
          For Journalists
        </div>
      </div>
    </header>
  );
}