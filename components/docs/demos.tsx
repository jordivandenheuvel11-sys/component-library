"use client";

import { useState } from "react";
import { Button } from "@/registry/components/button/button";
import { IconButton } from "@/registry/components/icon-button/icon-button";
import { ButtonGroup } from "@/registry/components/button-group/button-group";
import { SplitButton } from "@/registry/components/split-button/split-button";
import { CopyButton } from "@/registry/components/copy-button/copy-button";
import { HoldConfirm } from "@/registry/components/hold-confirm/hold-confirm";
import { Toggle } from "@/registry/components/toggle/toggle";
import { Input } from "@/registry/components/input/input";
import { Textarea } from "@/registry/components/textarea/textarea";
import { FormField } from "@/registry/components/form-field/form-field";
import { PasswordField } from "@/registry/components/password-field/password-field";
import { SearchField } from "@/registry/components/search-field/search-field";
import { NumberField } from "@/registry/components/number-field/number-field";
import { OtpInput } from "@/registry/components/otp-input/otp-input";
import { TagInput } from "@/registry/components/tag-input/tag-input";
import { MoneyInput } from "@/registry/components/money-input/money-input";
import { Select } from "@/registry/components/select/select";
import { Combobox } from "@/registry/components/combobox/combobox";
import { Checkbox } from "@/registry/components/checkbox/checkbox";
import { RadioGroup } from "@/registry/components/radio-group/radio-group";
import { Switch } from "@/registry/components/switch/switch";
import { Slider } from "@/registry/components/slider/slider";
import { Rating } from "@/registry/components/rating/rating";
import { Calendar } from "@/registry/components/calendar/calendar";
import { DatePicker } from "@/registry/components/date-picker/date-picker";
import { FileDropzone } from "@/registry/components/file-dropzone/file-dropzone";
import { Tabs } from "@/registry/components/tabs/tabs";
import { Breadcrumb } from "@/registry/components/breadcrumb/breadcrumb";
import { Pagination } from "@/registry/components/pagination/pagination";
import { Stepper } from "@/registry/components/stepper/stepper";
import { Accordion } from "@/registry/components/accordion/accordion";
import { Popover } from "@/registry/components/popover/popover";
import { Tooltip } from "@/registry/components/tooltip/tooltip";
import { DropdownMenu } from "@/registry/components/dropdown-menu/dropdown-menu";
import { Alert } from "@/registry/components/alert/alert";
import { ToastDemo } from "@/registry/components/toast/toast";
import { Progress } from "@/registry/components/progress/progress";
import { Skeleton } from "@/registry/components/skeleton/skeleton";
import { EmptyState } from "@/registry/components/empty-state/empty-state";
import { Spinner } from "@/registry/components/spinner/spinner";
import { Banner } from "@/registry/components/banner/banner";
import { Card } from "@/registry/components/card/card";
import { MetricCard } from "@/registry/components/metric-card/metric-card";
import { MediaCard } from "@/registry/components/media-card/media-card";
import { ProfileCard } from "@/registry/components/profile-card/profile-card";
import { ChoiceCard } from "@/registry/components/choice-card/choice-card";
import { Avatar } from "@/registry/components/avatar/avatar";
import { AvatarGroup } from "@/registry/components/avatar-group/avatar-group";
import { Badge } from "@/registry/components/badge/badge";
import { StatusDot } from "@/registry/components/status-dot/status-dot";
import { DataTable } from "@/registry/components/data-table/data-table";
import { BarChart } from "@/registry/components/bar-chart/bar-chart";
import { LineChart } from "@/registry/components/line-chart/line-chart";
import { Sparkline } from "@/registry/components/sparkline/sparkline";
import { Timeline } from "@/registry/components/timeline/timeline";
import { Kbd } from "@/registry/components/kbd/kbd";
import { Separator } from "@/registry/components/separator/separator";
import { CodeBlock } from "@/registry/components/code-block/code-block";
import { ThemeSwitch } from "@/registry/components/theme-switch/theme-switch";
import { LoginBlock } from "@/registry/blocks/login/login";
import { SignupBlock } from "@/registry/blocks/signup/signup";
import { SettingsForm } from "@/registry/blocks/settings-form/settings-form";
import { PageHeader } from "@/registry/blocks/page-header/page-header";
import { AppHeader } from "@/registry/blocks/app-header/app-header";
import { SiteFooter } from "@/registry/blocks/site-footer/site-footer";
import { FaqBlock } from "@/registry/blocks/faq/faq";
import { PricingBlock } from "@/registry/blocks/pricing/pricing";
import { CommandPaletteBlock } from "@/registry/blocks/command-palette/command-palette";
import { NotificationCenter } from "@/registry/blocks/notification-center/notification-center";
import { HeroBlock } from "@/registry/blocks/hero/hero";
import { StatsBlock } from "@/registry/blocks/stats/stats";
import { EmptyCollection } from "@/registry/blocks/empty-collection/empty-collection";
import { DashboardScreen } from "@/registry/screens/dashboard/dashboard";
import { SettingsScreen } from "@/registry/screens/settings/settings";
import { InboxScreen } from "@/registry/screens/inbox/inbox";
import { ContactsScreen } from "@/registry/screens/contacts/contacts";
import { AgendaScreen } from "@/registry/screens/agenda/agenda";
import { BoardScreen } from "@/registry/screens/board/board";
import { Dialog } from "@/registry/components/dialog/dialog";
import { Drawer } from "@/registry/components/drawer/drawer";
import { Sheet } from "@/registry/components/sheet/sheet";

function DialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Verwijder project</Button>
      <Dialog open={open} title="Project verwijderen" confirmLabel="Verwijder project" confirmVariant="danger" onClose={() => setOpen(false)}>
        Dit haalt het project uit de werkruimte. Je kunt dit niet terugdraaien.
      </Dialog>
    </>
  );
}

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>Open details</Button>
      <Drawer open={open} title="Projectdetails" onClose={() => setOpen(false)}>De haven krijgt een nieuwe boekingsflow.</Drawer>
    </>
  );
}

function SheetDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>Open blad</Button>
      <Sheet open={open} title="Filters" onClose={() => setOpen(false)} />
    </>
  );
}

export function Demo({ id }: { id: string }) {
  switch (id) {
    case "button": return <div className="demo-row"><Button>Bewaar wijzigingen</Button><Button variant="secondary">Annuleren</Button><Button variant="ghost">Meer</Button><Button variant="ink">Open bibliotheek</Button><Button variant="danger">Verwijder project</Button><Button loading>Bewaren</Button></div>;
    case "icon-button": return <IconButton label="Sluiten">×</IconButton>;
    case "button-group": return <ButtonGroup label="Weergave"><Button variant="secondary">Lijst</Button><Button variant="secondary">Bord</Button></ButtonGroup>;
    case "split-button": return <SplitButton label="Publiceer" options={["Plan in", "Bewaar concept"]} />;
    case "copy-button": return <CopyButton value="npx shadcn@latest add lumen" />;
    case "hold-confirm": return <HoldConfirm label="Houd vast om te verwijderen" />;
    case "toggle": return <Toggle label="Toon raster" />;
    case "input": return <Input placeholder="Naam van het project" aria-label="Naam van het project" />;
    case "textarea": return <Textarea placeholder="Korte toelichting" aria-label="Toelichting" />;
    case "form-field": return <FormField label="E-mail" hint="We gebruiken dit alleen voor de uitnodiging.">{({ id, describedBy }) => <Input id={id} aria-describedby={describedBy} type="email" />}</FormField>;
    case "password-field": return <PasswordField />;
    case "search-field": return <SearchField />;
    case "number-field": return <NumberField label="Aantal plekken" />;
    case "otp-input": return <OtpInput />;
    case "tag-input": return <TagInput />;
    case "money-input": return <MoneyInput />;
    case "select": return <Select label="Rol" options={["Ontwerp", "Product", "Onderzoek"]} />;
    case "combobox": return <Combobox label="Stad" options={["Amsterdam", "Rotterdam", "Utrecht", "Eindhoven"]} />;
    case "checkbox": return <Checkbox label="Stuur mij een samenvatting" defaultChecked />;
    case "radio-group": return <RadioGroup label="Zichtbaarheid" options={["Alleen ik", "Het team", "Iedereen met de link"]} />;
    case "switch": return <Switch label="Meldingen aan" defaultChecked />;
    case "slider": return <Slider label="Dichtheid" />;
    case "rating": return <Rating />;
    case "calendar": return <Calendar />;
    case "date-picker": return <DatePicker />;
    case "file-dropzone": return <FileDropzone />;
    case "tabs": return <Tabs items={[{ id: "a", label: "Overzicht", content: "Cijfers van deze week." }, { id: "b", label: "Activiteit", content: "Wat er vandaag gebeurde." }]} />;
    case "breadcrumb": return <Breadcrumb items={["Werkruimte", "Projecten", "Haven"]} />;
    case "pagination": return <Pagination />;
    case "stepper": return <Stepper />;
    case "accordion": return <Accordion items={[{ title: "Blijft de code van mij?", body: "Ja. Je kopieert de bron en past hem aan." }, { title: "Werkt dit zonder Tailwind?", body: "Ja. De stukken gebruiken CSS-modules." }]} />;
    case "dialog": return <DialogDemo />;
    case "drawer": return <DrawerDemo />;
    case "sheet": return <SheetDemo />;
    case "popover": return <Popover label="Toon uitleg">De datum geldt voor de hele werkruimte.</Popover>;
    case "tooltip": return <Tooltip label="Kopieer de link">Link</Tooltip>;
    case "dropdown-menu": return <DropdownMenu label="Acties" items={["Hernoemen", "Dupliceren", "Archiveren"]} />;
    case "alert": return <Alert title="Concept opgeslagen">Je kunt later verdergaan.</Alert>;
    case "toast": return <ToastDemo />;
    case "progress": return <Progress label="Importeren" value={64} />;
    case "skeleton": return <Skeleton />;
    case "empty-state": return <EmptyState title="Nog geen projecten" body="Maak een project om te beginnen." action="Maak project" />;
    case "spinner": return <Spinner />;
    case "banner": return <Banner>De bibliotheek is bijgewerkt.</Banner>;
    case "card": return <Card title="Haven Noord">Nieuwe boekingsflow en kamerpagina’s.</Card>;
    case "metric-card": return <MetricCard label="Open taken" value="14" hint="3 verlopen vandaag" />;
    case "media-card": return <MediaCard title="Atelier Lijn" meta="Bijgewerkt op 8 september" />;
    case "profile-card": return <ProfileCard name="Noor Bakker" role="Ontwerp" />;
    case "choice-card": return <ChoiceCard options={[{ title: "Alleen ik", body: "Niemand anders ziet dit project." }, { title: "Het team", body: "Iedereen in de werkruimte kan meekijken." }]} />;
    case "avatar": return <Avatar name="Noor Bakker" />;
    case "avatar-group": return <AvatarGroup names={["Noor Bakker", "Samir El Idrissi", "Lotte Visser", "Milan de Groot", "Eva Smit"]} />;
    case "badge": return <Badge tone="accent">Live</Badge>;
    case "status-dot": return <StatusDot label="In behandeling" tone="live" />;
    case "data-table": return <DataTable />;
    case "bar-chart": return <BarChart />;
    case "line-chart": return <LineChart />;
    case "sparkline": return <Sparkline />;
    case "timeline": return <Timeline />;
    case "kbd": return <Kbd>⌘K</Kbd>;
    case "separator": return <div style={{ width: 240 }}><Separator /></div>;
    case "code-block": return <CodeBlock code={"export function hello() {\n  return \"lumen\";\n}"} />;
    case "theme-switch": return <ThemeSwitch theme="light" onThemeChange={() => undefined} />;
    case "login": return <LoginBlock />;
    case "signup": return <SignupBlock />;
    case "settings-form": return <SettingsForm />;
    case "page-header": return <PageHeader title="Projecten" action="Nieuw project" />;
    case "app-header": return <AppHeader />;
    case "site-footer": return <SiteFooter />;
    case "faq": return <FaqBlock />;
    case "pricing": return <PricingBlock />;
    case "command-palette": return <CommandPaletteBlock />;
    case "notification-center": return <NotificationCenter />;
    case "hero": return <HeroBlock />;
    case "stats": return <StatsBlock />;
    case "empty-collection": return <EmptyCollection />;
    case "dashboard": return <DashboardScreen />;
    case "settings": return <SettingsScreen />;
    case "inbox": return <InboxScreen />;
    case "contacts": return <ContactsScreen />;
    case "agenda": return <AgendaScreen />;
    case "board": return <BoardScreen />;
    default: return <p>Geen voorbeeld.</p>;
  }
}
