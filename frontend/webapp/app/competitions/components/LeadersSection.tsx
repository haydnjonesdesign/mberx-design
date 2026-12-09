import { Avatar, Button, Surface } from "@heroui/react";
import { CompIcon, compImage } from "../competition-assets";

type Movement = "up" | "down" | "same";

type Member = {
  rank: number;
  movement: Movement;
  name: string;
  role?: string;
  avatar: string;
  score: number;
  margin: number;
  mostTipped: string;
  leastTipped: string;
  bestRound: string;
  perfectRounds: number;
  /** The signed-in player's row is drawn in the accent colour. */
  isYou?: boolean;
};

// Static examples from the design, not live scoring or ladder data.
const members: Member[] = [
  {
    rank: 1,
    movement: "up",
    name: "Ethan",
    avatar: "imgMemberAvatar1",
    score: 36,
    margin: 104,
    mostTipped: "imgAvatarClubAfl",
    leastTipped: "imgAvatarClubAfl1",
    bestRound: "R7",
    perfectRounds: 4,
  },
  {
    rank: 2,
    movement: "down",
    name: "Maya",
    avatar: "imgMemberAvatar2",
    score: 36,
    margin: 118,
    mostTipped: "imgAvatarClubAfl1",
    leastTipped: "imgAvatarClubAfl2",
    bestRound: "R3",
    perfectRounds: 3,
  },
  {
    rank: 3,
    movement: "same",
    name: "Jack",
    role: "Admin",
    avatar: "imgMemberAvatar3",
    score: 36,
    margin: 142,
    mostTipped: "imgClub",
    leastTipped: "imgAvatarClubAfl3",
    bestRound: "R12",
    perfectRounds: 3,
  },
  {
    rank: 4,
    movement: "down",
    name: "Oliver",
    avatar: "imgMemberAvatar4",
    score: 36,
    margin: 149,
    mostTipped: "imgMemberClub1",
    leastTipped: "imgAvatarClubAfl4",
    bestRound: "R9",
    perfectRounds: 2,
  },
  {
    rank: 5,
    movement: "up",
    name: "Amelia",
    avatar: "imgMemberAvatar5",
    score: 36,
    margin: 171,
    mostTipped: "imgAvatarClubAfl3",
    leastTipped: "imgAvatarClubAfl5",
    bestRound: "QF",
    perfectRounds: 2,
  },
  {
    rank: 6,
    movement: "same",
    name: "Grace",
    avatar: "imgMemberAvatar6",
    score: 36,
    margin: 174,
    mostTipped: "imgClub2",
    leastTipped: "imgAvatarClubAfl6",
    bestRound: "R15",
    perfectRounds: 1,
  },
  {
    rank: 7,
    movement: "same",
    name: "Lucas",
    avatar: "imgMemberAvatar7",
    score: 36,
    margin: 183,
    mostTipped: "imgClub3",
    leastTipped: "imgClub",
    bestRound: "R4",
    perfectRounds: 2,
  },
  {
    rank: 8,
    movement: "up",
    name: "Zoe",
    avatar: "imgMemberAvatar8",
    score: 35,
    margin: 120,
    mostTipped: "imgClub4",
    leastTipped: "imgAvatarClubAfl7",
    bestRound: "R21",
    perfectRounds: 0,
  },
  {
    rank: 9,
    movement: "down",
    name: "Isla",
    avatar: "imgMemberAvatar9",
    score: 35,
    margin: 145,
    mostTipped: "imgAvatarClubAfl4",
    leastTipped: "imgAvatarClubAfl8",
    bestRound: "R11",
    perfectRounds: 1,
  },
  {
    rank: 10,
    movement: "up",
    name: "Noah",
    avatar: "imgMemberAvatar10",
    score: 34,
    margin: 195,
    mostTipped: "imgAvatarClubAfl5",
    leastTipped: "imgAvatarClubAfl9",
    bestRound: "R18",
    perfectRounds: 0,
    isYou: true,
  },
];

const movementIcon = {
  up: "imgArrowUp",
  down: "imgArrowDown",
  same: "imgMinus",
} as const;

const leaderboardViews = ["Leaders", "Ladder", "Who tipped what"] as const;

/** Column widths, shared by the header and every row. */
const column = {
  member: "w-[199px] shrink-0",
  score: "w-14 shrink-0",
  mostTipped: "w-11 shrink-0",
  leastTipped: "w-11 shrink-0",
  bestRound: "w-10 shrink-0",
  perfectRounds: "w-[52px] shrink-0",
};
function ClubCrest({ image }: { image: string }) {
  return (
    <span className="relative size-5 shrink-0">
      <Avatar className="size-5">
        <Avatar.Image src={compImage(image)} alt="" />
      </Avatar>
      <CompIcon
        name="imgMostTipped"
        size={20}
        className="absolute inset-0"
      />
    </span>
  );
}

function MemberRow({ member }: { member: Member }) {
  const accent = member.isYou ? "text-accent" : "";
  const name = member.isYou ? "text-accent" : "text-foreground";

  return (
    <div className="flex min-h-12 items-center gap-4 px-4 py-1.5">
      <div className={`flex ${column.member} items-center gap-1`}>
        <span className="flex items-center">
          <span className="flex h-4 min-w-4 items-center justify-center px-0.5">
            <CompIcon name={movementIcon[member.movement]} size={10} />
          </span>
          <span
            className={`w-5 text-center text-sm font-medium ${member.isYou ? accent : "text-foreground"}`}
          >
            {member.rank}
          </span>
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-2">
          <Avatar className="size-8 shrink-0">
            <Avatar.Image src={compImage(member.avatar)} alt="" />
            <Avatar.Fallback>{member.name[0]}</Avatar.Fallback>
          </Avatar>
          <span className="flex min-w-0 flex-col">
            <span className={`truncate text-sm font-medium ${name}`}>
              {member.name}
            </span>
            {member.role && (
              <span className="truncate text-xs text-muted">{member.role}</span>
            )}
          </span>
        </span>
      </div>
      <span
        className={`flex ${column.score} items-baseline justify-end gap-[3px] text-sm font-medium ${member.isYou ? accent : "text-foreground"}`}
      >
        {member.score}
        <span
          className={`text-xs ${member.isYou ? "text-accent" : "text-muted"}`}
        >
          ({member.margin})
        </span>
      </span>
      <span className={`flex ${column.mostTipped} justify-center`}>
        <ClubCrest image={member.mostTipped} />
      </span>
      <span className={`flex ${column.leastTipped} justify-center`}>
        <ClubCrest image={member.leastTipped} />
      </span>
      <span
        className={`${column.bestRound} text-center text-sm font-medium ${member.isYou ? accent : "text-foreground"}`}
      >
        {member.bestRound}
      </span>
      <span
        className={`${column.perfectRounds} text-center text-sm font-medium ${member.isYou ? accent : "text-foreground"}`}
      >
        {member.perfectRounds}
      </span>
    </div>
  );
}

export function LeadersSection() {
  return (
    <section
      className="flex flex-col gap-4 p-4"
      aria-label="Leaders"
    >
      <div className="flex gap-1.5" role="group" aria-label="Leaderboard view">
        {leaderboardViews.map((view) => {
          const current = view === "Leaders";
          return (
            <span
              key={view}
              aria-current={current ? "true" : undefined}
              className={`flex h-7 items-center rounded-2xl px-3 py-1 text-sm font-medium whitespace-nowrap ${
                current
                  ? "bg-accent text-accent-foreground"
                  : "bg-default text-accent-soft-foreground"
              }`}
            >
              {view}
            </span>
          );
        })}
      </div>

      <Surface
        className="overflow-x-auto rounded-[20px] bg-surface-secondary p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Members leaderboard, demo data"
      >
        <div className="w-[547px]">
          <div className="flex items-center gap-4 px-4 py-2.5">
            <span
              className={`${column.member} text-xs font-semibold leading-3 text-muted`}
            >
              Member
            </span>
            <span
              className={`${column.score} text-center text-xs font-semibold leading-3 text-muted`}
            >
              Score
            </span>
            <span
              className={`${column.mostTipped} text-center text-xs font-medium leading-3 text-muted`}
            >
              Most tipped
            </span>
            <span
              className={`${column.leastTipped} text-center text-xs font-medium leading-3 text-muted`}
            >
              Least tipped
            </span>
            <span
              className={`${column.bestRound} text-center text-xs font-medium leading-3 text-muted`}
            >
              Best round
            </span>
            <span
              className={`${column.perfectRounds} text-center text-xs font-medium leading-3 text-muted`}
            >
              Perfect rounds
            </span>
          </div>
          <div className="divide-y divide-separator/50 rounded-2xl bg-surface">
            {members.map((member) => (
              <MemberRow key={member.rank} member={member} />
            ))}
          </div>
        </div>
      </Surface>

      <Button
        variant="secondary"
        className="h-10 w-full gap-2 rounded-3xl text-base font-medium"
        onPress={() =>
          window.alert(
            "Demo only — invitations aren't available in this prototype.",
          )
        }
      >
        <CompIcon name="imgShare" />
        Invite
      </Button>
    </section>
  );
}
