"use client";

import Link from "next/link";
import { Avatar, Button, Tabs } from "@heroui/react";
import { AppHeader } from "../../../components/AppHeader";
import { ChatBox } from "../components/ChatBox";
import { CompTabs } from "../components/CompTabs";
import { LeadersTable } from "../components/LeadersTable";
import { LadderTable } from "../components/LadderTable";
import { WhoTippedWhatTable } from "../components/WhoTippedWhatTable";
import { InviteSheet } from "../components/InviteSheet";
import { compImage } from "../../competition-assets";
import { Settings, ChevronLeft, ArrowLeft } from "lucide-react";

export default function MembersPage() {
  const leaderboardViews = [
    { id: "leaders", label: "Leaders" },
    { id: "ladder", label: "Ladder" },
    { id: "who-tipped-what", label: "Who tipped what" },
  ] as const;
  return (
    <main className="relative mx-auto min-h-dvh w-full max-w-sm bg-background text-foreground">
      <AppHeader
        initials="JD"
        left={
          <Link
            href="/competitions"
            aria-label="Back to competition"
            className="grid size-9 place-items-center rounded-3xl bg-default"
          >
            <ArrowLeft className="text-accent" />
          </Link>
        }
      />
      <div className="flex h-24 items-center justify-between p-4">
        <div className="flex items-center gap-2.5">
          <Avatar className="size-16 bg-white">
            <Avatar.Image src={compImage("imgAvatar.png")} alt="" />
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
        <Button
          isIconOnly
          variant="secondary"
          aria-label="Competition settings"
          className="size-9 min-w-9 rounded-3xl"
          onPress={() =>
            window.alert(
              "Demo only — competition settings aren't available in this prototype.",
            )
          }
        >
          <Settings />
        </Button>
      </div>
      <CompTabs selected="members" />
      <section className="flex flex-col gap-4 p-4" aria-label="Ladders">
        <Tabs aria-label="Options" className="w-fit">
          <Tabs.ListContainer className="rounded-none bg-transparent p-0">
            <Tabs.List aria-label="ladders" className="w-max gap-1.5 p-0">
              {leaderboardViews.map(({ id, label }) => (
                <Tabs.Tab
                  key={id}
                  id={id}
                  className="h-7 w-auto flex-none rounded-2xl bg-default px-3 text-sm font-medium whitespace-nowrap text-accent-soft-foreground data-[selected=true]:text-accent-foreground"
                >
                  {label}
                  <Tabs.Indicator className="rounded-2xl bg-accent shadow-none" />
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs.ListContainer>
          <Tabs.Panel className="p-0 pt-2" id="leaders">
            <LeadersTable />
          </Tabs.Panel>
          <Tabs.Panel className="p-0 pt-2" id="ladder">
            <LadderTable />
          </Tabs.Panel>
          <Tabs.Panel className="p-0 pt-2" id="who-tipped-what">
            <WhoTippedWhatTable />
          </Tabs.Panel>
        </Tabs>

        <InviteSheet />
      </section>
      <ChatBox />
    </main>
  );
}
