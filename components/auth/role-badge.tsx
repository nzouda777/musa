import { Badge } from "@/components/ui/badge"
import { Mic, Shield, Crown, User } from "lucide-react"

interface RoleBadgeProps {
  role: "user" | "imam" | "admin" | "super_admin"
  size?: "sm" | "md"
}

export function RoleBadge({ role, size = "sm" }: RoleBadgeProps) {
  const getRoleConfig = (role: string) => {
    switch (role) {
      case "imam":
        return {
          icon: <Mic className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />,
          label: "Imam",
          variant: "secondary" as const,
        }
      case "admin":
        return {
          icon: <Shield className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />,
          label: "Admin",
          variant: "default" as const,
        }
      case "super_admin":
        return {
          icon: <Crown className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />,
          label: "Super Admin",
          variant: "destructive" as const,
        }
      default:
        return {
          icon: <User className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />,
          label: "Utilisateur",
          variant: "outline" as const,
        }
    }
  }

  const config = getRoleConfig(role)

  if (role === "user") {
    return null // Don't show badge for regular users
  }

  return (
    <Badge variant={config.variant} className={size === "sm" ? "text-xs" : "text-sm"}>
      {config.icon}
      <span className="ml-1">{config.label}</span>
    </Badge>
  )
}
