import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  onClick,
  className = "",
}: ButtonProps) {
  const baseStyles = "rounded-full transition-all font-medium inline-flex items-center justify-center";
  
  const variantStyles = {
    primary: "bg-[#7d2c2f] text-white hover:bg-[#6b2427] shadow-md hover:shadow-lg",
    secondary: "bg-[#d4a574] text-white hover:bg-[#c39563] shadow-md hover:shadow-lg",
    outline: "border-2 border-[#7d2c2f] text-[#7d2c2f] hover:bg-[#7d2c2f] hover:text-white",
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </button>
  );
}
