import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  trend?: {
    value: number
    isPositive: boolean
  }
  className?: string
}

export function StatCard({ title, value, description, icon: Icon, trend, className }: StatCardProps) {
  return (
    <Card className={cn("border-border bg-card", className)}>
      <CardContent className="pt-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold text-card-foreground">{value}</p>
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
            {trend && (
              <p className={cn(
                "text-sm font-medium",
                trend.isPositive ? "text-green-600" : "text-destructive"
              )}>
                {trend.isPositive ? "+" : ""}{trend.value}% vs mês anterior
              </p>
            )}
          </div>
          <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
            <Icon className="h-6 w-6 text-secondary" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
