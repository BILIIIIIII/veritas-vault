import { Shield, Lock, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type StatusType = "encrypted" | "verified" | "uploading" | "error" | "pending";

interface StatusBadgeProps {
  status: StatusType;
  message?: string;
}

export default function StatusBadge({ status, message }: StatusBadgeProps) {
  const getStatusConfig = (status: StatusType) => {
    switch (status) {
      case "encrypted":
        return {
          icon: <Lock className="h-3 w-3" />,
          text: message || "Encrypted",
          className: "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
        };
      case "verified":
        return {
          icon: <CheckCircle className="h-3 w-3" />,
          text: message || "Verified",
          className: "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
        };
      case "uploading":
        return {
          icon: <Clock className="h-3 w-3 animate-spin" />,
          text: message || "Processing",
          className: "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400"
        };
      case "error":
        return {
          icon: <AlertCircle className="h-3 w-3" />,
          text: message || "Error",
          className: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400"
        };
      case "pending":
      default:
        return {
          icon: <Shield className="h-3 w-3" />,
          text: message || "Ready",
          className: "bg-gray-100 text-gray-700 dark:bg-gray-500/10 dark:text-gray-400"
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <Badge 
      variant="secondary" 
      className={`gap-1 ${config.className}`}
      data-testid={`badge-status-${status}`}
    >
      {config.icon}
      {config.text}
    </Badge>
  );
}