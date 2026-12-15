import { Avatar, Button, Tabs, Badge } from "@heroui/react";
import { Bell } from "lucide-react";
import type { ReactNode } from "react";
import Image from "next/image";
import { compImage } from "../competitions/competition-assets";

type AppHeaderProps = {
  /** Brand or title content, aligned to the start. */
  left?: ReactNode;
  /** Extra actions shown before the notification bell. */
  actions?: ReactNode;
  /** Fallback initials for the player avatar. */
  initials?: string;
  /** Avatar image URL, when the player has one. */
  avatarSrc?: string;
  /** Accessible name for the avatar. */
  avatarLabel?: string;
  /** Accessible name for the notification button. */
  notificationsLabel?: string;
  /** Hide the sports code selector when the screen does not use one. */
  showSportToggle?: boolean;
  /** Hide the currency balance when it is not relevant to the screen. */
  showCurrencyBadge?: boolean;
};

export function AppHeader({
  left,
  actions,
  initials = "AG",
  avatarSrc,
  avatarLabel = "Your profile",
  notificationsLabel = "Notifications",
  showSportToggle = true,
  showCurrencyBadge = true,
}: AppHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-3  py-4 px-4 bg-gradient-to-b from-black to-transparent">
      <div className="flex min-w-0 items-center gap-3">
        {left}
        {showSportToggle && (
          <Tabs defaultSelectedKey="AFL" className="w-auto">
            <Tabs.ListContainer className="h-10 rounded-3xl bg-default p-1">
              <Tabs.List aria-label="Sports code" className="h-8 gap-0.5 p-0">
                {(["AFL", "NRL"] as const).map((sport) => (
                  <Tabs.Tab
                    key={sport}
                    id={sport}
                    className="h-8 min-w-0 rounded-3xl px-3 text-sm text-muted data-[selected=true]:text-foreground"
                  >
                    {sport}
                    <Tabs.Indicator className="rounded-3xl bg-background shadow-none" />
                  </Tabs.Tab>
                ))}
              </Tabs.List>
            </Tabs.ListContainer>
          </Tabs>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {showCurrencyBadge && (
          <Badge
            size="lg"
            variant="secondary"
            color="default"
            className="!static !transform-none h-8 min-h-8 min-w-0 gap-1 rounded-2xl border-0 bg-default px-3 text-sm font-medium text-foreground"
          >
            <Image
              src={compImage("home-xcoin.svg")}
              alt=""
              width={16}
              height={16}
            />
            2,725
          </Badge>
        )}
        {actions}
        <Button
          isIconOnly
          aria-label={notificationsLabel}
          variant="secondary"
          className="size-8 min-w-8 rounded-full"
        >
          <Bell size={16} aria-hidden="true" />
        </Button>
        <Avatar aria-label={avatarLabel} className="size-9">
          {avatarSrc && <Avatar.Image alt="" src={avatarSrc} />}
          <Avatar.Fallback>{initials}</Avatar.Fallback>
        </Avatar>
      </div>
    </header>
  );
}
