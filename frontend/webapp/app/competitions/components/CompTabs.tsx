import { Tabs } from "@heroui/react";
import { CompIcon } from "../competition-assets";

type Section = {
  id: "home" | "members" | "prizes";
  icon: string;
  label: string;
  href?: string;
};

const sections: Section[] = [
  { id: "home", icon: "imgHouse", label: "Home", href: "/competitions" },
  {
    id: "members",
    icon: "imgUser",
    label: "Members",
    href: "/competitions/members",
  },
  { id: "prizes", icon: "imgGift", label: "Prizes" },
];

/** Muted icon tint for the tabs that are not current. */
const iconTint =
  "[&:not([data-selected=true])_img]:[filter:invert(70%)_sepia(13%)_saturate(468%)_hue-rotate(176deg)_brightness(91%)_contrast(87%)] [&[data-selected=true]_img]:invert";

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
              className={`h-full flex-1 gap-1.5 px-0 pb-1.5 ${iconTint}`}
            >
              <CompIcon name={icon} />
              {label}
              <Tabs.Indicator />
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs.ListContainer>
    </Tabs>
  );
}
