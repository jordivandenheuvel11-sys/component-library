"use client";
import { forwardRef } from "react";
import type { TextareaHTMLAttributes } from "react";
import { cx } from "../../lib/cx";
import styles from "./textarea.module.css";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea({ className, ...props }, ref) {
  return <textarea ref={ref} className={cx(styles.area, className)} {...props} />;
});
