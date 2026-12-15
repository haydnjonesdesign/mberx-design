"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import { ArrowLeft, Pin } from "lucide-react";
import { AppHeader } from "../../components/AppHeader";
import { ChatBox } from "./components/ChatBox";
import { CompTabs } from "./components/CompTabs";
import { Reply } from "./components/Reply";
import { StatsWidget } from "./components/StatsWidget";
import { CompetitionHeader } from "./components/CompetitionHeader";
import { compRules, messages } from "./messages-data";

export default function CompetitionsPage() {
  return (
    // `!` on heading type overrides globals.css's unlayered display treatment.
    <main className="relative mx-auto min-h-dvh w-full max-w-sm overflow-hidden bg-background text-foreground">
      <AppHeader
        initials="JD"
        left={
          <Link
            href="/competitions"
            aria-label="Back to home"
            className="grid size-9 place-items-center rounded-3xl bg-default"
          >
            <ArrowLeft className="text-accent size-4" aria-hidden="true" />
          </Link>
        }
      />
      <CompetitionHeader />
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
            {compRules.map(([Icon, text]) => (
              <li key={text} className="flex items-center gap-2">
                <Icon size={16} aria-hidden="true" className="shrink-0" />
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
            <Pin size={16} aria-hidden="true" />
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
