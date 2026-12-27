import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  onBrass: "btn-on-brass",
};

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: keyof typeof variants;
}

export default function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
  return <Link {...props} className={`btn ${variants[variant]} ${className}`} />;
}
