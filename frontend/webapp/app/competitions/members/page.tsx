"use client";

import Link from "next/link";
import { Avatar, Button } from "@heroui/react";
import { AppHeader } from "../../components/app-header";
import { ChatBox } from "../components/ChatBox";
import { CompTabs } from "../components/CompTabs";
import { LeadersSection } from "../components/LeadersSection";
import { CompIcon, compImage } from "../competition-assets";

export default function MembersPage() {
  return (
    <main className="relative mx-auto min-h-dvh w-full max-w-sm bg-background pb-[188px] text-foreground">
      <div className="h-12 bg-[linear-gradient(#000,transparent)] px-4 py-1.5 [&>header]:pb-0">
        <AppHeader
          initials="JD"
          left={
            <Link
              href="/competitions"
              aria-label="Back to competition"
              className="grid size-9 place-items-center rounded-3xl bg-default"
            >
              <CompIcon name="imgArrowLeft" />
            </Link>
          }
        />
      </div>
      <div className="flex h-24 items-center justify-between p-4">
        <div className="flex items-center gap-2.5">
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
          <CompIcon name="imgSettings" />
        </Button>
      </div>
      <CompTabs selected="members" />
      <LeadersSection />
      <ChatBox />
    </main>
  );
}
