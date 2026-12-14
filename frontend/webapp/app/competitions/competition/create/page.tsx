"use client";

import {
  Button,
  ButtonGroup,
  Description,
  Input,
  Label,
  ListBox,
  Modal,
  Select,
  Switch,
  Tabs,
  TextArea,
  TextField,
} from "@heroui/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AppHeader } from "../../../components/AppHeader";
import {
  Eye,
  EyeOff,
  Trash,
  CirclePlus,
  Share,
  Copy,
  FileUp,
  CircleX,
  Send,
  Users,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

type StepKey =
  | "details"
  | "welcome"
  | "chat"
  | "scoring"
  | "prizes"
  | "members";

type Step = { key: StepKey; label: string; heading: string };

/** Canonical step order. Feature steps only appear while their toggle is on. */
const steps: Step[] = [
  { key: "details", label: "Details", heading: "Basic details" },
  { key: "welcome", label: "Welcome", heading: "Welcome message" },
  { key: "chat", label: "Chat", heading: "Chat settings" },
  { key: "scoring", label: "Scoring", heading: "Custom scores" },
  { key: "prizes", label: "Prizes", heading: "Prizes" },
  { key: "members", label: "Members", heading: "Members" },
];
const rounds = Array.from({ length: 25 }, (_, i) => `Round ${i}`);
const jokerRounds = [
  ...rounds.slice(1),
  "Qualifying Final",
  "Semi-finals",
  "Preliminary finals",
  "Grand final",
];
const placements = ["First place", "Second", "Third", "Wooden spoon"];

type Prize = {
  name: string;
  round: string;
  placement: string;
  description: string;
  terms: string;
  photo: string;
};
type Draft = {
  name: string;
  code: string;
  start: string;
  end: string;
  photo: string;
  visibility: string;
  forgot: string;
  midSeason: string;
  invitations: boolean;
  autoTip: boolean;
  welcomeEnabled: boolean;
  chatEnabled: boolean;
  scoringEnabled: boolean;
  prizesEnabled: boolean;
  welcome: string;
  topComments: boolean;
  rulesEnabled: boolean;
  rules: string;
  offensiveLanguage: boolean;
  correctBonus: boolean;
  bonusPoints: string;
  jokerEnabled: boolean;
  jokerRounds: string[];
  prizes: Prize[];
  emails: string[];
};
const emptyPrize = (): Prize => ({
  name: "",
  round: "",
  placement: "",
  description: "",
  terms: "",
  photo: "",
});
const initial: Draft = {
  name: "",
  code: "",
  start: "",
  end: "",
  photo: "",
  visibility: "Public",
  forgot: "",
  midSeason: "",
  invitations: false,
  autoTip: false,
  welcomeEnabled: false,
  chatEnabled: false,
  scoringEnabled: false,
  prizesEnabled: false,
  welcome: "",
  topComments: false,
  rulesEnabled: false,
  rules: "",
  offensiveLanguage: false,
  correctBonus: false,
  bonusPoints: "2 points",
  jokerEnabled: false,
  jokerRounds: [],
  prizes: [],
  emails: [],
};

function DetailsPicker({
  label,
  value,
  choices,
  onChange,
  placeholder,
  required = false,
  hideLabel = false,
}: {
  label: string;
  value: string;
  choices: string[];
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  hideLabel?: boolean;
}) {
  return (
    <Select
      className="min-w-0 w-full"
      value={value || null}
      placeholder={placeholder ?? "Select"}
      onChange={(key) => onChange(String(key ?? ""))}
    >
      <Label className={hideLabel ? "sr-only" : "mb-2 text-sm font-semibold"}>
        {label}
        {required && (
          <span className="ml-1 text-danger" aria-label="required">
            *
          </span>
        )}
      </Label>
      <Select.Trigger className="rounded-xl bg-surface-secondary px-3 text-sm">
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          {choices.map((choice) => (
            <ListBox.Item key={choice} id={choice} textValue={choice}>
              {choice}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}

function DetailsToggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <Switch isSelected={checked} onChange={onChange} className="w-full">
      <Switch.Content className="flex w-full items-center gap-4 py-1">
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Label className="text-sm text-foreground">{label}</Label>
      </Switch.Content>
    </Switch>
  );
}

function ChatToggle({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div>
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-1 text-sm leading-5 text-muted">{description}</p>
      <Switch
        isSelected={checked}
        onChange={onChange}
        aria-label={`Enable ${title.toLowerCase()}`}
        className="mt-3 w-full"
      >
        <Switch.Content className="flex items-center gap-4">
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          <Label className="text-sm text-foreground">Enable</Label>
        </Switch.Content>
      </Switch>
    </div>
  );
}

function DetailsPhoto({
  label = "Competition photo",
  value,
  onChange,
  onFile,
}: {
  label?: string;
  value: string;
  onChange: (url: string) => void;
  onFile: (file: File) => string;
}) {
  const [error, setError] = useState("");
  return (
    <div>
      <h3 className="mb-2 text-sm font-semibold">{label}</h3>
      {value && (
        <Image
          unoptimized
          src={value}
          width={72}
          height={72}
          alt={`${label} preview`}
          className="mb-2 size-[72px] rounded-xl object-cover"
        />
      )}
      <label className="flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-border-secondary text-sm font-medium text-accent focus-within:outline-2 focus-within:outline-accent">
        <FileUp className="size-5" />
        {value ? "Change photo" : "Upload photo"}
        <input
          type="file"
          accept="image/gif,image/jpeg,image/png"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            if (!["image/gif", "image/jpeg", "image/png"].includes(file.type)) {
              setError("Choose a GIF, JPEG, JPG or PNG file.");
              return;
            }
            setError("");
            onChange(onFile(file));
          }}
        />
      </label>
      {value && (
        <Button size="sm" variant="tertiary" onPress={() => onChange("")}>
          Remove photo
        </Button>
      )}
      <p className="mt-2 text-xs leading-4 text-muted">
        Supported formats are GIF, JPEG, JPG and PNG.
      </p>
      <p className="text-xs leading-4 text-muted">
        Optimal size is 100 x 100 pixels. Images are subject to approval.
      </p>
      {error && (
        <p role="alert" className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export default function CreateCompetition() {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(initial);
  const [stepKey, setStepKey] = useState<StepKey>("details");
  const [error, setError] = useState("");
  const [discardOpen, setDiscardOpen] = useState(false);
  const [prizeIndex, setPrizeIndex] = useState<number | null>(null);
  const [prize, setPrize] = useState<Prize>(emptyPrize());
  const [emailInput, setEmailInput] = useState("");
  const [emailEntryOpen, setEmailEntryOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [notice, setNotice] = useState("");
  const [complete, setComplete] = useState(false);
  const imageUrls = useRef<string[]>([]);
  const previewFile = (file: File) => {
    const url = URL.createObjectURL(file);
    imageUrls.current.push(url);
    return url;
  };
  const update = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((old) => ({ ...old, [key]: value }));
    setError("");
  };

  const isStepVisible = (key: StepKey) => {
    switch (key) {
      case "welcome":
        return draft.welcomeEnabled;
      case "chat":
        return draft.chatEnabled;
      case "scoring":
        return draft.scoringEnabled;
      case "prizes":
        return draft.prizesEnabled;
      default:
        return true;
    }
  };
  const visibleSteps = steps.filter((item) => isStepVisible(item.key));
  const currentStep =
    visibleSteps.find((item) => item.key === stepKey) ?? visibleSteps[0];
  useEffect(
    () => () => {
      imageUrls.current.forEach((url) => URL.revokeObjectURL(url));
    },
    [],
  );

  const go = (key: StepKey) => {
    setStepKey(key);
    setError("");
    setPrizeIndex(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const next = () => {
    if (currentStep.key === "members") {
      setComplete(true);
      return;
    }
    const index = visibleSteps.findIndex(
      (item) => item.key === currentStep.key,
    );
    go(visibleSteps[index + 1].key);
  };
  const previous = () => {
    if (prizeIndex !== null) {
      setPrizeIndex(null);
      setError("");
      return;
    }
    const index = visibleSteps.findIndex(
      (item) => item.key === currentStep.key,
    );
    if (index <= 0) {
      setDiscardOpen(true);
      return;
    }
    go(visibleSteps[index - 1].key);
  };
  const savePrize = () => {
    update(
      "prizes",
      prizeIndex === draft.prizes.length
        ? [...draft.prizes, prize]
        : draft.prizes.map((item, i) => (i === prizeIndex ? prize : item)),
    );
    setPrizeIndex(null);
    setPrize(emptyPrize());
    setError("");
  };
  const addEmail = () => {
    const email = emailInput.trim();
    if (!email) return;
    update("emails", [...draft.emails, email]);
    setEmailInput("");
    setEmailEntryOpen(false);
  };
  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setNotice(`${label} copied (demo only).`);
    } catch {
      setNotice("Copy is unavailable in this browser.");
    }
  };
  const demoLink = "https://mberx.com/join/DEMO24";
  const demoPin = "DEMO24";

  return (
    <main className="relative mx-auto min-h-dvh w-full max-w-sm overflow-hidden bg-background text-foreground">
      <AppHeader
        initials="JD"
        left={
          <Link
            href="/competitions"
            aria-label="Back to home"
            className="grid size-9 place-items-center rounded-3xl bg-default"
          >
            <ArrowLeft className="text-accent" />
          </Link>
        }
      />
      <div className="mx-auto min-h-full w-full max-w-md px-6 pb-16 pt-6 bg-background">
        <div></div>

        {complete ? (
          <section
            aria-live="polite"
            className="mx-auto max-w-xl py-16 text-center"
          >
            <h1 className="text-3xl font-bold">Competition preview saved</h1>
            <p className="mt-4 text-muted">
              This is a local prototype. No competition was created, no emails
              were sent and nothing is saved after leaving this page.
            </p>
            <Button
              className="mt-8"
              onPress={() => {
                setComplete(false);
                go("details");
              }}
            >
              Review competition
            </Button>
          </section>
        ) : (
          <>
            <div className="pt-0">
              <h1 className="text-sm font-bold tracking-widest text-foreground m-0 p-0">
                CREATE A COMPETITION
              </h1>
            </div>
            <div className="sticky top-0 z-20 bg-background pt-3">
              <p className="mt-2 text-sm text-muted">
                Step{" "}
                {visibleSteps.findIndex(
                  (item) => item.key === currentStep.key,
                ) + 1}{" "}
                of {visibleSteps.length}
              </p>
              <Tabs
                aria-label="Competition setup steps"
                className="-mx-4 mt-5 px-4 sm:-mx-6 sm:px-6"
                selectedKey={currentStep.key}
                variant="secondary"
                onSelectionChange={(key) => go(key as StepKey)}
              >
                <Tabs.ListContainer>
                  <Tabs.List>
                    {visibleSteps.map((item) => (
                      <Tabs.Tab id={item.key} key={item.key}>
                        {item.label}
                        <Tabs.Indicator />
                      </Tabs.Tab>
                    ))}
                  </Tabs.List>
                </Tabs.ListContainer>
              </Tabs>
            </div>

            <section
              className={`min-w-0 ${currentStep.key === "members" || currentStep.key === "details" || currentStep.key === "welcome" || currentStep.key === "chat" || currentStep.key === "scoring" || currentStep.key === "prizes" ? "pt-4 pb-7" : "py-7"}`}
              aria-labelledby="step-title"
            >
              <h2
                id="step-title"
                className={
                  currentStep.key === "members" ||
                  currentStep.key === "details" ||
                  currentStep.key === "chat" ||
                  currentStep.key === "scoring" ||
                  (currentStep.key === "prizes" && prizeIndex === null)
                    ? "sr-only"
                    : currentStep.key === "welcome" ||
                        currentStep.key === "prizes"
                      ? "mb-4 text-base font-semibold"
                      : "mb-7 text-2xl font-bold"
                }
              >
                {prizeIndex !== null
                  ? prizeIndex === draft.prizes.length
                    ? "Add prize"
                    : "Edit prize"
                  : currentStep.heading}
              </h2>
              <div className="flex min-w-0 flex-col gap-6">
                {currentStep.key === "details" && (
                  <>
                    <TextField
                      value={draft.name}
                      onChange={(v) => update("name", v)}
                      className="min-w-0 w-full"
                    >
                      <Label className="mb-2 text-sm font-semibold">Name</Label>
                      <Input
                        maxLength={80}
                        placeholder="Enter a competition name"
                        className="rounded-xl bg-surface-secondary px-3 text-sm"
                      />
                    </TextField>
                    <DetailsPicker
                      label="Sports code"
                      value={draft.code}
                      onChange={(v) => update("code", v)}
                      placeholder="---Select---"
                      required
                      choices={[
                        "Australian Football League",
                        "National Rugby League",
                      ]}
                    />
                    <div>
                      <div className="grid min-w-0 grid-cols-2 gap-3">
                        <DetailsPicker
                          label="Start round"
                          value={draft.start}
                          onChange={(v) => update("start", v)}
                          choices={rounds}
                          placeholder="--Select--"
                          required
                        />
                        <DetailsPicker
                          label="End round"
                          value={draft.end}
                          onChange={(v) => update("end", v)}
                          choices={rounds}
                          placeholder="--Select--"
                          required
                        />
                      </div>
                      <p className="mt-2 text-xs text-muted">
                        Only matches in these rounds count towards the ladder.
                      </p>
                    </div>
                    <DetailsPhoto
                      value={draft.photo}
                      onChange={(v) => update("photo", v)}
                      onFile={previewFile}
                    />
                    <fieldset>
                      <legend className="text-sm font-semibold">
                        Visibility
                      </legend>
                      <p className="mt-1 mb-3 text-sm text-muted">
                        Private comps are only accessible by invitation.
                      </p>
                      <ButtonGroup fullWidth>
                        {["Public", "Private"].map((option) => (
                          <Button
                            key={option}
                            size="sm"
                            className={`h-9 text-sm ${draft.visibility === option ? "bg-accent text-accent-foreground" : "bg-surface-tertiary text-accent"}`}
                            variant={
                              draft.visibility === option
                                ? "primary"
                                : "secondary"
                            }
                            onPress={() => update("visibility", option)}
                            aria-pressed={draft.visibility === option}
                          >
                            {option === "Public" ? <Eye /> : <EyeOff />}
                            {option}
                          </Button>
                        ))}
                      </ButtonGroup>
                    </fieldset>
                    <div>
                      <h3 className="text-sm font-semibold">
                        Forgot to tip rule
                      </h3>
                      <p className="mt-1 mb-2 text-sm text-muted">
                        Users who forget to tip are given:
                      </p>
                      <DetailsPicker
                        label="Forgot to tip rule"
                        hideLabel
                        placeholder={`--Select--`}
                        value={draft.forgot}
                        choices={["Away teams", "Zero points"]}
                        onChange={(v) => update("forgot", v)}
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold">
                        Mid season start rule
                      </h3>
                      <p className="mt-1 mb-2 text-sm text-muted">
                        Past games for users who have joined the competition mid
                        season are given:
                      </p>
                      <DetailsPicker
                        label="Mid season start rule"
                        hideLabel
                        placeholder="---Select---"
                        value={draft.midSeason}
                        choices={["Away teams"]}
                        onChange={(v) => update("midSeason", v)}
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold">Invitations</h3>
                      <p className="mt-1 mb-2 text-sm text-muted">
                        Allow members to invite other members.
                      </p>
                      <DetailsToggle
                        label="Enable"
                        checked={draft.invitations}
                        onChange={(v) => update("invitations", v)}
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold">Features</h3>
                      <p className="mt-1 mb-2 text-sm text-muted">
                        Choose what your members can use.
                      </p>
                      <div className="flex flex-col gap-2">
                        <DetailsToggle
                          label="Allow users to auto-tip"
                          checked={draft.autoTip}
                          onChange={(v) => update("autoTip", v)}
                        />
                        <DetailsToggle
                          label="Welcome message"
                          checked={draft.welcomeEnabled}
                          onChange={(v) => update("welcomeEnabled", v)}
                        />
                        <DetailsToggle
                          label="Chat"
                          checked={draft.chatEnabled}
                          onChange={(v) => update("chatEnabled", v)}
                        />
                        <DetailsToggle
                          label="Custom Scoring"
                          checked={draft.scoringEnabled}
                          onChange={(v) => update("scoringEnabled", v)}
                        />
                        <DetailsToggle
                          label="Prizes"
                          checked={draft.prizesEnabled}
                          onChange={(v) => update("prizesEnabled", v)}
                        />
                      </div>
                    </div>
                  </>
                )}

                {currentStep.key === "welcome" && (
                  <TextField
                    value={draft.welcome}
                    onChange={(v) => update("welcome", v)}
                    className="min-w-0 w-full"
                  >
                    <Label className="mb-1 text-sm font-semibold">
                      Enter a welcome message for the competition
                    </Label>
                    <TextArea
                      rows={5}
                      maxLength={500}
                      placeholder="Enter a captivating welcome message."
                    />
                    <Description className="mt-1 text-xs text-muted">
                      Characters: {draft.welcome.length}/500
                    </Description>
                  </TextField>
                )}

                {currentStep.key === "chat" && (
                  <>
                    <ChatToggle
                      title="Top comments"
                      description="Display a message board of pinned and engaging messages."
                      checked={draft.topComments}
                      onChange={(v) => update("topComments", v)}
                    />
                    <div>
                      <ChatToggle
                        title="Rules"
                        description="Display a description of rules chat should adhere to."
                        checked={draft.rulesEnabled}
                        onChange={(v) => update("rulesEnabled", v)}
                      />
                      {draft.rulesEnabled && (
                        <TextField
                          value={draft.rules}
                          onChange={(v) => update("rules", v)}
                          className="mt-4 min-w-0 w-full"
                        >
                          <Label className="mb-1 text-sm font-semibold">
                            Describe the rules
                          </Label>
                          <TextArea
                            rows={8}
                            maxLength={1000}
                            placeholder={""}
                            className="min-h-[180px] w-full rounded-xl bg-surface-secondary px-3 py-2 text-sm leading-5 placeholder:text-muted"
                          />
                          <Description className="mt-1 text-xs text-muted">
                            Characters: {draft.rules.length}/1000
                          </Description>
                        </TextField>
                      )}
                    </div>
                    <ChatToggle
                      title="Offensive language"
                      description="Hide offensive language from chat and top comments."
                      checked={draft.offensiveLanguage}
                      onChange={(v) => update("offensiveLanguage", v)}
                    />
                  </>
                )}

                {currentStep.key === "scoring" && (
                  <>
                    <div>
                      <h3 className="text-base font-semibold">Correct bonus</h3>
                      <p className="mt-1 text-sm leading-5 text-muted">
                        Members who tip all matches correct in a round receive a
                        bonus point(s).
                      </p>
                      <div className="mt-3">
                        <DetailsToggle
                          label="Enable"
                          checked={draft.correctBonus}
                          onChange={(v) => update("correctBonus", v)}
                        />
                      </div>
                      {draft.correctBonus && (
                        <div className="mt-2">
                          <DetailsPicker
                            label="Bonus points"
                            hideLabel
                            value={draft.bonusPoints}
                            choices={["2 points"]}
                            onChange={(v) => update("bonusPoints", v)}
                          />
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold">Joker rounds</h3>
                      <p className="mt-1 text-sm leading-5 text-muted">
                        Scores are doubled in Joker rounds.
                      </p>
                      <div className="mt-3">
                        <DetailsToggle
                          label="Enable"
                          checked={draft.jokerEnabled}
                          onChange={(v) => update("jokerEnabled", v)}
                        />
                      </div>
                      {draft.jokerEnabled && (
                        <div className="mt-2 flex flex-col gap-2">
                          {draft.jokerRounds.map((round, i) => (
                            <div key={i} className="relative min-w-0">
                              <Select
                                className="min-w-0 w-full"
                                value={round || null}
                                placeholder="---Select round---"
                                onChange={(key) =>
                                  update(
                                    "jokerRounds",
                                    draft.jokerRounds.map((item, n) =>
                                      n === i ? String(key ?? "") : item,
                                    ),
                                  )
                                }
                              >
                                <Label className="sr-only">
                                  Joker round {i + 1}
                                </Label>
                                <Select.Trigger
                                  className={`rounded-xl bg-surface-secondary px-3 text-sm ${round ? "pr-10" : ""}`}
                                >
                                  <Select.Value />
                                </Select.Trigger>
                                <Select.Popover>
                                  <ListBox>
                                    {jokerRounds.map((choice) => (
                                      <ListBox.Item
                                        key={choice}
                                        id={choice}
                                        textValue={choice}
                                      >
                                        {choice}
                                        <ListBox.ItemIndicator />
                                      </ListBox.Item>
                                    ))}
                                  </ListBox>
                                </Select.Popover>
                              </Select>
                              {round && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  isIconOnly
                                  aria-label={`Remove ${round}`}
                                  className="absolute right-1 top-0 size-9 min-w-9"
                                  onPress={() =>
                                    update(
                                      "jokerRounds",
                                      draft.jokerRounds.filter(
                                        (_, n) => n !== i,
                                      ),
                                    )
                                  }
                                >
                                  <Trash />
                                </Button>
                              )}
                            </div>
                          ))}
                          <Button
                            size="sm"
                            variant="secondary"
                            className="h-9 w-full rounded-full text-accent"
                            onPress={() =>
                              update("jokerRounds", [...draft.jokerRounds, ""])
                            }
                          >
                            <CirclePlus /> Add Joker Round
                          </Button>
                        </div>
                      )}
                    </div>
                  </>
                )}

                {currentStep.key === "prizes" &&
                  (prizeIndex !== null ? (
                    <>
                      <TextField
                        value={prize.name}
                        onChange={(v) => setPrize({ ...prize, name: v })}
                        className="min-w-0 w-full"
                      >
                        <Label className="mb-2 text-sm font-semibold">
                          Name
                        </Label>
                        <Input
                          placeholder=""
                          className="rounded-xl bg-surface-secondary px-3 text-sm"
                        />
                      </TextField>
                      <DetailsPicker
                        label="Round Awarded"
                        required
                        value={prize.round}
                        choices={jokerRounds}
                        onChange={(v) => setPrize({ ...prize, round: v })}
                      />
                      <DetailsPicker
                        label="Placement Awarded"
                        required
                        value={prize.placement}
                        choices={placements}
                        onChange={(v) => setPrize({ ...prize, placement: v })}
                      />
                      <DetailsPhoto
                        label="Photo"
                        value={prize.photo}
                        onChange={(v) => setPrize({ ...prize, photo: v })}
                        onFile={previewFile}
                      />
                      <TextField
                        value={prize.description}
                        onChange={(v) => setPrize({ ...prize, description: v })}
                        className="min-w-0 w-full"
                      >
                        <Label className="mb-1 text-sm font-semibold">
                          Description{" "}
                          <span className="text-danger" aria-label="required">
                            *
                          </span>
                        </Label>
                        <TextArea
                          rows={6}
                          maxLength={1000}
                          placeholder={""}
                          className="min-h-[132px] w-full rounded-xl bg-surface-secondary px-3 py-2 text-sm leading-5 placeholder:text-muted"
                        />
                        <Description className="mt-1 text-xs text-muted">
                          Characters: {prize.description.length}/1000
                        </Description>
                      </TextField>
                      <TextField
                        value={prize.terms}
                        onChange={(v) => setPrize({ ...prize, terms: v })}
                        className="min-w-0 w-full"
                      >
                        <Label className="mb-1 text-sm font-semibold">
                          Terms &amp; Conditions
                        </Label>
                        <TextArea
                          rows={6}
                          maxLength={5000}
                          className="min-h-[132px] w-full rounded-xl bg-surface-secondary px-3 py-2 text-sm leading-5 placeholder:text-muted"
                        />
                        <Description className="mt-1 text-xs text-muted">
                          Characters: {prize.terms.length}/5000
                        </Description>
                      </TextField>
                      {prizeIndex < draft.prizes.length && (
                        <Button
                          variant="danger-soft"
                          className="self-start"
                          onPress={() => {
                            update(
                              "prizes",
                              draft.prizes.filter((_, i) => i !== prizeIndex),
                            );
                            setPrizeIndex(null);
                            setPrize(emptyPrize());
                          }}
                          fullWidth
                        >
                          Remove prize
                        </Button>
                      )}
                    </>
                  ) : (
                    <div className="flex flex-col gap-2">
                      {draft.prizes.map((item, i) => (
                        <Button
                          key={i}
                          variant="secondary"
                          className="flex h-[68px] w-full items-center justify-between rounded-2xl bg-surface-secondary px-4 text-left"
                          onPress={() => {
                            setPrize({ ...item });
                            setPrizeIndex(i);
                          }}
                        >
                          <span className="flex min-w-0 flex-col items-start gap-0.5">
                            <span className="max-w-full truncate text-sm font-semibold text-foreground">
                              {item.name}
                            </span>
                            <span className="text-xs text-muted">
                              {item.round}
                            </span>
                          </span>
                          <ChevronRight />
                        </Button>
                      ))}
                      <Button
                        size="sm"
                        variant="secondary"
                        className="mt-3 h-9 w-full rounded-full text-accent"
                        onPress={() => {
                          setPrize(emptyPrize());
                          setPrizeIndex(draft.prizes.length);
                        }}
                      >
                        <CirclePlus /> Add prize
                      </Button>
                    </div>
                  ))}

                {currentStep.key === "members" && (
                  <div className="flex min-w-0 flex-col gap-5">
                    <div>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <h3 className="font-semibold">Email recipients</h3>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="h-8 rounded-full px-3 text-accent"
                          onPress={() => {
                            if (emailInput.trim()) addEmail();
                            else setEmailEntryOpen(true);
                          }}
                        >
                          <CirclePlus /> Add
                        </Button>
                      </div>
                      <div className="flex flex-col gap-2">
                        {draft.emails.map((email, index) => (
                          <div
                            className="flex h-9 min-w-0 items-center justify-between gap-2 rounded-xl bg-surface-secondary pl-3 pr-1"
                            key={`${email}-${index}`}
                          >
                            <span className="min-w-0 truncate text-sm">
                              {email}
                            </span>
                            <Button
                              size="sm"
                              variant="ghost"
                              isIconOnly
                              aria-label={`Remove ${email}`}
                              className="size-8 min-w-8 text-danger"
                              onPress={() =>
                                update(
                                  "emails",
                                  draft.emails.filter((_, n) => n !== index),
                                )
                              }
                            >
                              <Trash />
                            </Button>
                          </div>
                        ))}
                        <div className="min-w-0 w-full">
                          <TextField
                            value={emailInput}
                            onChange={setEmailInput}
                            className="min-w-0 w-full"
                          >
                            <Label className="sr-only">Email address</Label>
                            <div className="flex min-w-0 items-center gap-2">
                              <Input
                                id="member-email"
                                type="email"
                                onFocus={() => setEmailEntryOpen(true)}
                                onKeyDown={(event) => {
                                  if (event.key === "Enter") {
                                    event.preventDefault();
                                    addEmail();
                                  }
                                }}
                                placeholder="name@emailaddress.com"
                                className="min-w-0 flex-1 rounded-xl"
                              />
                              {emailEntryOpen && emailInput.trim() && (
                                <button
                                  type="button"
                                  onClick={addEmail}
                                  className="shrink-0 text-sm font-semibold text-accent focus-visible:outline-2 focus-visible:outline-accent"
                                >
                                  Add
                                </button>
                              )}
                            </div>
                          </TextField>
                        </div>
                        <Button
                          size="sm"
                          className="h-9 w-full rounded-full bg-accent text-accent-foreground"
                          onPress={() => {
                            setSent(draft.emails.length > 0);
                            setNotice(
                              draft.emails.length
                                ? ""
                                : "Add an email recipient first. No emails were sent.",
                            );
                          }}
                        >
                          <Send /> Send
                        </Button>
                        {sent && draft.emails.length > 0 && (
                          <p role="status" className="text-xs text-muted">
                            No emails were sent. This is a local preview.
                          </p>
                        )}
                      </div>
                    </div>
                    <div>
                      <h3 className="mb-2 font-semibold">Invitation link</h3>
                      <p
                        title={demoLink}
                        aria-label={`Demo invitation link, not active: ${demoLink}`}
                        className="flex h-12 min-w-0 items-center overflow-hidden text-ellipsis whitespace-nowrap rounded-xl bg-surface-secondary px-3 text-sm text-foreground"
                      >
                        <span className="truncate">{demoLink}</span>
                      </p>
                      <div className="mt-2 grid grid-cols-2 gap-4">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-9 w-full rounded-full border-surface-tertiary text-accent"
                          onPress={() => {
                            if (navigator.share) {
                              navigator
                                .share({
                                  title: "Competition demo",
                                  text: `${demoLink} (demo only — not active)`,
                                })
                                .catch(() => {});
                            } else
                              setNotice(
                                "Share is unavailable in this browser. No real invitation exists.",
                              );
                          }}
                        >
                          <Share /> Share
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="h-9 w-full rounded-full text-accent"
                          onPress={() => copy(demoLink, "Demo link")}
                        >
                          <Copy /> Copy link
                        </Button>
                      </div>
                    </div>
                    <div>
                      <h3 className="mb-2 font-semibold">Invitation PIN</h3>
                      <div
                        aria-label={`Demo PIN, not active: ${demoPin}`}
                        className="grid grid-cols-6 gap-1.5"
                      >
                        {demoPin.split("").map((character, index) => (
                          <span
                            aria-hidden="true"
                            key={index}
                            className="flex h-12 min-w-0 items-center justify-center rounded-xl bg-surface-secondary text-sm"
                          >
                            {character}
                          </span>
                        ))}
                      </div>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="mt-2 h-9 w-full rounded-full text-accent"
                        onPress={() => copy(demoPin, "Demo PIN")}
                      >
                        <Copy /> Copy PIN
                      </Button>
                    </div>
                    <div className="hidden">
                      <h3 className="mb-3 flex items-center gap-2 font-semibold">
                        Members{" "}
                        <span className="rounded-full bg-accent-soft px-1.5 text-xs text-accent">
                          0
                        </span>
                      </h3>
                      <div className="flex h-[180px] flex-col items-center justify-center rounded-2xl bg-surface-secondary px-4 text-center">
                        <Users />
                        <p className="text-sm font-medium">No members yet</p>
                        <p className="mt-2 text-xs text-muted">
                          Share the invite link or PIN to add members.
                        </p>
                      </div>
                    </div>
                    {notice && (
                      <p role="status" className="text-xs text-muted">
                        {notice}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </section>
            {error && (
              <p
                role="alert"
                className="mb-4 rounded-lg bg-danger-soft p-3 text-sm text-danger-soft-foreground"
              >
                {error}
              </p>
            )}
            <footer className="fixed inset-x-0 bottom-0 z-30">
              <div
                className={`mx-auto flex w-full max-w-sm items-center justify-between bg-background px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 ${currentStep.key === "members" ? "gap-4" : "gap-3 border-t border-separator"}`}
              >
                <Button
                  variant="secondary"
                  className={
                    currentStep.key === "members"
                      ? "h-9 flex-1 rounded-full text-accent"
                      : undefined
                  }
                  onPress={previous}
                  fullWidth
                >
                  {prizeIndex !== null
                    ? "Cancel"
                    : visibleSteps.length === 1 ||
                        currentStep.key === visibleSteps[0].key
                      ? "Cancel"
                      : "Previous"}
                </Button>
                <Button
                  className={
                    currentStep.key === "members"
                      ? "h-9 flex-1 rounded-full bg-accent text-accent-foreground"
                      : undefined
                  }
                  onPress={prizeIndex !== null ? savePrize : next}
                  fullWidth
                >
                  {prizeIndex !== null
                    ? "Save prize"
                    : currentStep.key === "members"
                      ? "Save"
                      : "Continue"}
                </Button>
              </div>
            </footer>
          </>
        )}
      </div>
      <Modal.Backdrop isOpen={discardOpen} onOpenChange={setDiscardOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Discard changes?</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <p>Your competition setup will be lost.</p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onPress={() => setDiscardOpen(false)}>
                Keep editing
              </Button>
              <Button
                variant="danger"
                onPress={() => router.push("/competitions")}
              >
                Discard changes
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </main>
  );
}
