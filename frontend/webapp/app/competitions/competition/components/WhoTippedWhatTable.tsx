"use client";

import { Avatar, Button, Chip, SearchField, Table } from "@heroui/react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  CircleHelp,
  CircleX,
  ChevronLeft,
  ChevronRight,
  ListFilter,
  Minus,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Drama } from "lucide-react";
import { compImage } from "../../competition-assets";

type Tip = "correct" | "incorrect" | "no-tip" | "pending" | "home" | "away";
type Movement = "up" | "down" | "same";

type Member = {
  name: string;
  role?: string;
  avatar: number;
  movement: Movement;
  tips: Tip[];
  isYou?: boolean;
};

const fixtures = [
  { home: "CARL", away: "COLL", homeColour: "#ffffff", awayColour: "#111827" },
  { home: "ESS", away: "RICH", homeColour: "#e51c2a", awayColour: "#f5c400" },
  { home: "GEEL", away: "HAW", homeColour: "#f5c400", awayColour: "#7a4b24" },
  { home: "SYD", away: "GWS", homeColour: "#e51c2a", awayColour: "#f36b2b" },
  { home: "ADEL", away: "PORT", homeColour: "#172554", awayColour: "#ffffff" },
  { home: "FRE", away: "WCE", homeColour: "#542583", awayColour: "#f5c400" },
  { home: "BL", away: "GCS", homeColour: "#172554", awayColour: "#d62828" },
  { home: "MELB", away: "WB", homeColour: "#172554", awayColour: "#e51c2a" },
];

// Static prototype tipping data for the Round 7 design, not live comp tips.
const members: Member[] = [
  {
    name: "Ethan",
    avatar: 1,
    movement: "up",
    tips: [
      "correct",
      "home",
      "pending",
      "pending",
      "away",
      "home",
      "away",
      "home",
    ],
  },
  {
    name: "Maya",
    role: "Go Pies",
    avatar: 2,
    movement: "down",
    tips: [
      "correct",
      "away",
      "pending",
      "pending",
      "home",
      "away",
      "home",
      "away",
    ],
  },
  {
    name: "Jack",
    role: "Admin",
    avatar: 3,
    movement: "same",
    tips: [
      "correct",
      "home",
      "pending",
      "pending",
      "away",
      "home",
      "home",
      "away",
    ],
  },
  {
    name: "Oliver",
    avatar: 4,
    movement: "down",
    tips: [
      "correct",
      "away",
      "pending",
      "pending",
      "home",
      "away",
      "away",
      "home",
    ],
  },
  {
    name: "Amelia",
    avatar: 5,
    movement: "up",
    tips: [
      "incorrect",
      "home",
      "pending",
      "pending",
      "home",
      "away",
      "home",
      "away",
    ],
  },
  {
    name: "Grace",
    avatar: 6,
    movement: "same",
    tips: [
      "no-tip",
      "away",
      "pending",
      "pending",
      "away",
      "home",
      "away",
      "home",
    ],
  },
  {
    name: "Lucas",
    avatar: 7,
    movement: "same",
    tips: [
      "no-tip",
      "home",
      "pending",
      "pending",
      "home",
      "away",
      "home",
      "away",
    ],
  },
  {
    name: "Zoe",
    role: "Pendles!!!",
    avatar: 8,
    movement: "up",
    tips: [
      "correct",
      "away",
      "pending",
      "pending",
      "away",
      "home",
      "away",
      "home",
    ],
  },
  {
    name: "Isla",
    avatar: 9,
    movement: "down",
    tips: [
      "incorrect",
      "home",
      "pending",
      "pending",
      "home",
      "away",
      "home",
      "away",
    ],
  },
  {
    name: "Noah",
    avatar: 10,
    movement: "up",
    tips: [
      "correct",
      "home",
      "pending",
      "pending",
      "away",
      "home",
      "away",
      "home",
    ],
    isYou: true,
  },
  {
    name: "Liam",
    avatar: 1,
    movement: "up",
    tips: [
      "correct",
      "home",
      "pending",
      "pending",
      "home",
      "away",
      "home",
      "away",
    ],
  },
  {
    name: "Sophia",
    role: "The Mighty West",
    avatar: 2,
    movement: "same",
    tips: [
      "correct",
      "away",
      "pending",
      "pending",
      "away",
      "home",
      "away",
      "home",
    ],
  },
  {
    name: "Mason",
    avatar: 3,
    movement: "up",
    tips: [
      "correct",
      "home",
      "pending",
      "pending",
      "home",
      "away",
      "home",
      "away",
    ],
  },
  {
    name: "Ava",
    avatar: 5,
    movement: "same",
    tips: [
      "no-tip",
      "home",
      "pending",
      "pending",
      "away",
      "home",
      "away",
      "home",
    ],
  },
  {
    name: "Leo",
    avatar: 4,
    movement: "down",
    tips: [
      "no-tip",
      "away",
      "pending",
      "pending",
      "home",
      "away",
      "home",
      "away",
    ],
  },
  {
    name: "Ruby",
    role: "Carn the Deez",
    avatar: 8,
    movement: "up",
    tips: [
      "correct",
      "home",
      "pending",
      "pending",
      "away",
      "home",
      "away",
      "home",
    ],
  },
  {
    name: "Finn",
    role: "Moderator",
    avatar: 6,
    movement: "up",
    tips: [
      "correct",
      "away",
      "pending",
      "pending",
      "home",
      "away",
      "home",
      "away",
    ],
  },
  {
    name: "Chloe",
    avatar: 9,
    movement: "up",
    tips: [
      "correct",
      "home",
      "pending",
      "pending",
      "away",
      "home",
      "away",
      "home",
    ],
  },
  {
    name: "Cooper",
    avatar: 7,
    movement: "same",
    tips: [
      "correct",
      "away",
      "pending",
      "pending",
      "home",
      "away",
      "home",
      "away",
    ],
  },
  {
    name: "Hunter",
    avatar: 10,
    movement: "down",
    tips: [
      "correct",
      "home",
      "pending",
      "pending",
      "away",
      "home",
      "away",
      "home",
    ],
  },
  {
    name: "Harper",
    avatar: 2,
    movement: "same",
    tips: [
      "correct",
      "away",
      "pending",
      "pending",
      "home",
      "away",
      "home",
      "away",
    ],
  },
  {
    name: "Charlie",
    avatar: 4,
    movement: "down",
    tips: [
      "incorrect",
      "home",
      "pending",
      "pending",
      "away",
      "home",
      "away",
      "home",
    ],
  },
  {
    name: "Isabella",
    avatar: 5,
    movement: "up",
    tips: [
      "correct",
      "away",
      "pending",
      "pending",
      "home",
      "away",
      "home",
      "away",
    ],
  },
  {
    name: "Evie",
    avatar: 8,
    movement: "down",
    tips: [
      "no-tip",
      "home",
      "pending",
      "pending",
      "away",
      "home",
      "away",
      "home",
    ],
  },
  {
    name: "Archie",
    avatar: 1,
    movement: "up",
    tips: [
      "correct",
      "away",
      "pending",
      "pending",
      "home",
      "away",
      "home",
      "away",
    ],
  },
  {
    name: "Mia",
    avatar: 9,
    movement: "same",
    tips: [
      "correct",
      "home",
      "pending",
      "pending",
      "away",
      "home",
      "away",
      "home",
    ],
  },
  {
    name: "Henry",
    avatar: 6,
    movement: "down",
    tips: [
      "incorrect",
      "away",
      "pending",
      "pending",
      "home",
      "away",
      "home",
      "away",
    ],
  },
  {
    name: "Ella",
    avatar: 7,
    movement: "up",
    tips: [
      "correct",
      "home",
      "pending",
      "pending",
      "away",
      "home",
      "away",
      "home",
    ],
  },
  {
    name: "Max",
    avatar: 10,
    movement: "same",
    tips: [
      "no-tip",
      "away",
      "pending",
      "pending",
      "home",
      "away",
      "home",
      "away",
    ],
  },
  {
    name: "Oscar",
    avatar: 3,
    movement: "down",
    tips: [
      "correct",
      "home",
      "pending",
      "pending",
      "away",
      "home",
      "away",
      "home",
    ],
  },
];

function MovementIcon({ movement }: { movement: Movement }) {
  const Icon =
    movement === "up" ? ArrowUp : movement === "down" ? ArrowDown : Minus;
  const colour =
    movement === "up"
      ? "text-success"
      : movement === "down"
        ? "text-danger"
        : "text-muted";
  return (
    <Icon
      className={`size-3.5 ${colour}`}
      aria-label={movement === "same" ? "No movement" : `Moved ${movement}`}
    />
  );
}

function TipMark({
  tip,
  fixture,
}: {
  tip: Tip;
  fixture: (typeof fixtures)[number];
}) {
  if (tip === "correct") {
    return (
      <span
        className="flex size-4 items-center justify-center rounded-full bg-success text-success-foreground"
        aria-label="Correct tip"
      >
        <Check className="size-3" />
      </span>
    );
  }
  if (tip === "incorrect") {
    return (
      <span
        className="flex size-4 items-center justify-center rounded-full bg-danger text-danger-foreground"
        aria-label="Incorrect tip"
      >
        <CircleX className="size-3" />
      </span>
    );
  }
  if (tip === "no-tip")
    return (
      <Minus
        className="size-4 rounded-full bg-muted p-0.5 text-background"
        aria-label="No tip"
      />
    );
  if (tip === "pending")
    return (
      <CircleHelp
        className="size-4 rounded-full bg-muted p-0.5 text-background"
        aria-label="Result pending"
      />
    );

  const colour = tip === "home" ? fixture.homeColour : fixture.awayColour;
  return (
    <span
      aria-label={`Tipped ${tip === "home" ? fixture.home : fixture.away}`}
      className="inline-block size-4 rounded-full border border-white/20"
      style={{
        backgroundImage: `linear-gradient(135deg, ${colour} 50%, #0b1024 50%)`,
      }}
    />
  );
}

export function WhoTippedWhatTable() {
  const [query, setQuery] = useState("");
  const [showMissingTips, setShowMissingTips] = useState(false);
  const [sortAscending, setSortAscending] = useState(false);
  const [page, setPage] = useState(0);
  const filteredMembers = useMemo(() => {
    const filtered = members.filter((member) => {
      const matchesName = `${member.name} ${member.role ?? ""}`
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      return (
        matchesName && (!showMissingTips || member.tips.includes("no-tip"))
      );
    });
    if (!sortAscending) return filtered;
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }, [query, showMissingTips, sortAscending]);
  const pageSize = 15;
  const pageCount = Math.max(1, Math.ceil(filteredMembers.length / pageSize));
  const visibleMembers = filteredMembers.slice(
    page * pageSize,
    (page + 1) * pageSize,
  );
  const first = filteredMembers.length ? page * pageSize + 1 : 0;
  const last = Math.min((page + 1) * pageSize, filteredMembers.length);

  function updateQuery(value: string) {
    setQuery(value);
    setPage(0);
  }

  return (
    <div className="flex flex-col gap-3" aria-label="Who tipped what">
      <div className="flex h-9 gap-1.5">
        <SearchField
          aria-label="Search members"
          value={query}
          onChange={updateQuery}
          className="min-w-0 flex-1"
        >
          <SearchField.Group className="h-9 rounded-xl bg-field px-3">
            <SearchField.SearchIcon className="size-4 text-muted" />
            <SearchField.Input placeholder="Search..." />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <Button
          isIconOnly
          variant="secondary"
          aria-label={
            showMissingTips
              ? "Show all members"
              : "Filter members with missed tips"
          }
          aria-pressed={showMissingTips}
          className={`size-9 min-w-9 rounded-3xl ${showMissingTips ? "text-accent" : ""}`}
          onPress={() => {
            setShowMissingTips((value) => !value);
            setPage(0);
          }}
        >
          <ListFilter className="size-4" />
        </Button>
        <Button
          isIconOnly
          variant="secondary"
          aria-label={`Sort members ${sortAscending ? "Z to A" : "A to Z"}`}
          className="size-9 min-w-9 rounded-3xl"
          onPress={() => setSortAscending((value) => !value)}
        >
          <ArrowUpDown className="size-4 text-accent" />
        </Button>
      </div>

      <div
        className="flex h-6 items-center gap-2"
        aria-label="Round 7, Joker round, double points"
      >
        <h2 className="text-base font-semibold leading-6">Round 7</h2>
        <Chip className="h-6 gap-1 rounded-xl bg-warning/10 px-2 text-warning-soft-foreground">
          <Drama size={12} aria-hidden="true" />
          <Chip.Label className="text-xs font-medium">
            Joker round · 2x points
          </Chip.Label>
        </Chip>
      </div>

      <Table className="pt-1 [&_tbody_tr:hover_td]:bg-surface">
        <Table.ScrollContainer className="[scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <Table.Content
            aria-label="Round 7 tips by member, demo data"
            className="w-[515px] table-fixed [&_td]:border-separator/50 [&_tr:last-child_td]:border-b-0"
          >
            <Table.Header>
              <Table.Column
                isRowHeader
                className="w-[206px] ps-4 pe-2 text-start font-semibold leading-3 after:hidden"
              >
                Member
              </Table.Column>
              {fixtures.map((fixture) => (
                <Table.Column
                  key={`${fixture.home}-${fixture.away}`}
                  className="w-[34px] px-0.5 text-center text-[10px] font-medium leading-[11px] after:hidden"
                >
                  <span className="flex flex-col items-center">
                    <span>{fixture.home}</span>
                    <span>{fixture.away}</span>
                  </span>
                </Table.Column>
              ))}
            </Table.Header>
            <Table.Body
              renderEmptyState={() => (
                <div className="p-4 text-center text-sm text-muted">
                  No members found.
                </div>
              )}
            >
              {visibleMembers.map((member) => {
                const rank = members.indexOf(member) + 1;
                return (
                  <Table.Row
                    key={`${rank}-${member.name}`}
                    id={rank}
                    className="h-12"
                  >
                    <Table.Cell
                      className={`ps-4 pe-2 py-1.5 text-start ${member.isYou ? "text-accent" : ""}`}
                    >
                      <span className="flex items-center gap-1">
                        <span className="flex items-center">
                          <span className="flex h-4 min-w-4 items-center justify-center">
                            <MovementIcon movement={member.movement} />
                          </span>
                          <span
                            className={`w-5 text-center text-sm font-medium ${member.isYou ? "" : "text-foreground"}`}
                          >
                            {rank}
                          </span>
                        </span>
                        <span className="flex min-w-0 items-center gap-2">
                          <Avatar className="size-8 shrink-0">
                            <Avatar.Image
                              src={compImage(`imgMemberAvatar${member.avatar}.png`)}
                              alt=""
                            />
                            <Avatar.Fallback>{member.name[0]}</Avatar.Fallback>
                          </Avatar>
                          <span className="flex min-w-0 flex-col">
                            <span
                              className={`truncate text-sm font-medium ${member.isYou ? "" : "text-foreground"}`}
                            >
                              {member.name}
                            </span>
                            {member.role && (
                              <span className="truncate text-xs text-muted">
                                {member.role}
                              </span>
                            )}
                          </span>
                        </span>
                      </span>
                    </Table.Cell>
                    {member.tips.map((tip, fixtureIndex) => (
                      <Table.Cell
                        key={`${rank}-${fixtureIndex}`}
                        className="px-0.5 py-1.5 text-center"
                      >
                        <span className="flex justify-center">
                          <TipMark tip={tip} fixture={fixtures[fixtureIndex]} />
                        </span>
                      </Table.Cell>
                    ))}
                  </Table.Row>
                );
              })}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
        <Table.Footer className="flex items-center justify-between px-4 py-3 text-sm text-muted">
          <span>
            {first} to {last} of {filteredMembers.length} members
          </span>
          <span className="flex items-center gap-3">
            <Button
              variant="ghost"
              isDisabled={page === 0}
              onPress={() => setPage((value) => Math.max(0, value - 1))}
              className="h-8 gap-1 px-1 text-accent disabled:text-muted"
            >
              <ChevronLeft className="size-4" /> Prev
            </Button>
            <Button
              variant="ghost"
              isDisabled={page + 1 >= pageCount}
              onPress={() =>
                setPage((value) => Math.min(pageCount - 1, value + 1))
              }
              className="h-8 gap-1 px-1 text-accent disabled:text-muted"
            >
              Next <ChevronRight className="size-4" />
            </Button>
          </span>
        </Table.Footer>
      </Table>
    </div>
  );
}
