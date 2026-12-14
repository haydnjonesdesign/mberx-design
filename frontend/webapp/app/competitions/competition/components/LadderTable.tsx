"use client";

import { Avatar, Button, SearchField, Table } from "@heroui/react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  Trophy,
} from "lucide-react";
import { useMemo, useState } from "react";
import { compImage } from "../../competition-assets";

type Player = {
  name: string;
  team?: string;
  avatar: number;
  total: number;
  margin: number;
  bestRound: number;
  movement: "up" | "down" | "same";
  you?: boolean;
};

// Static prototype data matching the Figma ladder; not live comp scores.
const players: Player[] = [
  {
    name: "Ethan",
    avatar: 1,
    total: 36,
    margin: 104,
    bestRound: 8,
    movement: "up",
  },
  {
    name: "Maya",
    team: "Go Pies",
    avatar: 2,
    total: 36,
    margin: 118,
    bestRound: 1,
    movement: "down",
  },
  {
    name: "Jack",
    team: "Admin",
    avatar: 3,
    total: 36,
    margin: 142,
    bestRound: 6,
    movement: "same",
  },
  {
    name: "Oliver",
    avatar: 4,
    total: 36,
    margin: 149,
    bestRound: 4,
    movement: "down",
  },
  {
    name: "Amelia",
    team: "Bont4Brownlow",
    avatar: 5,
    total: 36,
    margin: 171,
    bestRound: 6,
    movement: "up",
  },
  {
    name: "Grace",
    avatar: 6,
    total: 36,
    margin: 174,
    bestRound: 5,
    movement: "same",
  },
  {
    name: "Lucas",
    avatar: 7,
    total: 36,
    margin: 183,
    bestRound: 0,
    movement: "same",
  },
  {
    name: "Zoe",
    team: "Pendles!!!",
    avatar: 8,
    total: 35,
    margin: 120,
    bestRound: 1,
    movement: "up",
  },
  {
    name: "Isla",
    avatar: 9,
    total: 35,
    margin: 145,
    bestRound: 4,
    movement: "down",
  },
  {
    name: "Noah",
    avatar: 10,
    total: 34,
    margin: 195,
    bestRound: 14,
    movement: "up",
    you: true,
  },
  {
    name: "Liam",
    avatar: 1,
    total: 33,
    margin: 208,
    bestRound: 6,
    movement: "up",
  },
  {
    name: "Sophia",
    team: "The Mighty West",
    avatar: 2,
    total: 32,
    margin: 224,
    bestRound: 3,
    movement: "same",
  },
  {
    name: "Mason",
    avatar: 3,
    total: 31,
    margin: 241,
    bestRound: 0,
    movement: "up",
  },
  {
    name: "Ava",
    avatar: 5,
    total: 30,
    margin: 259,
    bestRound: 8,
    movement: "same",
  },
  {
    name: "Leo",
    avatar: 4,
    total: 29,
    margin: 278,
    bestRound: 4,
    movement: "down",
  },
  {
    name: "Ruby",
    team: "Carn the Deez",
    avatar: 8,
    total: 29,
    margin: 242,
    bestRound: 5,
    movement: "up",
  },
  {
    name: "Finn",
    team: "Moderator",
    avatar: 6,
    total: 28,
    margin: 247,
    bestRound: 2,
    movement: "up",
  },
  {
    name: "Chloe",
    avatar: 9,
    total: 27,
    margin: 253,
    bestRound: 6,
    movement: "up",
  },
  {
    name: "Cooper",
    avatar: 7,
    total: 26,
    margin: 261,
    bestRound: 1,
    movement: "same",
  },
  {
    name: "Hunter",
    avatar: 10,
    total: 25,
    margin: 269,
    bestRound: 7,
    movement: "down",
  },
  {
    name: "Harper",
    avatar: 2,
    total: 24,
    margin: 275,
    bestRound: 5,
    movement: "same",
  },
  {
    name: "Charlie",
    avatar: 4,
    total: 23,
    margin: 282,
    bestRound: 3,
    movement: "down",
  },
  {
    name: "Isabella",
    avatar: 5,
    total: 22,
    margin: 291,
    bestRound: 4,
    movement: "up",
  },
  {
    name: "Jack",
    avatar: 3,
    total: 21,
    margin: 299,
    bestRound: 2,
    movement: "same",
  },
  {
    name: "Evie",
    avatar: 8,
    total: 20,
    margin: 305,
    bestRound: 1,
    movement: "down",
  },
  {
    name: "Archie",
    avatar: 1,
    total: 19,
    margin: 311,
    bestRound: 3,
    movement: "up",
  },
  {
    name: "Mia",
    avatar: 9,
    total: 18,
    margin: 320,
    bestRound: 2,
    movement: "same",
  },
  {
    name: "Henry",
    avatar: 6,
    total: 17,
    margin: 329,
    bestRound: 4,
    movement: "down",
  },
  {
    name: "Ella",
    avatar: 7,
    total: 16,
    margin: 337,
    bestRound: 1,
    movement: "up",
  },
  {
    name: "Max",
    avatar: 10,
    total: 15,
    margin: 348,
    bestRound: 0,
    movement: "same",
  },
];

const movementIcon = {
  up: <ArrowUp className="size-3.5 text-success" aria-label="Moved up" />,
  down: <ArrowDown className="size-3.5 text-danger" aria-label="Moved down" />,
  same: <Minus className="size-3.5 text-muted" aria-label="No movement" />,
};

export function LadderTable() {
  const [query, setQuery] = useState("");
  const [sortDirection, setSortDirection] = useState<
    "ascending" | "descending" | null
  >(null);
  const [page, setPage] = useState(0);
  const filteredPlayers = useMemo(() => {
    const matches = players.filter((player) =>
      `${player.name} ${player.team ?? ""}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    );
    if (!sortDirection) return matches;
    return [...matches].sort((a, b) =>
      sortDirection === "ascending"
        ? a.total - b.total || a.margin - b.margin
        : b.total - a.total || a.margin - b.margin,
    );
  }, [sortDirection, query]);
  const pageCount = Math.max(1, Math.ceil(filteredPlayers.length / 20));
  const visiblePlayers = filteredPlayers.slice(page * 20, (page + 1) * 20);
  const first = filteredPlayers.length ? page * 20 + 1 : 0;
  const last = Math.min((page + 1) * 20, filteredPlayers.length);

  function updateQuery(value: string) {
    setQuery(value);
    setPage(0);
  }

  return (
    <div className="flex flex-col gap-3" aria-label="Competition ladder">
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
          aria-label={`Sort by total points ${sortDirection === "ascending" ? "descending" : "ascending"}`}
          className="size-9 min-w-9 rounded-3xl"
          onPress={() =>
            setSortDirection((value) =>
              value === "ascending" ? "descending" : "ascending",
            )
          }
        >
          <ArrowUpDown className="size-4 text-accent" />
        </Button>
      </div>

      <Table className="pt-1 [&_tbody_tr:hover_td]:bg-surface">
        <Table.ScrollContainer className="[scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <Table.Content
            aria-label="Competition ladder, demo data"
            className="w-[519px] table-fixed [&_td]:border-separator/50 [&_tr:last-child_td]:border-b-0"
          >
            <Table.Header>
              <Table.Column
                isRowHeader
                className="w-[201px] ps-4 pe-2 text-start font-semibold leading-3 after:hidden"
              >
                Member
              </Table.Column>
              <Table.Column className="w-16 px-2 text-center font-semibold leading-3 after:hidden">
                Total
              </Table.Column>
              <Table.Column className="w-[58px] px-2 text-center font-semibold leading-3 after:hidden">
                <span className="inline-flex items-center gap-1">
                  R7 <Trophy className="size-3" />
                </span>
              </Table.Column>
              <Table.Column
                className="w-[58px] px-2 after:hidden"
                aria-label=" "
              />
              <Table.Column
                className="w-[58px] px-2 after:hidden"
                aria-label=" "
              />
              <Table.Column
                className="w-[76px] px-2 after:hidden"
                aria-label=" "
              />
            </Table.Header>
            <Table.Body
              renderEmptyState={() => (
                <div className="p-4 text-center text-sm text-muted">
                  No members found.
                </div>
              )}
            >
              {visiblePlayers.map((player) => {
                const rank = players.indexOf(player) + 1;
                return (
                  <Table.Row
                    key={`${rank}-${player.name}`}
                    id={rank}
                    className="h-12"
                  >
                    <Table.Cell
                      className={`ps-4 pe-2 py-1.5 text-start ${player.you ? "text-accent" : ""}`}
                    >
                      <span className="flex items-center gap-1">
                        <span className="flex items-center">
                          <span className="flex h-4 min-w-4 items-center justify-center">
                            {movementIcon[player.movement]}
                          </span>
                          <span
                            className={`w-5 text-center text-sm font-medium ${player.you ? "" : "text-foreground"}`}
                          >
                            {rank}
                          </span>
                        </span>
                        <span className="flex min-w-0 items-center gap-2">
                          <Avatar className="size-8 shrink-0">
                            <Avatar.Image
                              src={compImage(`imgMemberAvatar${player.avatar}.png`)}
                              alt=""
                            />
                            <Avatar.Fallback>{player.name[0]}</Avatar.Fallback>
                          </Avatar>
                          <span className="flex min-w-0 flex-col">
                            <span
                              className={`truncate text-sm font-medium ${player.you ? "" : "text-foreground"}`}
                            >
                              {player.name}
                            </span>
                            {player.team && (
                              <span className="truncate text-xs text-muted">
                                {player.team}
                              </span>
                            )}
                          </span>
                        </span>
                      </span>
                    </Table.Cell>
                    <Table.Cell
                      className={`px-2 py-1.5 text-end ${player.you ? "text-accent" : ""}`}
                    >
                      <span
                        className={`flex flex-col items-center text-sm font-medium leading-4 ${player.you ? "" : "text-foreground"}`}
                      >
                        {player.total}
                        <span className="text-xs font-normal text-muted">
                          ({player.margin})
                        </span>
                      </span>
                    </Table.Cell>
                    <Table.Cell
                      className={`px-2 py-1.5 text-center text-sm font-medium ${player.you ? "text-accent" : "text-foreground"}`}
                    >
                      <span className="inline-flex items-center justify-center gap-1">
                        {player.bestRound}
                        {player.bestRound >= 8 && <Trophy className="size-3" />}
                      </span>
                    </Table.Cell>
                    <Table.Cell className="px-2 py-1.5" />
                    <Table.Cell className="px-2 py-1.5" />
                    <Table.Cell className="px-2 py-1.5" />
                  </Table.Row>
                );
              })}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
        <Table.Footer className="flex items-center justify-between px-4 py-3 text-sm text-muted">
          <span>
            {first} to {last} of {filteredPlayers.length} members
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
