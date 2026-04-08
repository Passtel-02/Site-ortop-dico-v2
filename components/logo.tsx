import Link from "next/link"

interface LogoProps {
  variant?: "light" | "dark"
  className?: string
}

export function Logo({ variant = "dark", className = "" }: LogoProps) {
  const bgColor = variant === "dark" ? "bg-primary" : "bg-primary"
  const textColor = variant === "dark" ? "text-foreground" : "text-primary-foreground"
  const subTextColor = variant === "dark" ? "text-muted-foreground" : "text-primary-foreground/70"

  return (
    <Link href="/" className={`flex items-center gap-3 ${className}`}>
      <div className={`${bgColor} rounded-xl p-2 flex items-center justify-center`}>
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-primary-foreground"
        >
          <path
            d="M16 4C16 4 12 4 10 8C8 12 8 16 10 20C12 24 16 28 16 28C16 28 20 24 22 20C24 16 24 12 22 8C20 4 16 4 16 4Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="16" cy="16" r="3" fill="currentColor" />
          <path
            d="M12 10H20M12 22H20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M24 14H28M24 18H28M4 14H8M4 18H8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className={`font-semibold text-lg leading-tight ${textColor}`}>Ortopédica</span>
        <span className={`text-xs tracking-widest font-medium ${subTextColor}`}>PRO</span>
      </div>
    </Link>
  )
}
