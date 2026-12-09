"use client";

import Link from "next/link";
import { Avatar, Button } from "@heroui/react";
import { AppHeader } from "../components/app-header";
import { ChatBox } from "./components/ChatBox";
import { CompTabs } from "./components/CompTabs";
import { CompIcon, compImage } from "./competition-assets";
import { Reply } from "./components/Reply";
import { StatsWidget } from "./components/StatsWidget";

const messages = [
  {
    name: "Jack",
    text: "Footy pub crawl next week. Add your name in the kitchen.",
    reactions: "",
    time: "5h",
    image: "imgMitchKHeroUiAvatar",
    colour: "#00d9a5",
  },
  {
    name: "Jack",
    text: "Season rewards are sorted: winner takes the comp trophy, runner-up gets the bragging rights, wooden spoon wears the donkey hat to the grand final.",
    reactions: "",
    time: "4h",
    image: "imgMitchKHeroUiAvatar",
    colour: "#00d9a5",
  },
  {
    name: "Jack",
    text: "Grand final party at Harlow, 2pm.",
    reactions: "",
    time: "3h",
    image: "imgMitchKHeroUiAvatar",
    colour: "#00d9a5",
  },
];

const compRules = [
  ["imgCalendar", "Runs Round 0 to Round 24"],
  ["imgCalendarClock", "Late joiners get zero points for past games"],
  ["imgAlarmClock", "Missed tips go to the away teams"],
  ["imgUserPlus", "Users can invite other users"],
] as const;

export default function CompetitionsPage() {
  return (
    // `!` on heading type overrides globals.css's unlayered display treatment.
    <main className="relative mx-auto min-h-dvh w-full max-w-sm bg-background text-foreground">
      <div className="h-12 bg-[linear-gradient(#000,transparent)] px-4 py-1.5 [&>header]:pb-0">
        <AppHeader
          initials="JD"
          left={
            <Link
              href="/"
              aria-label="Back to home"
              className="grid size-9 place-items-center rounded-3xl bg-default"
            >
              <CompIcon name="imgArrowLeft" />
            </Link>
          }
        />
      </div>
      <div className="flex h-24 items-center gap-2.5 p-4">
        <Avatar className="size-16 bg-white">
          <Avatar.Image src={compImage("imgAvatar")} alt="" />
          <Avatar.Fallback>B</Avatar.Fallback>
        </Avatar>
        <div>
          <h1 className="text-[18px]! leading-5! tracking-normal!">
            Balwyn Tiiiigs
          </h1>
          <p className="mt-0.5 text-[10px] font-semibold leading-[11px] text-muted">
            Public
          </p>
        </div>
      </div>
      <CompTabs selected="home" />
      <div className="flex flex-col gap-4 p-4">
        <StatsWidget />
        <section
          className="flex flex-col gap-4"
          aria-labelledby="about-heading"
        >
          <h2 id="about-heading" className="text-base font-semibold!">
            About
          </h2>
          <p className="text-base">
            Think you know your footy? Join the Balwyn Tiiiigs tipping comp and
            put your footy smarts—or spectacular guesswork—to the test. Pick the
            most winners across the season and the grand final prize is yours.
            Bragging rights included. Blaming the umpires encouraged.
          </p>
          <ul className="flex flex-col gap-2 text-sm font-medium text-muted">
            {compRules.map(([icon, text]) => (
              <li key={icon} className="flex items-center gap-2">
                <CompIcon name={icon} className="shrink-0" />
                {text}
              </li>
            ))}
          </ul>
        </section>
        <section
          className="flex flex-col gap-4"
          aria-labelledby="pinned-heading"
        >
          <h2
            id="pinned-heading"
            className="flex items-center gap-1 text-base font-semibold!"
          >
            <CompIcon name="imgPin" />
            Pinned messages
          </h2>
          <div className="flex flex-col gap-2">
            {messages.map((message, i) => (
              <Reply key={i} message={message} />
            ))}
          </div>
        </section>
        <Button
          variant="danger-soft"
          className="h-9 min-h-9 w-full rounded-3xl text-sm font-medium"
          onPress={() =>
            window.alert(
              "Demo only — your competition membership has not changed.",
            )
          }
        >
          Leave competition
        </Button>
      </div>
      <ChatBox />
    </main>
  );
}
