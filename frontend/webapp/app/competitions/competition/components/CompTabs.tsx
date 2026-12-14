import { Tabs } from "@heroui/react";
import { House, User, Gift } from "lucide-react";
import type { ReactNode } from "react";

type Section = {
  id: "home" | "members" | "prizes";
  icon: ReactNode;
  label: string;
  href?: string;
};

const sections: Section[] = [
  {
    id: "home",
    icon: <House className="size-4" />,
    label: "Home",
    href: "/mberx/competitions/competition",
  },
  {
    id: "members",
    icon: <User className="size-4" />,
    label: "Members",
    href: "/mberx/competitions/competition/members",
  },
  { id: "prizes", icon: <Gift className="size-4" />, label: "Prizes" },
];

export function CompTabs({ selected }: { selected: Section["id"] }) {
  return (
    <Tabs variant="secondary" selectedKey={selected} className="h-[30px]">
      <Tabs.ListContainer className="h-full bg-transparent px-4">
        <Tabs.List
          aria-label="Competition sections"
          className="h-[29px] w-full"
        >
          {sections.map(({ id, icon, label, href }) => (
            <Tabs.Tab
              key={id}
              id={id}
              href={href}
              className={`h-full flex-1 gap-1.5 px-0 pb-1.5`}
            >
              {icon}
              {label}
              <Tabs.Indicator />
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs.ListContainer>
    </Tabs>
  );
}
