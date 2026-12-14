import { Avatar } from "@heroui/react";
import { compImage } from "../../competition-assets";

type CompetitionAvatarProps = {
  className?: string;
};

export function CompetitionAvatar({
  className = "flex h-24 items-center gap-2.5 p-4",
}: CompetitionAvatarProps) {
  return (
    <div className={className}>
      <Avatar className="size-16 bg-white rounded-full">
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
  );
}
