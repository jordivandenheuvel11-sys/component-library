export type CatalogKind = "component" | "block" | "screen";

export interface CatalogItem {
  id: string;
  title: string;
  description: string;
  kind: CatalogKind;
  category: string;
  whenToUse: string;
  whenNotToUse: string;
  dependencies: string[];
  registryDependencies: string[];
  files: string[];
  usage: string;
  props: { name: string; type: string; defaultValue: string; description: string }[];
}

export const catalog: CatalogItem[] = [
  {
    "id": "button",
    "title": "Knop",
    "description": "De hoofdactie van een formulier of pagina.",
    "kind": "component",
    "category": "Acties",
    "whenToUse": "De hoofdactie van een formulier of pagina.",
    "whenNotToUse": "Gebruik een knopgroep als meerdere acties even zwaar zijn.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/button/button.module.css",
      "registry/components/button/button.tsx"
    ],
    "usage": "import { Button } from \"@/registry/components/button/button\";",
    "props": []
  },
  {
    "id": "icon-button",
    "title": "Icoonknop",
    "description": "Een compacte actie met een zichtbaar label voor hulpsoftware.",
    "kind": "component",
    "category": "Acties",
    "whenToUse": "Een compacte actie met een zichtbaar label voor hulpsoftware.",
    "whenNotToUse": "Gebruik een gewone knop als de tekst zelf de actie uitlegt.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/icon-button/icon-button.tsx"
    ],
    "usage": "import { IconButton } from \"@/registry/components/icon-button/icon-button\";",
    "props": []
  },
  {
    "id": "button-group",
    "title": "Knopgroep",
    "description": "Verwante acties die bij elkaar horen.",
    "kind": "component",
    "category": "Acties",
    "whenToUse": "Verwante acties die bij elkaar horen.",
    "whenNotToUse": "Gebruik losse knoppen als de acties niets met elkaar te maken hebben.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/button-group/button-group.module.css",
      "registry/components/button-group/button-group.tsx"
    ],
    "usage": "import { ButtonGroup } from \"@/registry/components/button-group/button-group\";",
    "props": []
  },
  {
    "id": "split-button",
    "title": "Gesplitste knop",
    "description": "Een hoofdactie met een klein menu ernaast.",
    "kind": "component",
    "category": "Acties",
    "whenToUse": "Een hoofdactie met een klein menu ernaast.",
    "whenNotToUse": "Gebruik een gewoon menu als er geen duidelijke hoofdactie is.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/split-button/split-button.module.css",
      "registry/components/split-button/split-button.tsx"
    ],
    "usage": "import { SplitButton } from \"@/registry/components/split-button/split-button\";",
    "props": []
  },
  {
    "id": "copy-button",
    "title": "Kopieerknop",
    "description": "Tekst naar het klembord zetten en dat bevestigen.",
    "kind": "component",
    "category": "Acties",
    "whenToUse": "Tekst naar het klembord zetten en dat bevestigen.",
    "whenNotToUse": "Gebruik een gewone knop als er niets te kopiëren valt.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/copy-button/copy-button.tsx"
    ],
    "usage": "import { CopyButton } from \"@/registry/components/copy-button/copy-button\";",
    "props": []
  },
  {
    "id": "hold-confirm",
    "title": "Vasthouden",
    "description": "Een zware actie die je bewust moet vasthouden.",
    "kind": "component",
    "category": "Acties",
    "whenToUse": "Een zware actie die je bewust moet vasthouden.",
    "whenNotToUse": "Gebruik een gewone knop voor omkeerbare acties.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/hold-confirm/hold-confirm.module.css",
      "registry/components/hold-confirm/hold-confirm.tsx"
    ],
    "usage": "import { HoldConfirm } from \"@/registry/components/hold-confirm/hold-confirm\";",
    "props": []
  },
  {
    "id": "toggle",
    "title": "Schakelknop",
    "description": "Een stand die aan of uit blijft.",
    "kind": "component",
    "category": "Acties",
    "whenToUse": "Een stand die aan of uit blijft.",
    "whenNotToUse": "Gebruik een schakelaar in een formulier met een label ernaast.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/toggle/toggle.module.css",
      "registry/components/toggle/toggle.tsx"
    ],
    "usage": "import { Toggle } from \"@/registry/components/toggle/toggle\";",
    "props": []
  },
  {
    "id": "input",
    "title": "Invoer",
    "description": "Korte tekst zoals een naam of e-mail.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Korte tekst zoals een naam of e-mail.",
    "whenNotToUse": "Gebruik een tekstvak voor langere antwoorden.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/input/input.module.css",
      "registry/components/input/input.tsx"
    ],
    "usage": "import { Input } from \"@/registry/components/input/input\";",
    "props": []
  },
  {
    "id": "textarea",
    "title": "Tekstvak",
    "description": "Langere tekst, zoals een toelichting.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Langere tekst, zoals een toelichting.",
    "whenNotToUse": "Gebruik een invoerveld voor één regel.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/textarea/textarea.module.css",
      "registry/components/textarea/textarea.tsx"
    ],
    "usage": "import { Textarea } from \"@/registry/components/textarea/textarea\";",
    "props": []
  },
  {
    "id": "form-field",
    "title": "Formulierveld",
    "description": "Label, veld en hint of fout bij elkaar.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Label, veld en hint of fout bij elkaar.",
    "whenNotToUse": "Laat een veld niet zonder zichtbaar label.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/form-field/form-field.module.css",
      "registry/components/form-field/form-field.tsx"
    ],
    "usage": "import { FormField } from \"@/registry/components/form-field/form-field\";",
    "props": []
  },
  {
    "id": "password-field",
    "title": "Wachtwoord",
    "description": "Een wachtwoord tonen of verbergen.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Een wachtwoord tonen of verbergen.",
    "whenNotToUse": "Gebruik een gewoon veld als de tekst niet geheim is.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/password-field/password-field.module.css",
      "registry/components/password-field/password-field.tsx"
    ],
    "usage": "import { PasswordField } from \"@/registry/components/password-field/password-field\";",
    "props": []
  },
  {
    "id": "search-field",
    "title": "Zoekveld",
    "description": "Een lijst of bibliotheek doorzoeken.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Een lijst of bibliotheek doorzoeken.",
    "whenNotToUse": "Gebruik een combobox als je uit een vaste lijst kiest.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/search-field/search-field.module.css",
      "registry/components/search-field/search-field.tsx"
    ],
    "usage": "import { SearchField } from \"@/registry/components/search-field/search-field\";",
    "props": []
  },
  {
    "id": "number-field",
    "title": "Getalveld",
    "description": "Een aantal verhogen of verlagen.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Een aantal verhogen of verlagen.",
    "whenNotToUse": "Gebruik een schuif voor een grove waarde.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/number-field/number-field.module.css",
      "registry/components/number-field/number-field.tsx"
    ],
    "usage": "import { NumberField } from \"@/registry/components/number-field/number-field\";",
    "props": []
  },
  {
    "id": "otp-input",
    "title": "Codeveld",
    "description": "Een korte verificatiecode invoeren.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Een korte verificatiecode invoeren.",
    "whenNotToUse": "Gebruik een gewoon veld voor vrije tekst.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/otp-input/otp-input.module.css",
      "registry/components/otp-input/otp-input.tsx"
    ],
    "usage": "import { OtpInput } from \"@/registry/components/otp-input/otp-input\";",
    "props": []
  },
  {
    "id": "tag-input",
    "title": "Labelveld",
    "description": "Meerdere korte labels toevoegen.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Meerdere korte labels toevoegen.",
    "whenNotToUse": "Gebruik een keuzelijst als de opties vastliggen.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/tag-input/tag-input.module.css",
      "registry/components/tag-input/tag-input.tsx"
    ],
    "usage": "import { TagInput } from \"@/registry/components/tag-input/tag-input\";",
    "props": []
  },
  {
    "id": "money-input",
    "title": "Bedrag",
    "description": "Een bedrag in euro invoeren.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Een bedrag in euro invoeren.",
    "whenNotToUse": "Gebruik een getalveld voor aantallen zonder valuta.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/money-input/money-input.module.css",
      "registry/components/money-input/money-input.tsx"
    ],
    "usage": "import { MoneyInput } from \"@/registry/components/money-input/money-input\";",
    "props": []
  },
  {
    "id": "select",
    "title": "Keuzelijst",
    "description": "Eén optie uit een korte vaste lijst.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Eén optie uit een korte vaste lijst.",
    "whenNotToUse": "Gebruik een combobox als de lijst lang is.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/select/select.module.css",
      "registry/components/select/select.tsx"
    ],
    "usage": "import { Select } from \"@/registry/components/select/select\";",
    "props": []
  },
  {
    "id": "combobox",
    "title": "Combobox",
    "description": "Een lange lijst filteren en kiezen.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Een lange lijst filteren en kiezen.",
    "whenNotToUse": "Gebruik een keuzelijst als er weinig opties zijn.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/combobox/combobox.module.css",
      "registry/components/combobox/combobox.tsx"
    ],
    "usage": "import { Combobox } from \"@/registry/components/combobox/combobox\";",
    "props": []
  },
  {
    "id": "checkbox",
    "title": "Selectievak",
    "description": "Eén onafhankelijke keuze aan of uit.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Eén onafhankelijke keuze aan of uit.",
    "whenNotToUse": "Gebruik een keuzerondje als er precies één optie mag.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/checkbox/checkbox.module.css",
      "registry/components/checkbox/checkbox.tsx"
    ],
    "usage": "import { Checkbox } from \"@/registry/components/checkbox/checkbox\";",
    "props": []
  },
  {
    "id": "radio-group",
    "title": "Keuzerondjes",
    "description": "Precies één optie uit een kleine set.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Precies één optie uit een kleine set.",
    "whenNotToUse": "Gebruik selectievakken als meerdere opties mogen.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/radio-group/radio-group.module.css",
      "registry/components/radio-group/radio-group.tsx"
    ],
    "usage": "import { RadioGroup } from \"@/registry/components/radio-group/radio-group\";",
    "props": []
  },
  {
    "id": "switch",
    "title": "Schakelaar",
    "description": "Een instelling die meteen geldt.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Een instelling die meteen geldt.",
    "whenNotToUse": "Gebruik een selectievak als de keuze pas bij opslaan telt.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/switch/switch.module.css",
      "registry/components/switch/switch.tsx"
    ],
    "usage": "import { Switch } from \"@/registry/components/switch/switch\";",
    "props": []
  },
  {
    "id": "slider",
    "title": "Schuif",
    "description": "Een waarde binnen een bereik.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Een waarde binnen een bereik.",
    "whenNotToUse": "Gebruik een getalveld als de exacte waarde telt.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/slider/slider.module.css",
      "registry/components/slider/slider.tsx"
    ],
    "usage": "import { Slider } from \"@/registry/components/slider/slider\";",
    "props": []
  },
  {
    "id": "rating",
    "title": "Beoordeling",
    "description": "Een score van één tot vijf.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Een score van één tot vijf.",
    "whenNotToUse": "Gebruik geen sterren voor een ja-of-nee.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/rating/rating.module.css",
      "registry/components/rating/rating.tsx"
    ],
    "usage": "import { Rating } from \"@/registry/components/rating/rating\";",
    "props": []
  },
  {
    "id": "calendar",
    "title": "Kalender",
    "description": "Een dag in een maand kiezen.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Een dag in een maand kiezen.",
    "whenNotToUse": "Gebruik een datumkiezer als de kalender dicht moet blijven.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/calendar/calendar.module.css",
      "registry/components/calendar/calendar.tsx"
    ],
    "usage": "import { Calendar } from \"@/registry/components/calendar/calendar\";",
    "props": []
  },
  {
    "id": "date-picker",
    "title": "Datumkiezer",
    "description": "Een datum kiezen zonder de kalender altijd te tonen.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Een datum kiezen zonder de kalender altijd te tonen.",
    "whenNotToUse": "Toon de kalender direct als de datum de hoofdtaak is.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/date-picker/date-picker.module.css",
      "registry/components/date-picker/date-picker.tsx"
    ],
    "usage": "import { DatePicker } from \"@/registry/components/date-picker/date-picker\";",
    "props": []
  },
  {
    "id": "file-dropzone",
    "title": "Bestandsvlak",
    "description": "Een bestand kiezen of slepen.",
    "kind": "component",
    "category": "Invoer",
    "whenToUse": "Een bestand kiezen of slepen.",
    "whenNotToUse": "Gebruik een gewone knop als slepen niet nodig is.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/file-dropzone/file-dropzone.module.css",
      "registry/components/file-dropzone/file-dropzone.tsx"
    ],
    "usage": "import { FileDropzone } from \"@/registry/components/file-dropzone/file-dropzone\";",
    "props": []
  },
  {
    "id": "tabs",
    "title": "Tabbladen",
    "description": "Tussen gelijkwaardige weergaven wisselen.",
    "kind": "component",
    "category": "Navigatie",
    "whenToUse": "Tussen gelijkwaardige weergaven wisselen.",
    "whenNotToUse": "Gebruik een accordion voor lange tekst die je openklapt.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/tabs/tabs.module.css",
      "registry/components/tabs/tabs.tsx"
    ],
    "usage": "import { Tabs } from \"@/registry/components/tabs/tabs\";",
    "props": []
  },
  {
    "id": "breadcrumb",
    "title": "Kruimelpad",
    "description": "Laten zien waar je in de hiërarchie bent.",
    "kind": "component",
    "category": "Navigatie",
    "whenToUse": "Laten zien waar je in de hiërarchie bent.",
    "whenNotToUse": "Gebruik geen kruimelpad op een enkele pagina.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/breadcrumb/breadcrumb.module.css",
      "registry/components/breadcrumb/breadcrumb.tsx"
    ],
    "usage": "import { Breadcrumb } from \"@/registry/components/breadcrumb/breadcrumb\";",
    "props": []
  },
  {
    "id": "pagination",
    "title": "Paginering",
    "description": "Door een lange lijst bladeren.",
    "kind": "component",
    "category": "Navigatie",
    "whenToUse": "Door een lange lijst bladeren.",
    "whenNotToUse": "Toon alles als de lijst kort is.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/pagination/pagination.module.css",
      "registry/components/pagination/pagination.tsx"
    ],
    "usage": "import { Pagination } from \"@/registry/components/pagination/pagination\";",
    "props": []
  },
  {
    "id": "stepper",
    "title": "Stappen",
    "description": "Een flow in vaste stappen.",
    "kind": "component",
    "category": "Navigatie",
    "whenToUse": "Een flow in vaste stappen.",
    "whenNotToUse": "Gebruik tabbladen als de volgorde niet vastligt.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/stepper/stepper.module.css",
      "registry/components/stepper/stepper.tsx"
    ],
    "usage": "import { Stepper } from \"@/registry/components/stepper/stepper\";",
    "props": []
  },
  {
    "id": "accordion",
    "title": "Accordion",
    "description": "Lange antwoorden openen en sluiten.",
    "kind": "component",
    "category": "Navigatie",
    "whenToUse": "Lange antwoorden openen en sluiten.",
    "whenNotToUse": "Gebruik tabbladen voor weergaven die naast elkaar horen.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/accordion/accordion.module.css",
      "registry/components/accordion/accordion.tsx"
    ],
    "usage": "import { Accordion } from \"@/registry/components/accordion/accordion\";",
    "props": []
  },
  {
    "id": "dialog",
    "title": "Dialoog",
    "description": "Een korte beslissing die de pagina onderbreekt.",
    "kind": "component",
    "category": "Overlagen",
    "whenToUse": "Een korte beslissing die de pagina onderbreekt.",
    "whenNotToUse": "Gebruik een paneel als de taak naast de pagina kan.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/dialog/dialog.module.css",
      "registry/components/dialog/dialog.tsx"
    ],
    "usage": "import { Dialog } from \"@/registry/components/dialog/dialog\";",
    "props": []
  },
  {
    "id": "drawer",
    "title": "Zijpaneel",
    "description": "Details bekijken zonder de pagina te verlaten.",
    "kind": "component",
    "category": "Overlagen",
    "whenToUse": "Details bekijken zonder de pagina te verlaten.",
    "whenNotToUse": "Gebruik een dialoog voor een korte bevestiging.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/drawer/drawer.module.css",
      "registry/components/drawer/drawer.tsx"
    ],
    "usage": "import { Drawer } from \"@/registry/components/drawer/drawer\";",
    "props": []
  },
  {
    "id": "sheet",
    "title": "Blad",
    "description": "Een paneel vanaf de onderkant, vooral op smalle schermen.",
    "kind": "component",
    "category": "Overlagen",
    "whenToUse": "Een paneel vanaf de onderkant, vooral op smalle schermen.",
    "whenNotToUse": "Gebruik een zijpaneel op brede schermen.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/sheet/sheet.module.css",
      "registry/components/sheet/sheet.tsx"
    ],
    "usage": "import { Sheet } from \"@/registry/components/sheet/sheet\";",
    "props": []
  },
  {
    "id": "popover",
    "title": "Popover",
    "description": "Een korte toelichting bij een knop.",
    "kind": "component",
    "category": "Overlagen",
    "whenToUse": "Een korte toelichting bij een knop.",
    "whenNotToUse": "Gebruik een tooltip voor één korte zin.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/popover/popover.module.css",
      "registry/components/popover/popover.tsx"
    ],
    "usage": "import { Popover } from \"@/registry/components/popover/popover\";",
    "props": []
  },
  {
    "id": "tooltip",
    "title": "Tooltip",
    "description": "Een korte naam bij een bediening.",
    "kind": "component",
    "category": "Overlagen",
    "whenToUse": "Een korte naam bij een bediening.",
    "whenNotToUse": "Zet belangrijke uitleg niet alleen in een tooltip.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/tooltip/tooltip.module.css",
      "registry/components/tooltip/tooltip.tsx"
    ],
    "usage": "import { Tooltip } from \"@/registry/components/tooltip/tooltip\";",
    "props": []
  },
  {
    "id": "dropdown-menu",
    "title": "Menu",
    "description": "Een lijst acties bij een knop.",
    "kind": "component",
    "category": "Overlagen",
    "whenToUse": "Een lijst acties bij een knop.",
    "whenNotToUse": "Gebruik een keuzelijst om een waarde te kiezen.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/dropdown-menu/dropdown-menu.module.css",
      "registry/components/dropdown-menu/dropdown-menu.tsx"
    ],
    "usage": "import { DropdownMenu } from \"@/registry/components/dropdown-menu/dropdown-menu\";",
    "props": []
  },
  {
    "id": "alert",
    "title": "Melding",
    "description": "Een status die op de pagina blijft staan.",
    "kind": "component",
    "category": "Feedback",
    "whenToUse": "Een status die op de pagina blijft staan.",
    "whenNotToUse": "Gebruik een toast voor een korte bevestiging.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/alert/alert.module.css",
      "registry/components/alert/alert.tsx"
    ],
    "usage": "import { Alert } from \"@/registry/components/alert/alert\";",
    "props": []
  },
  {
    "id": "toast",
    "title": "Toast",
    "description": "Een korte bevestiging die vanzelf weer weg mag.",
    "kind": "component",
    "category": "Feedback",
    "whenToUse": "Een korte bevestiging die vanzelf weer weg mag.",
    "whenNotToUse": "Gebruik een melding als de tekst moet blijven staan.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/toast/toast.module.css",
      "registry/components/toast/toast.tsx"
    ],
    "usage": "import { ToastDemo } from \"@/registry/components/toast/toast\";",
    "props": []
  },
  {
    "id": "progress",
    "title": "Voortgang",
    "description": "Laten zien hoe ver een taak is.",
    "kind": "component",
    "category": "Feedback",
    "whenToUse": "Laten zien hoe ver een taak is.",
    "whenNotToUse": "Gebruik een spinner als de duur onbekend is.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/progress/progress.module.css",
      "registry/components/progress/progress.tsx"
    ],
    "usage": "import { Progress } from \"@/registry/components/progress/progress\";",
    "props": []
  },
  {
    "id": "skeleton",
    "title": "Skelet",
    "description": "De vorm van inhoud tonen terwijl die laadt.",
    "kind": "component",
    "category": "Feedback",
    "whenToUse": "De vorm van inhoud tonen terwijl die laadt.",
    "whenNotToUse": "Gebruik een spinner voor een korte, vormloze wachttijd.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/skeleton/skeleton.module.css",
      "registry/components/skeleton/skeleton.tsx"
    ],
    "usage": "import { Skeleton } from \"@/registry/components/skeleton/skeleton\";",
    "props": []
  },
  {
    "id": "empty-state",
    "title": "Lege staat",
    "description": "Uitleggen wat er ontbreekt en wat de volgende stap is.",
    "kind": "component",
    "category": "Feedback",
    "whenToUse": "Uitleggen wat er ontbreekt en wat de volgende stap is.",
    "whenNotToUse": "Laat een lege lijst niet zonder uitleg.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/empty-state/empty-state.module.css",
      "registry/components/empty-state/empty-state.tsx"
    ],
    "usage": "import { EmptyState } from \"@/registry/components/empty-state/empty-state\";",
    "props": []
  },
  {
    "id": "spinner",
    "title": "Spinner",
    "description": "Laten zien dat er iets gebeurt.",
    "kind": "component",
    "category": "Feedback",
    "whenToUse": "Laten zien dat er iets gebeurt.",
    "whenNotToUse": "Gebruik een skelet als de vorm van de inhoud al bekend is.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/spinner/spinner.module.css",
      "registry/components/spinner/spinner.tsx"
    ],
    "usage": "import { Spinner } from \"@/registry/components/spinner/spinner\";",
    "props": []
  },
  {
    "id": "banner",
    "title": "Banner",
    "description": "Een korte mededeling boven de inhoud.",
    "kind": "component",
    "category": "Feedback",
    "whenToUse": "Een korte mededeling boven de inhoud.",
    "whenNotToUse": "Gebruik een dialoog als de gebruiker eerst moet kiezen.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/banner/banner.module.css",
      "registry/components/banner/banner.tsx"
    ],
    "usage": "import { Banner } from \"@/registry/components/banner/banner\";",
    "props": []
  },
  {
    "id": "card",
    "title": "Kaart",
    "description": "Een afgebakend stuk inhoud met een titel.",
    "kind": "component",
    "category": "Kaarten",
    "whenToUse": "Een afgebakend stuk inhoud met een titel.",
    "whenNotToUse": "Zet een hele pagina niet in kaarten.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/card/card.module.css",
      "registry/components/card/card.tsx"
    ],
    "usage": "import { Card } from \"@/registry/components/card/card\";",
    "props": []
  },
  {
    "id": "metric-card",
    "title": "Cijferkaart",
    "description": "Eén getal met een korte toelichting.",
    "kind": "component",
    "category": "Kaarten",
    "whenToUse": "Eén getal met een korte toelichting.",
    "whenNotToUse": "Gebruik een grafiek als het verloop telt.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/metric-card/metric-card.module.css",
      "registry/components/metric-card/metric-card.tsx"
    ],
    "usage": "import { MetricCard } from \"@/registry/components/metric-card/metric-card\";",
    "props": []
  },
  {
    "id": "media-card",
    "title": "Beeldkaart",
    "description": "Een stuk met een beeldvlak en een titel.",
    "kind": "component",
    "category": "Kaarten",
    "whenToUse": "Een stuk met een beeldvlak en een titel.",
    "whenNotToUse": "Gebruik een gewone kaart als er geen beeld is.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/media-card/media-card.module.css",
      "registry/components/media-card/media-card.tsx"
    ],
    "usage": "import { MediaCard } from \"@/registry/components/media-card/media-card\";",
    "props": []
  },
  {
    "id": "profile-card",
    "title": "Profielkaart",
    "description": "Een persoon met naam, rol en een actie.",
    "kind": "component",
    "category": "Kaarten",
    "whenToUse": "Een persoon met naam, rol en een actie.",
    "whenNotToUse": "Gebruik een avatar als alleen de persoon telt.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/profile-card/profile-card.module.css",
      "registry/components/profile-card/profile-card.tsx"
    ],
    "usage": "import { ProfileCard } from \"@/registry/components/profile-card/profile-card\";",
    "props": []
  },
  {
    "id": "choice-card",
    "title": "Keuzekaart",
    "description": "Een keuze maken tussen een paar uitgelegde opties.",
    "kind": "component",
    "category": "Kaarten",
    "whenToUse": "Een keuze maken tussen een paar uitgelegde opties.",
    "whenNotToUse": "Gebruik keuzerondjes als de opties kort zijn.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/choice-card/choice-card.module.css",
      "registry/components/choice-card/choice-card.tsx"
    ],
    "usage": "import { ChoiceCard } from \"@/registry/components/choice-card/choice-card\";",
    "props": []
  },
  {
    "id": "avatar",
    "title": "Avatar",
    "description": "Een persoon herkenbaar maken met initialen.",
    "kind": "component",
    "category": "Gegevens",
    "whenToUse": "Een persoon herkenbaar maken met initialen.",
    "whenNotToUse": "Gebruik een profielkaart als er meer context nodig is.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/avatar/avatar.module.css",
      "registry/components/avatar/avatar.tsx"
    ],
    "usage": "import { Avatar } from \"@/registry/components/avatar/avatar\";",
    "props": []
  },
  {
    "id": "avatar-group",
    "title": "Avatargroep",
    "description": "Meerdere mensen in weinig ruimte.",
    "kind": "component",
    "category": "Gegevens",
    "whenToUse": "Meerdere mensen in weinig ruimte.",
    "whenNotToUse": "Toon namen als je moet kunnen kiezen wie.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/avatar-group/avatar-group.module.css",
      "registry/components/avatar-group/avatar-group.tsx"
    ],
    "usage": "import { AvatarGroup } from \"@/registry/components/avatar-group/avatar-group\";",
    "props": []
  },
  {
    "id": "badge",
    "title": "Badge",
    "description": "Een korte status of telling.",
    "kind": "component",
    "category": "Gegevens",
    "whenToUse": "Een korte status of telling.",
    "whenNotToUse": "Gebruik een melding als de status uitleg nodig heeft.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/badge/badge.module.css",
      "registry/components/badge/badge.tsx"
    ],
    "usage": "import { Badge } from \"@/registry/components/badge/badge\";",
    "props": []
  },
  {
    "id": "status-dot",
    "title": "Statusstip",
    "description": "Een status naast een label.",
    "kind": "component",
    "category": "Gegevens",
    "whenToUse": "Een status naast een label.",
    "whenNotToUse": "Gebruik kleur niet als enige signaal; het label blijft staan.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/status-dot/status-dot.module.css",
      "registry/components/status-dot/status-dot.tsx"
    ],
    "usage": "import { StatusDot } from \"@/registry/components/status-dot/status-dot\";",
    "props": []
  },
  {
    "id": "data-table",
    "title": "Tabel",
    "description": "Rijen vergelijken op dezelfde kolommen.",
    "kind": "component",
    "category": "Gegevens",
    "whenToUse": "Rijen vergelijken op dezelfde kolommen.",
    "whenNotToUse": "Gebruik een lijst als elke rij een eigen vorm heeft.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/data-table/data-table.module.css",
      "registry/components/data-table/data-table.tsx"
    ],
    "usage": "import { DataTable } from \"@/registry/components/data-table/data-table\";",
    "props": []
  },
  {
    "id": "bar-chart",
    "title": "Staafdiagram",
    "description": "Waarden naast elkaar vergelijken.",
    "kind": "component",
    "category": "Gegevens",
    "whenToUse": "Waarden naast elkaar vergelijken.",
    "whenNotToUse": "Gebruik een lijn als het verloop over tijd telt.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/bar-chart/bar-chart.module.css",
      "registry/components/bar-chart/bar-chart.tsx"
    ],
    "usage": "import { BarChart } from \"@/registry/components/bar-chart/bar-chart\";",
    "props": []
  },
  {
    "id": "line-chart",
    "title": "Lijndiagram",
    "description": "Een verloop over tijd.",
    "kind": "component",
    "category": "Gegevens",
    "whenToUse": "Een verloop over tijd.",
    "whenNotToUse": "Gebruik staven om losse categorieën te vergelijken.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/line-chart/line-chart.module.css",
      "registry/components/line-chart/line-chart.tsx"
    ],
    "usage": "import { LineChart } from \"@/registry/components/line-chart/line-chart\";",
    "props": []
  },
  {
    "id": "sparkline",
    "title": "Sparkline",
    "description": "Een klein verloop naast een label.",
    "kind": "component",
    "category": "Gegevens",
    "whenToUse": "Een klein verloop naast een label.",
    "whenNotToUse": "Gebruik een volledig diagram als de as nodig is.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/sparkline/sparkline.module.css",
      "registry/components/sparkline/sparkline.tsx"
    ],
    "usage": "import { Sparkline } from \"@/registry/components/sparkline/sparkline\";",
    "props": []
  },
  {
    "id": "timeline",
    "title": "Tijdlijn",
    "description": "Gebeurtenissen op volgorde.",
    "kind": "component",
    "category": "Gegevens",
    "whenToUse": "Gebeurtenissen op volgorde.",
    "whenNotToUse": "Gebruik een tabel als de tijd niet de ordening is.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/timeline/timeline.module.css",
      "registry/components/timeline/timeline.tsx"
    ],
    "usage": "import { Timeline } from \"@/registry/components/timeline/timeline\";",
    "props": []
  },
  {
    "id": "kbd",
    "title": "Toets",
    "description": "Een sneltoets tonen.",
    "kind": "component",
    "category": "Tekst",
    "whenToUse": "Een sneltoets tonen.",
    "whenNotToUse": "Gebruik geen toetsweergave voor gewone tekst.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/kbd/kbd.module.css",
      "registry/components/kbd/kbd.tsx"
    ],
    "usage": "import { Kbd } from \"@/registry/components/kbd/kbd\";",
    "props": []
  },
  {
    "id": "separator",
    "title": "Scheiding",
    "description": "Twee groepen van elkaar scheiden.",
    "kind": "component",
    "category": "Tekst",
    "whenToUse": "Twee groepen van elkaar scheiden.",
    "whenNotToUse": "Gebruik ruimte als de groepen al duidelijk zijn.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/separator/separator.module.css",
      "registry/components/separator/separator.tsx"
    ],
    "usage": "import { Separator } from \"@/registry/components/separator/separator\";",
    "props": []
  },
  {
    "id": "code-block",
    "title": "Codeblok",
    "description": "Broncode tonen en kopiëren.",
    "kind": "component",
    "category": "Tekst",
    "whenToUse": "Broncode tonen en kopiëren.",
    "whenNotToUse": "Gebruik geen codeblok voor gewone uitleg.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/code-block/code-block.module.css",
      "registry/components/code-block/code-block.tsx"
    ],
    "usage": "import { CodeBlock } from \"@/registry/components/code-block/code-block\";",
    "props": []
  },
  {
    "id": "theme-switch",
    "title": "Thema",
    "description": "Wisselen tussen licht en donker.",
    "kind": "component",
    "category": "Tekst",
    "whenToUse": "Wisselen tussen licht en donker.",
    "whenNotToUse": "Zet het thema niet vast als de gebruiker een keuze heeft.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/components/theme-switch/theme-switch.module.css",
      "registry/components/theme-switch/theme-switch.tsx"
    ],
    "usage": "import { ThemeSwitch } from \"@/registry/components/theme-switch/theme-switch\";",
    "props": []
  },
  {
    "id": "login",
    "title": "Inloggen",
    "description": "Een compact inlogformulier.",
    "kind": "block",
    "category": "Account",
    "whenToUse": "Een compact inlogformulier.",
    "whenNotToUse": "Gebruik dit niet als registratie de hoofdtaak is.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/blocks/login/login.module.css",
      "registry/blocks/login/login.tsx"
    ],
    "usage": "import { LoginBlock } from \"@/registry/blocks/login/login\";",
    "props": []
  },
  {
    "id": "signup",
    "title": "Registreren",
    "description": "Een nieuw account aanmaken.",
    "kind": "block",
    "category": "Account",
    "whenToUse": "Een nieuw account aanmaken.",
    "whenNotToUse": "Gebruik inloggen als het account al bestaat.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/blocks/signup/signup.module.css",
      "registry/blocks/signup/signup.tsx"
    ],
    "usage": "import { SignupBlock } from \"@/registry/blocks/signup/signup\";",
    "props": []
  },
  {
    "id": "settings-form",
    "title": "Instellingenformulier",
    "description": "Naam en meldingen van een werkruimte.",
    "kind": "block",
    "category": "Account",
    "whenToUse": "Naam en meldingen van een werkruimte.",
    "whenNotToUse": "Gebruik een heel scherm als er meer secties zijn.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/blocks/settings-form/settings-form.module.css",
      "registry/blocks/settings-form/settings-form.tsx"
    ],
    "usage": "import { SettingsForm } from \"@/registry/blocks/settings-form/settings-form\";",
    "props": []
  },
  {
    "id": "page-header",
    "title": "Paginakop",
    "description": "Titel en de hoofdactie van een pagina.",
    "kind": "block",
    "category": "Pagina",
    "whenToUse": "Titel en de hoofdactie van een pagina.",
    "whenNotToUse": "Zet geen tweede even zware knop ernaast.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/blocks/page-header/page-header.module.css",
      "registry/blocks/page-header/page-header.tsx"
    ],
    "usage": "import { PageHeader } from \"@/registry/blocks/page-header/page-header\";",
    "props": []
  },
  {
    "id": "app-header",
    "title": "Appkop",
    "description": "Naam, zoeken en het account.",
    "kind": "block",
    "category": "Pagina",
    "whenToUse": "Naam, zoeken en het account.",
    "whenNotToUse": "Gebruik dit niet als marketingkop.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/blocks/app-header/app-header.module.css",
      "registry/blocks/app-header/app-header.tsx"
    ],
    "usage": "import { AppHeader } from \"@/registry/blocks/app-header/app-header\";",
    "props": []
  },
  {
    "id": "site-footer",
    "title": "Voettekst",
    "description": "Afsluiting met een paar links.",
    "kind": "block",
    "category": "Pagina",
    "whenToUse": "Afsluiting met een paar links.",
    "whenNotToUse": "Zet hier geen tweede hoofdnavigatie in.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/blocks/site-footer/site-footer.module.css",
      "registry/blocks/site-footer/site-footer.tsx"
    ],
    "usage": "import { SiteFooter } from \"@/registry/blocks/site-footer/site-footer\";",
    "props": []
  },
  {
    "id": "faq",
    "title": "Veelgestelde vragen",
    "description": "Antwoorden die je openklapt.",
    "kind": "block",
    "category": "Pagina",
    "whenToUse": "Antwoorden die je openklapt.",
    "whenNotToUse": "Gebruik dit niet voor taken die je moet uitvoeren.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/blocks/faq/faq.tsx"
    ],
    "usage": "import { FaqBlock } from \"@/registry/blocks/faq/faq\";",
    "props": []
  },
  {
    "id": "pricing",
    "title": "Prijzen",
    "description": "Twee plannen naast elkaar.",
    "kind": "block",
    "category": "Pagina",
    "whenToUse": "Twee plannen naast elkaar.",
    "whenNotToUse": "Verzin geen korting die niet bestaat.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/blocks/pricing/pricing.module.css",
      "registry/blocks/pricing/pricing.tsx"
    ],
    "usage": "import { PricingBlock } from \"@/registry/blocks/pricing/pricing\";",
    "props": []
  },
  {
    "id": "command-palette",
    "title": "Opdrachten",
    "description": "Snel een actie zoeken.",
    "kind": "block",
    "category": "Pagina",
    "whenToUse": "Snel een actie zoeken.",
    "whenNotToUse": "Gebruik een menu als er maar een paar acties zijn.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/blocks/command-palette/command-palette.module.css",
      "registry/blocks/command-palette/command-palette.tsx"
    ],
    "usage": "import { CommandPaletteBlock } from \"@/registry/blocks/command-palette/command-palette\";",
    "props": []
  },
  {
    "id": "notification-center",
    "title": "Meldingen",
    "description": "Recente meldingen bij elkaar.",
    "kind": "block",
    "category": "Pagina",
    "whenToUse": "Recente meldingen bij elkaar.",
    "whenNotToUse": "Gebruik een toast voor één korte bevestiging.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/blocks/notification-center/notification-center.module.css",
      "registry/blocks/notification-center/notification-center.tsx"
    ],
    "usage": "import { NotificationCenter } from \"@/registry/blocks/notification-center/notification-center\";",
    "props": []
  },
  {
    "id": "hero",
    "title": "Hero",
    "description": "De opening van een pagina met één actie.",
    "kind": "block",
    "category": "Pagina",
    "whenToUse": "De opening van een pagina met één actie.",
    "whenNotToUse": "Zet hier geen tweede even zware knop.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/blocks/hero/hero.module.css",
      "registry/blocks/hero/hero.tsx"
    ],
    "usage": "import { HeroBlock } from \"@/registry/blocks/hero/hero\";",
    "props": []
  },
  {
    "id": "stats",
    "title": "Cijfers",
    "description": "Een rij kengetallen.",
    "kind": "block",
    "category": "Pagina",
    "whenToUse": "Een rij kengetallen.",
    "whenNotToUse": "Gebruik dit niet als enige inhoud van een pagina.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/blocks/stats/stats.module.css",
      "registry/blocks/stats/stats.tsx"
    ],
    "usage": "import { StatsBlock } from \"@/registry/blocks/stats/stats\";",
    "props": []
  },
  {
    "id": "empty-collection",
    "title": "Lege verzameling",
    "description": "Een lege lijst met een volgende stap.",
    "kind": "block",
    "category": "Pagina",
    "whenToUse": "Een lege lijst met een volgende stap.",
    "whenNotToUse": "Toon dit niet terwijl de lijst nog laadt.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/blocks/empty-collection/empty-collection.tsx"
    ],
    "usage": "import { EmptyCollection } from \"@/registry/blocks/empty-collection/empty-collection\";",
    "props": []
  },
  {
    "id": "dashboard",
    "title": "Overzicht",
    "description": "Cijfers, een diagram en recente projecten.",
    "kind": "screen",
    "category": "Product",
    "whenToUse": "Cijfers, een diagram en recente projecten.",
    "whenNotToUse": "Gebruik dit niet als instellingenpagina.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/screens/dashboard/dashboard.module.css",
      "registry/screens/dashboard/dashboard.tsx"
    ],
    "usage": "import { DashboardScreen } from \"@/registry/screens/dashboard/dashboard\";",
    "props": []
  },
  {
    "id": "settings",
    "title": "Instellingen",
    "description": "Werkruimte en facturen.",
    "kind": "screen",
    "category": "Product",
    "whenToUse": "Werkruimte en facturen.",
    "whenNotToUse": "Gebruik dit niet als startpagina.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/screens/settings/settings.module.css",
      "registry/screens/settings/settings.tsx"
    ],
    "usage": "import { SettingsScreen } from \"@/registry/screens/settings/settings\";",
    "props": []
  },
  {
    "id": "inbox",
    "title": "Inbox",
    "description": "Berichten lezen en wisselen.",
    "kind": "screen",
    "category": "Product",
    "whenToUse": "Berichten lezen en wisselen.",
    "whenNotToUse": "Gebruik dit niet voor een enkele melding.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/screens/inbox/inbox.module.css",
      "registry/screens/inbox/inbox.tsx"
    ],
    "usage": "import { InboxScreen } from \"@/registry/screens/inbox/inbox\";",
    "props": []
  },
  {
    "id": "contacts",
    "title": "Contacten",
    "description": "Mensen zoeken en bekijken.",
    "kind": "screen",
    "category": "Product",
    "whenToUse": "Mensen zoeken en bekijken.",
    "whenNotToUse": "Gebruik dit niet als ledenbeheer met rollen.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/screens/contacts/contacts.module.css",
      "registry/screens/contacts/contacts.tsx"
    ],
    "usage": "import { ContactsScreen } from \"@/registry/screens/contacts/contacts\";",
    "props": []
  },
  {
    "id": "agenda",
    "title": "Agenda",
    "description": "Een maand en de gebeurtenissen van een dag.",
    "kind": "screen",
    "category": "Product",
    "whenToUse": "Een maand en de gebeurtenissen van een dag.",
    "whenNotToUse": "Gebruik dit niet voor een enkele datumkeuze.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/screens/agenda/agenda.module.css",
      "registry/screens/agenda/agenda.tsx"
    ],
    "usage": "import { AgendaScreen } from \"@/registry/screens/agenda/agenda\";",
    "props": []
  },
  {
    "id": "board",
    "title": "Bord",
    "description": "Taken in kolommen.",
    "kind": "screen",
    "category": "Product",
    "whenToUse": "Taken in kolommen.",
    "whenNotToUse": "Gebruik een tabel als je rijen wilt vergelijken.",
    "dependencies": [],
    "registryDependencies": [
      "lumen-foundation"
    ],
    "files": [
      "registry/screens/board/board.module.css",
      "registry/screens/board/board.tsx"
    ],
    "usage": "import { BoardScreen } from \"@/registry/screens/board/board\";",
    "props": []
  }
];

export const foundationItem = {
  id: "lumen-foundation",
  title: "Basis",
  description: "Tokens voor kleur, letter, ruimte en beweging.",
  files: ["registry/foundation.css", "registry/motion-tokens.ts", "registry/lib/cx.ts", "registry/lib/use-reduced-motion.ts"],
};

export const componentCategories = [...new Set(catalog.filter((item) => item.kind === "component").map((item) => item.category))];

export function getItem(id: string) {
  return catalog.find((item) => item.id === id);
}

export function itemsByKind(kind: CatalogKind) {
  return catalog.filter((item) => item.kind === kind);
}

export function itemHref(item: CatalogItem) {
  const base = item.kind === "block" ? "blocks" : item.kind === "screen" ? "screens" : "components";
  return `/${base}/${item.id}`;
}

export function kindLabel(kind: CatalogKind) {
  if (kind === "block") return "Blokken";
  if (kind === "screen") return "Schermen";
  return "Componenten";
}

export const categories = componentCategories;
