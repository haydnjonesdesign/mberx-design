import { Avatar, Button } from "@heroui/react";
import { Bell } from "lucide-react";
import type { ReactNode } from "react";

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
};

export function AppHeader({
  left,
  actions,
  initials = "AG",
  avatarSrc,
  avatarLabel = "Your profile",
  notificationsLabel = "Notifications",
}: AppHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-3 pb-5">
      <div className="flex min-w-0 items-center gap-3">{left}</div>
      <div className="flex shrink-0 items-center gap-2">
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
