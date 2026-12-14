import Image from "next/image";
import { compImage } from "../competition-assets";
import { Card, Table } from "@heroui/react";

export type CompetitionInsight = {
  title: string;
  venue: string;
  team: string;
  ladder: string;
  form: string[][];
  percentage: string;
  club: string;
  awayClub: string;
  recent: string[];
};

function TeamForm({ form }: { form: string[][] }) {
  return (
    <div
      className="flex gap-1"
      aria-label="Last five results, oldest to latest"
    >
      {form.map(([image, result], index) => (
        <span
          key={`${image}-${index}`}
          className="flex flex-col items-center gap-0.5"
        >
          <span className="relative size-3.5">
            <Image
              src={compImage(image)}
              alt=""
              width={14}
              height={14}
              className="size-3.5 rounded-full object-cover border"
            />
          </span>
          <span className="text-[10px] leading-3">{result}</span>
        </span>
      ))}
    </div>
  );
}

function TeamCell({
  club,
  team,
  ladder,
  highlight = false,
}: {
  club: string;
  team: string;
  ladder: string;
  highlight?: boolean;
}) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Image
        src={compImage(club)}
        alt=""
        width={32}
        height={32}
        className="rounded-full object-cover border border-white size-6"
      />
      <span className="text-xs leading-4">
        <span
          className={`block truncate ${highlight ? "font-medium text-accent" : ""}`}
        >
          {team}
        </span>
        <span className="block text-muted">{ladder}</span>
      </span>
    </span>
  );
}

export function InsightCard({ insight }: { insight: CompetitionInsight }) {
  return (
    <section aria-label={insight.title} className="flex flex-col gap-2">
      <h3 className="text-xs font-semibold leading-[14px] text-muted">
        {insight.title}
      </h3>
      <Table>
        <Table.ScrollContainer className="">
          <Table.Content aria-label={`${insight.title} fixture insights`}>
            <Table.Header className="h-9">
              <Table.Column
                isRowHeader
                className="w-[182px] text-[10px] after:hidden"
              >
                <span className="block truncate">{insight.venue}</span>
              </Table.Column>
              <Table.Column className="w-26 px-2 py-0 text-[10px] font-semibold leading-3 after:hidden">
                Last 5 → Latest
              </Table.Column>
              <Table.Column className="w-11 px-2 py-0 text-center text-[10px] font-semibold leading-3 after:hidden">
                Fav
              </Table.Column>
            </Table.Header>
            <Table.Body>
              <Table.Row>
                <Table.Cell className="px-2 py-3">
                  <TeamCell
                    club={insight.club}
                    team={insight.team}
                    ladder={insight.ladder}
                    highlight
                  />
                </Table.Cell>
                <Table.Cell className="px-2 py-3">
                  <TeamForm form={insight.form} />
                </Table.Cell>
                <Table.Cell className="px-2 py-3 text-center text-xs">
                  {insight.percentage}
                </Table.Cell>
              </Table.Row>
              <Table.Row className="h-14">
                <Table.Cell className="px-2 py-3">
                  <TeamCell
                    club={insight.awayClub}
                    team="Brisbane Lions"
                    ladder="5th"
                  />
                </Table.Cell>
                <Table.Cell className="px-2 py-3">
                  <TeamForm
                    form={insight.recent.map((image, index) => [
                      image,
                      index < 4 ? "W" : "L",
                    ])}
                  />
                </Table.Cell>
                <Table.Cell className="px-2 py-3 text-center text-xs">
                  —
                </Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </section>
  );
}
