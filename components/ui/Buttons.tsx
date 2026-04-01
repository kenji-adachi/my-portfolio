"use client";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "px-6 py-2 rounded-lg font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary:
      "bg-blueHues-600 text-white hover:bg-blueHues-700 focus:ring-blueHues-600",
    secondary:
      "bg-bgLight-200 text-bgDark-800 hover:bg-bgLight-300 focus:ring-bgLight-300",
  };
  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
