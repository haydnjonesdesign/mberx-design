"use client";

import { Avatar, Button } from "@heroui/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AppHeader } from "../../components/AppHeader";
import { BottomNavigation } from "../../components/BottomNavigation";
import { ArrowLeft } from "lucide-react";
import { Header } from "../components/Header";

const assetPath = "/mberx/figma/invitations";

const invitations = [
  {
    name: "Balwyn Tiiiigs",
    type: "Public",
    invitedBy: "Invited by Haydn",
    age: "2d ago",
  },
  {
    name: "The Weekend Crew",
    type: "Private",
    invitedBy: "Invited by Will",
    age: "5d ago",
  },
  {
    name: "Callaway Golf",
    type: "Partner",
    age: "1w ago",
    partner: true,
  },
];

export default function InvitationsPage() {
  const router = useRouter();

  return (
    <main className="relative mx-auto flex min-h-dvh w-full max-w-[375px] flex-col overflow-hidden bg-[#000e22] text-white">
      <AppHeader
        left={
          <Button
            isIconOnly
            aria-label="Back to competitions"
            variant="secondary"
            className="size-9 min-w-9 rounded-full bg-[#1b3865]"
            onPress={() => router.push("/competitions")}
          >
            <ArrowLeft className="size-4" />
          </Button>
        }
        initials="AG"
        showSportToggle={false}
        showCurrencyBadge={false}
      />

      <Header title="Competitions" />

      <section
        aria-labelledby="invitations-heading"
        className="flex flex-1 flex-col px-4 pt-3 pb-[127px]"
      >
        <h2
          id="invitations-heading"
          className="mb-4 text-xl font-semibold leading-7"
        >
          Invitations
        </h2>
        <ul className="flex flex-col gap-1">
          {invitations.map((invitation) => (
            <li
              key={invitation.name}
              className="flex h-[68px] items-center gap-4 rounded-3xl bg-[#00173b] p-4"
            >
              {invitation.partner && (
                <Avatar className="size-8 shrink-0">
                  <Avatar.Image src={`${assetPath}/callaway-golf.png`} alt="" />
                  <Avatar.Fallback>CG</Avatar.Fallback>
                </Avatar>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium leading-5">
                  {invitation.name}
                </p>
                <p className="truncate text-xs leading-4 text-[#94a3b8]">
                  {invitation.type}
                  {invitation.invitedBy && ` · ${invitation.invitedBy}`}
                  {` · ${invitation.age}`}
                </p>
              </div>
              <Button
                size="sm"
                variant="primary"
                className="h-8 min-h-8 min-w-0 rounded-2xl px-3 text-sm font-medium"
                onPress={() =>
                  window.alert(
                    `Demo only — joining ${invitation.name} is not connected.`,
                  )
                }
              >
                Join
              </Button>
            </li>
          ))}
        </ul>

        <Button
          variant="secondary"
          fullWidth
          className="mt-auto h-9 min-h-9 rounded-3xl bg-[#1b3865] text-sm font-medium text-accent"
          onPress={() => router.push("/competitions")}
        >
          Find a competition
        </Button>
      </section>

      <BottomNavigation isOpen={false} bottomPosition="bottom-5" />
    </main>
  );
}
