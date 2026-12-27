import Link from "next/link";
import type { ComponentProps } from "react";

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: "primary" | "secondary";
}

export default function ButtonLink({ variant = "primary", className = "", ...props }: ButtonLinkProps) {
  return <Link {...props} className={`btn btn-${variant} ${className}`} />;
}
