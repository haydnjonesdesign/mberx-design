import Image from "next/image";
import Link from "next/link";
import { Avatar, Card } from "@heroui/react";
import { ChevronRight } from "lucide-react";
import { compImage } from "../competition-assets";

export type CompetitionCardData = {
  type: "Private" | "Public";
  name: string;
  leader: string;
  rank: string;
  avatar: string;
  image: string;
  href: string;
};

export function CompetitionCard({ comp }: { comp: CompetitionCardData }) {
  return (
    <Link
      href={comp.href}
      className="block w-[232px] shrink-0 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      aria-label={`${comp.name}, leader ${comp.leader}, rank ${comp.rank}`}
    >
      <Card className="relative flex h-74 min-h-74 w-58 flex-col justify-between overflow-hidden rounded-3xl bg-surface p-6 shadow-none">
        <p className="relative z-10 text-lg font-semibold leading-5">
          {comp.name}
        </p>
        <div className="relative z-10 flex flex-col gap-2">
          <div>
            <p className="text-xs leading-4 text-muted">Leader</p>
            <div className="flex items-center gap-1.5">
              <Avatar className="size-6">
                <Avatar.Image src={compImage(comp.avatar)} alt="" />
                <Avatar.Fallback>{comp.leader[0]}</Avatar.Fallback>
              </Avatar>
              <span className="truncate text-xs">{comp.leader}</span>
            </div>
          </div>
          <div>
            <p className="text-xs leading-4 text-muted">Rank</p>
            <p className="text-lg font-extrabold italic uppercase leading-5">
              {comp.rank}
            </p>
          </div>
        </div>
        <span
          className="absolute bottom-5.5 right-5.5 z-20 grid size-8 place-items-center rounded-2xl bg-default text-accent"
          aria-hidden="true"
        >
          <ChevronRight className="text-accent size-4" />
        </span>
        <span
          className="pointer-events-none absolute left-1/2 top-1/2 size-32 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[1px]"
          aria-hidden="true"
        >
          {comp.name === "MberX" ? (
            <span className="grid size-full place-items-center rounded-full bg-black">
              <Image
                src={compImage(comp.image)}
                alt=""
                width={88}
                height={22}
              />
            </span>
          ) : (
            <Image
              src={compImage(comp.image)}
              alt=""
              width={128}
              height={128}
              className="size-full rounded-full object-cover"
            />
          )}
        </span>
      </Card>
    </Link>
  );
}
