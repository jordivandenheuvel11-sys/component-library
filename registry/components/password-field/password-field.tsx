"use client";
import { useState } from "react";
import { Input } from "../input/input";
import { Button } from "../button/button";
import styles from "./password-field.module.css";

export function PasswordField({ id, describedBy }: { id?: string; describedBy?: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className={styles.wrap}>
      <Input id={id} aria-describedby={describedBy} type={visible ? "text" : "password"} autoComplete="current-password" defaultValue="" placeholder="Wachtwoord" />
      <Button variant="ghost" size="sm" aria-label={visible ? "Verberg wachtwoord" : "Toon wachtwoord"} onClick={() => setVisible((value) => !value)}>
        {visible ? "Verberg" : "Toon"}
      </Button>
    </div>
  );
}
