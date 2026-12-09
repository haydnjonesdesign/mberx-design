"use client";

import { useState } from "react";
import Link from "next/link";
import { Avatar, Button, Surface, Sheet } from "@heroui/react";
import { AppHeader } from "../components/app-header";
import { ChatBox } from "./components/ChatBox";
import { CompIcon, compImage } from "./competition-assets";

const pinnedMessages = [
  "Footy pub crawl next week. Add your name in the kitchen.",
  "Season rewards are sorted: winner takes the comp trophy, runner-up gets the bragging rights, wooden spoon wears the donkey hat to the grand final.",
  "Grand final party at Harlow, 2pm.",
];

const compRules = [
  ["imgCalendar", "Runs Round 0 to Round 24"],
  ["imgCalendarClock", "Late joiners get zero points for past games"],
  ["imgAlarmClock", "Missed tips go to the away teams"],
  ["imgUserPlus", "Users can invite other users"],
] as const;

function PlayerAvatar({ image, size = 24 }: { image: string; size?: number }) {
  return (
    <Avatar
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        ...(image === "imgAvatar" ? { background: "white" } : {}),
      }}
    >
      <Avatar.Image src={compImage(image)} alt="" />
      <Avatar.Fallback>J</Avatar.Fallback>
    </Avatar>
  );
}

function PlayerStat({
  label,
  name,
  score,
  image,
  className,
}: {
  label: string;
  name: string;
  score: string;
  image: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-1 ${className ?? ""}`}>
      <span className="block text-[9px] font-semibold leading-[11px] text-muted">
        {label}
      </span>
      <div className="flex items-center gap-1.5">
        <PlayerAvatar image={image} />
        <div>
          <p className="text-[10px] font-medium leading-3">{name}</p>
          <small className="block text-[9px] leading-[11px] text-muted">
            {score}
          </small>
        </div>
      </div>
    </div>
  );
}

export default function CompetitionsPage() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [content, setContent] = useState(1);

  return (
    // `!` on heading type overrides globals.css's unlayered display treatment.
    <main className="relative mx-auto min-h-dvh w-full max-w-sm bg-background pt-11 pb-[246px] text-foreground">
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
        <PlayerAvatar image="imgAvatar" size={64} />
        <div>
          <h1 className="text-[18px]! leading-5! tracking-normal!">
            Balwyn Tiiiigs
          </h1>
          <p className="mt-0.5 text-[10px] font-semibold leading-[11px] text-muted">
            Public
          </p>
        </div>
      </div>
      <nav
        className="flex h-[30px] border-b border-border px-4"
        aria-label="Competition sections"
      >
        {[
          ["imgHouse", "Home"],
          ["imgUser", "Members"],
          ["imgGift", "Prizes"],
        ].map(([icon, label], index) => (
          <span
            key={label}
            className={`flex flex-1 items-center justify-center gap-1.5 pb-1.5 text-sm font-medium ${index === 0 ? "border-b-2 border-accent text-foreground" : "text-muted"}`}
            aria-current={index === 0 ? "page" : undefined}
          >
            <CompIcon
              name={icon}
              className={
                index === 0
                  ? "invert"
                  : "[filter:invert(70%)_sepia(13%)_saturate(468%)_hue-rotate(176deg)_brightness(91%)_contrast(87%)]"
              }
            />
            {label}
          </span>
        ))}
      </nav>
      <div className="flex flex-col gap-4 p-4">
        <Surface
          className="h-[191px] rounded-3xl bg-surface px-4 pt-3.5 pb-[22px]"
          aria-label="Competition statistics, demo data"
        >
          <div className="grid grid-cols-2 border-b border-border pb-1.5">
            <div className="flex flex-col gap-1.5">
              <span className="block text-[9px] font-semibold leading-[11px] text-muted">
                Your rank
              </span>
              <strong className="text-[16px] font-extrabold italic leading-[18px]">
                57684/64K
              </strong>
            </div>
            <PlayerStat
              label="Leader"
              name="Jack"
              score="36 (102)"
              image="imgAvatar3"
              className="border-l border-border pl-2"
            />
          </div>
          <div className="grid grid-cols-2 border-b border-border py-2">
            <PlayerStat
              label="Last Round Winner"
              name="BobSnail"
              score="8/8"
              image="imgAvatar1"
            />
            <PlayerStat
              label="Last Round Wooden Spoon"
              name="FrankyTwoShoes"
              score="1/8"
              image="imgAvatar2"
              className="border-l border-border pl-2"
            />
          </div>
          <div className="grid grid-cols-5 pt-2">
            <div className="flex flex-col items-center gap-0.5 text-center">
              <span className="text-[9px] font-medium leading-[11px] text-muted">
                Most Tipped
                <br />
                Correct
              </span>
              <div className="relative size-5">
                <Avatar className="size-5">
                  <Avatar.Image
                    src={compImage("imgClub")}
                    alt="Most tipped correct team"
                  />
                </Avatar>
                <CompIcon
                  name="imgMostTipped"
                  size={20}
                  className="absolute inset-0"
                />
              </div>
            </div>
            <div className="flex flex-col items-center gap-0.5 border-l border-border text-center">
              <span className="text-[9px] font-medium leading-[11px] text-muted">
                Avg Tips
                <br />
                Per Round
              </span>
              <strong className="text-xs font-semibold">7</strong>
            </div>
            <div className="flex flex-col items-center gap-0.5 border-l border-border text-center">
              <span className="text-[9px] font-medium leading-[11px] text-muted">
                Best
                <br />
                Tipper Avg
              </span>
              <strong className="text-xs font-semibold">6</strong>
            </div>
            <div className="flex flex-col items-center gap-0.5 border-l border-border text-center">
              <span className="text-[9px] font-medium leading-[11px] text-muted">
                Worst
                <br />
                Tipper Avg
              </span>
              <strong className="text-xs font-semibold">3</strong>
            </div>
            <div className="flex flex-col items-center gap-0.5 border-l border-border text-center">
              <span className="text-[9px] font-medium leading-[11px] text-muted">
                Most Tipped
                <br />
                Incorrect
              </span>
              <div className="relative size-5">
                <Avatar className="size-5">
                  <Avatar.Image
                    src={compImage("imgClub1")}
                    alt="Most tipped incorrect team"
                  />
                </Avatar>
                <CompIcon
                  name="imgMostTipped"
                  size={20}
                  className="absolute inset-0"
                />
              </div>
            </div>
          </div>
        </Surface>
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
            {pinnedMessages.map((message) => (
              <article key={message} className="flex gap-2 text-xs">
                <PlayerAvatar image="imgAvatar3" size={32} />
                <div className="min-w-0 flex-1 rounded-xl border border-border px-2 pt-1.5 pb-2">
                  <p className="mb-0.5 font-semibold text-accent">Jack</p>
                  <p>{message}</p>
                </div>
              </article>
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
      {showWelcome && (
        <Surface
          className="absolute left-5 right-5 top-5 z-30 flex items-start gap-2 rounded-3xl bg-overlay px-4 py-3 text-sm shadow-[inset_0_0_1px_var(--overlay-shadow)]"
          role="status"
        >
          <CompIcon name="imgCircleCheck" className="m-0.5 shrink-0" />
          <div className="min-w-0 flex-1">
            <p>You’re in!</p>
            <p className="text-muted">
              Your tips now count on the Balwyn Tiiiigs ladder.
            </p>
          </div>
          <Button
            variant="secondary"
            onPress={() => setShowWelcome(false)}
            className="h-9 min-h-9 shrink-0 rounded-3xl px-4 text-sm font-medium"
          >
            Dismiss
          </Button>
        </Surface>
      )}
    </main>
  );
}
