import { Accordion } from "../../components/accordion/accordion";
export function FaqBlock() {
  return (
    <Accordion items={[
      { title: "Blijft de code van mij?", body: "Ja. Je kopieert de bron naar je project en past hem aan." },
      { title: "Werkt dit zonder Tailwind?", body: "Ja. Elk stuk gebruikt CSS-modules en de gedeelde tokens." },
      { title: "Kan ik het thema wijzigen?", body: "Pas de tokens in foundation.css aan. Componenten lezen die waarden." },
    ]} />
  );
}
