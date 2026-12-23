"use client";
import { Button } from "../../components/button/button";
import { FormField } from "../../components/form-field/form-field";
import { Input } from "../../components/input/input";
import { Switch } from "../../components/switch/switch";
import styles from "./settings-form.module.css";

export function SettingsForm() {
  return (
    <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
      <h2>Werkruimte</h2>
      <FormField label="Naam van de werkruimte">{({ id }) => <Input id={id} defaultValue="Atelier Lijn" />}</FormField>
      <Switch label="Stuur een mail bij nieuwe reacties" defaultChecked />
      <Button type="submit">Bewaar wijzigingen</Button>
    </form>
  );
}
