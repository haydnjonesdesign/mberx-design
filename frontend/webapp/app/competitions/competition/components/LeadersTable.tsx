import { Avatar, Table } from "@heroui/react";
import { ArrowDown, ArrowUp, Circle, Minus } from "lucide-react";
import { compImage } from "../../competition-assets";
import { members } from "../leaders-data";

const movementIcon = {
  up: <ArrowUp className="text-success size-3.5" />,
  down: <ArrowDown className="text-danger size-3.5" />,
  same: <Minus className="text-muted size-3.5" />,
} as const;

function ClubCrest({ image }: { image: string }) {
  return (
    <span className="relative size-5 shrink-0">
      <Avatar className="size-5">
        <Avatar.Image src={compImage(image)} alt="" />
      </Avatar>
      <Circle
        size={20}
        strokeWidth={0.5}
        aria-hidden="true"
        className="absolute inset-0 text-white"
      />
    </span>
  );
}

export function LeadersTable() {
  return (
    <>
      <Table className="pt-1 [&_tbody_tr:hover_td]:bg-surface">
        <Table.ScrollContainer className="[scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <Table.Content
            aria-label="Members leaderboard, demo data"
            className="table-fixed [&_td]:border-separator/50 [&_tr:last-child_td]:border-b-0"
          >
            <Table.Header>
              <Table.Column
                isRowHeader
                className="w-[223px] ps-4 pe-2 text-start font-semibold leading-3 after:hidden"
              >
                Member
              </Table.Column>
              <Table.Column className="w-[72px] px-2 text-center font-semibold leading-3 after:hidden">
                Score
              </Table.Column>
              <Table.Column className="w-[60px] px-2 text-center leading-3 after:hidden">
                Most tipped
              </Table.Column>
              <Table.Column className="w-[60px] px-2 text-center leading-3 after:hidden">
                Least tipped
              </Table.Column>
              <Table.Column className="w-[56px] px-2 text-center leading-3 after:hidden">
                Best round
              </Table.Column>
              <Table.Column className="w-[76px] ps-2 pe-4 text-center leading-3 after:hidden">
                Perfect rounds
              </Table.Column>
            </Table.Header>
            <Table.Body>
              {members.map((member) => (
                <Table.Row key={member.rank} id={member.rank} className="h-12">
                  <Table.Cell
                    className={`ps-4 pe-2 py-1.5 text-start ${member.isYou ? "text-accent" : ""}`}
                  >
                    <span className="flex items-center gap-1">
                      <span className="flex items-center">
                        <span className="flex h-4 min-w-4 items-center justify-center px-0.5">
                          {movementIcon[member.movement]}
                        </span>
                        <span
                          className={`w-5 text-center text-sm font-medium ${member.isYou ? "" : "text-foreground"}`}
                        >
                          {member.rank}
                        </span>
                      </span>
                      <span className="flex min-w-0 items-center gap-2">
                        <Avatar className="size-8 shrink-0">
                          <Avatar.Image src={compImage(member.avatar)} alt="" />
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
                  <Table.Cell
                    className={`px-2 py-1.5 text-end ${member.isYou ? "text-accent" : ""}`}
                  >
                    <span
                      className={`flex items-baseline justify-end gap-[3px] text-sm font-medium ${member.isYou ? "" : "text-foreground"}`}
                    >
                      {member.score}
                      <span
                        className={`text-xs ${member.isYou ? "" : "text-muted"}`}
                      >
                        ({member.margin})
                      </span>
                    </span>
                  </Table.Cell>
                  <Table.Cell className="px-2 py-1.5">
                    <span className="flex justify-center">
                      <ClubCrest image={member.mostTipped} />
                    </span>
                  </Table.Cell>
                  <Table.Cell className="px-2 py-1.5">
                    <span className="flex justify-center">
                      <ClubCrest image={member.leastTipped} />
                    </span>
                  </Table.Cell>
                  <Table.Cell
                    className={`px-2 py-1.5 text-center text-sm font-medium ${member.isYou ? "text-accent" : "text-foreground"}`}
                  >
                    {member.bestRound}
                  </Table.Cell>
                  <Table.Cell
                    className={`ps-2 pe-4 py-1.5 text-center text-sm font-medium ${member.isYou ? "text-accent" : "text-foreground"}`}
                  >
                    {member.perfectRounds}
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </>
  );
}
