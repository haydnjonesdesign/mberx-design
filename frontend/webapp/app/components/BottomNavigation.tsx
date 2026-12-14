import Image from "next/image";
import { compImage } from "../competitions/competition-assets";

const navigationItems = [
  ["Home", "imgMaterialIcons.svg"],
  ["Games", "imgMdiGamepadVariantOutline.svg"],
  ["Tipping", "imgMaterialIcons1.svg"],
  ["The Hub", "imgMaterialIcons2.svg"],
  ["Rewards", "imgMaterialIcons3.svg"],
] as const;

export function BottomNavigation({ isOpen }: { isOpen: boolean }) {
  return (
    <nav
      aria-label="Main navigation"
      aria-hidden={isOpen}
      className={`absolute bottom-4 left-2 right-2 flex h-[76px] items-center justify-center gap-0.5 rounded-full bg-[rgb(0_47_121/60%)] backdrop-blur-[6px] transition-all duration-300 ease-out motion-reduce:transition-none ${isOpen ? "pointer-events-none translate-y-[20px] opacity-0" : "translate-y-0 opacity-100"}`}
    >
      {navigationItems.map(([label, icon]) => (
        <span
          key={label}
          className={`flex flex-col items-center gap-1 px-2 py-4 text-xs whitespace-nowrap ${label === "Tipping" ? "text-accent" : ""}`}
        >
          <Image
            src={compImage(icon)}
            alt=""
            width={24}
            height={24}
            aria-hidden="true"
          />
          {label}
        </span>
      ))}
    </nav>
  );
}
