import Image from "next/image";

const navigationItems = [
  ["Home", "home.svg"],
  ["Games", "games.svg"],
  ["Tipping", "tipping.svg"],
  ["The Hub", "hub.svg"],
  ["Rewards", "rewards.svg"],
] as const;

type BottomNavigationProps = {
  isOpen: boolean;
  bottomPosition?: "bottom-4" | "bottom-5";
};

export function BottomNavigation({
  isOpen,
  bottomPosition = "bottom-4",
}: BottomNavigationProps) {
  return (
    <nav
      aria-label="Main navigation"
      aria-hidden={isOpen}
      className={`absolute ${bottomPosition} inset-x-2 flex h-[76px] items-center justify-center gap-0.5 rounded-full bg-[rgb(0_47_121/60%)] px-4 backdrop-blur-[6px] transition-all duration-300 ease-out motion-reduce:transition-none ${isOpen ? "pointer-events-none translate-y-[20px] opacity-0" : "translate-y-0 opacity-100"}`}
    >
      {navigationItems.map(([label, icon]) => {
        const isCurrent = label === "Tipping";

        return (
          <span
            key={label}
            aria-current={isCurrent ? "page" : undefined}
            className={`flex flex-1 flex-col items-center gap-1 py-4 text-xs whitespace-nowrap ${isCurrent ? "text-accent" : "text-foreground"}`}
          >
            <Image
              src={`/mberx/figma/navigation/${icon}`}
              alt=""
              aria-hidden="true"
              width={24}
              height={24}
              className="size-6"
            />
            {label}
          </span>
        );
      })}
    </nav>
  );
}
