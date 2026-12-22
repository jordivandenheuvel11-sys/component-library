"use client";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Button } from "../button/button";
import type { ButtonSize, ButtonVariant } from "../button/button";

export function IconButton({
  label, children, variant = "secondary", size = "md", ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return <Button variant={variant} size={size} iconOnly aria-label={label} {...props}>{children}</Button>;
}
