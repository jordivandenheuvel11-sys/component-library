"use client";
import { Button } from "../../components/button/button";
import { Checkbox } from "../../components/checkbox/checkbox";
import { FormField } from "../../components/form-field/form-field";
import { Input } from "../../components/input/input";
import styles from "./signup.module.css";

export function SignupBlock() {
  return (
    <form className={styles.card} onSubmit={(event) => event.preventDefault()}>
      <h2>Account maken</h2>
      <FormField label="Naam">{({ id }) => <Input id={id} autoComplete="name" />}</FormField>
      <FormField label="E-mail" hint="We sturen een bevestiging naar dit adres.">{({ id, describedBy }) => <Input id={id} type="email" aria-describedby={describedBy} />}</FormField>
      <Checkbox label="Ik ga akkoord met de voorwaarden" />
      <Button type="submit">Maak account</Button>
    </form>
  );
}
