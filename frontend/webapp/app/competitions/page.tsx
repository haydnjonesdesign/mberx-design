"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card } from "@heroui/react";
import { AppHeader } from "../components/AppHeader";
import { BottomNavigation } from "../components/BottomNavigation";
import { ChevronRight, Mail } from "lucide-react";
import { CompetitionCard } from "./components/CompetitionCard";
import { InsightCard } from "./components/InsightCard";
import { Round } from "./components/Round";
import { Header } from "./components/Header";
import { competitions, insightRows } from "./data";

export default function CompetitionsPage() {
  const router = useRouter();

  return (
    <main className="relative mx-auto min-h-dvh w-full max-w-sm overflow-hidden bg-background text-foreground">
      <AppHeader />
      <section aria-labelledby="tipping-title">
        <Header title="Tipping" />
        <Round />
        <div className="flex gap-2 border-b border-border p-4">
          {[
            { title: "Last week", value: "3/9" },
            { title: "Tips entered", value: "4/8" },
            { title: "This round", value: "1/8" },
          ].map((stat) => (
            <Card
              key={stat.title}
              className="flex h-13.5 flex-1 flex-col items-center justify-center gap-1 rounded-xl bg-surface p-1.5 shadow-none"
            >
              <span className="text-[10px] leading-3 text-muted">
                {stat.title}
              </span>
              <span className="text-xs font-semibold leading-3">
                {stat.value}
              </span>
            </Card>
          ))}
        </div>
        <div className="flex flex-col gap-4 px-4 pt-6">
          <h2 className="pb-1 text-base font-extrabold italic uppercase leading-[18px]">
            This round
          </h2>
          <div className="flex flex-col gap-3">
            {insightRows.map((insight) => (
              <InsightCard key={insight.title} insight={insight} />
            ))}
          </div>
          <Button
            fullWidth
            onPress={() =>
              window.alert(
                "Demo only — tipping submission isn't connected in this prototype.",
              )
            }
          >
            Enter tips
          </Button>
        </div>
      </section>

      <section
        aria-labelledby="competitions-title"
        className="flex flex-col gap-6 pb-6"
      >
        <Header title="Competitions" />
        <div className="flex flex-col gap-6 px-4 pb-32">
          <Link
            aria-label="Go to Acme Creator Hub (opens in new tab)"
            className="text-sm"
            href="https://heroui.com"
            rel="noopener noreferrer"
            target="_blank"
          >
            <Card>
              <Card.Header>
                <Mail className="text-accent size-6" />
              </Card.Header>
              <span className="flex">
                <Card.Content>
                  <span className="block text-sm font-medium">
                    You&apos;re invited to 2 comps
                  </span>
                  <span className="block text-xs text-muted">
                    Tap to see who asked you in
                  </span>
                </Card.Content>
                <Card.Footer>
                  <ChevronRight className="text-accent size-4" />
                </Card.Footer>
              </span>
            </Card>
          </Link>
          <div className="flex flex-col gap-4">
            <h3 className="text-base font-extrabold italic uppercase leading-[18px]">
              My comps
            </h3>
            {(["Private", "Public"] as const).map((type) => (
              <section
                key={type}
                className="flex flex-col gap-3"
                aria-label={`${type} competitions`}
              >
                <h4 className="text-xs font-semibold leading-[14px] text-muted">
                  {type}
                </h4>
                <div className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {competitions
                    .filter((comp) => comp.type === type)
                    .map((comp) => (
                      <CompetitionCard key={comp.name} comp={comp} />
                    ))}
                </div>
              </section>
            ))}
            <div className="flex gap-2">
              <Button
                variant="primary"
                fullWidth
                onPress={() => router.push("/competitions/competition/create")}
              >
                Create a comp
              </Button>
              <Button
                variant="secondary"
                fullWidth
                onPress={() => router.push("/competitions/competition")}
              >
                Browse comps
              </Button>
            </div>
          </div>
        </div>
      </section>
      <BottomNavigation isOpen={false} />
    </main>
  );
}
