"use client";
import { Button } from "../../components/button/button";
import { FormField } from "../../components/form-field/form-field";
import { Input } from "../../components/input/input";
import { PasswordField } from "../../components/password-field/password-field";
import styles from "./login.module.css";

export function LoginBlock() {
  return (
    <form className={styles.card} onSubmit={(event) => event.preventDefault()}>
      <h2>Inloggen</h2>
      <p>Ga verder met het account van je werkruimte.</p>
      <FormField label="E-mail">{({ id }) => <Input id={id} type="email" autoComplete="email" placeholder="naam@studio.nl" />}</FormField>
      <FormField label="Wachtwoord">{({ id, describedBy }) => <PasswordField id={id} describedBy={describedBy} />}</FormField>
      <Button type="submit">Log in</Button>
    </form>
  );
}
