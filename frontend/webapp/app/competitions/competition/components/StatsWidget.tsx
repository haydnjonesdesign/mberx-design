import { Avatar, Surface } from "@heroui/react";
import { Circle } from "lucide-react";
import { compImage } from "../../competition-assets";

function PlayerAvatar({ image, size = 24 }: { image: string; size?: number }) {
  return (
    <Avatar
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        ...(image === "imgAvatar.png" ? { background: "white" } : {}),
      }}
    >
      <Avatar.Image src={compImage(image)} alt="" />
      <Avatar.Fallback>J</Avatar.Fallback>
    </Avatar>
  );
}

function PlayerStat({
  label,
  name,
  score,
  image,
  className,
}: {
  label: string;
  name: string;
  score: string;
  image: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-1 ${className ?? ""}`}>
      <span className="block text-[10px] font-semibold leading-[13px] text-muted">
        {label}
      </span>
      <div className="flex items-center gap-1.5">
        <PlayerAvatar image={image} />
        <div>
          <p className="text-[10px] font-bold leading-3">{name}</p>
          <small className="block text-[10px] leading-[13px] text-muted">
            {score}
          </small>
        </div>
      </div>
    </div>
  );
}

export function StatsWidget() {
  return (
    <Surface
      className="h-[191px] rounded-3xl bg-surface px-4 pt-3.5 pb-[22px]"
      aria-label="Competition statistics, demo data"
    >
      <div className="grid grid-cols-2 border-b border-border pb-1.5">
        <div className="flex flex-col gap-1.5">
          <span className="block text-[10px] font-bold leading-[10px] text-muted">
            Your rank
          </span>
          <strong className="text-[16px] font-extrabold italic leading-[18px]">
            57684/64K
          </strong>
        </div>
        <PlayerStat
          label="Leader"
          name="Jack"
          score="36 (102)"
          image="imgAvatar3.png"
          className="border-l border-border pl-2"
        />
      </div>
      <div className="grid grid-cols-2 border-b border-border py-2">
        <PlayerStat
          label="Last Round Winner"
          name="BobSnail"
          score="8/8"
          image="imgAvatar1.png"
        />
        <PlayerStat
          label="Last Round Wooden Spoon"
          name="FrankyTwoShoes"
          score="1/8"
          image="imgAvatar2.png"
          className="border-l border-border pl-2"
        />
      </div>
      <div className="grid grid-cols-5 pt-2">
        <div className="flex flex-col items-center gap-0.5 text-center">
          <span className="text-[10px] font-bold leading-[13px] text-muted">
            Most Tipped
            <br />
            Correct
          </span>
          <div className="relative size-5">
            <Avatar className="size-5">
              <Avatar.Image
                src={compImage("imgClub.png")}
                alt="Most tipped correct team"
              />
            </Avatar>
            <Circle
              size={20}
              strokeWidth={0.5}
              aria-hidden="true"
              className="absolute inset-0 text-white"
            />
          </div>
        </div>
        <div className="flex flex-col items-center gap-0.5 border-l border-border text-center">
          <span className="text-[10px] font-bold leading-[13px] text-muted">
            Avg Tips
            <br />
            Per Round
          </span>
          <strong className="text-xs font-semibold">7</strong>
        </div>
        <div className="flex flex-col items-center gap-0.5 border-l border-border text-center">
          <span className="text-[10px] font-bold leading-[13px] text-muted">
            Best
            <br />
            Tipper Avg
          </span>
          <strong className="text-xs font-semibold">6</strong>
        </div>
        <div className="flex flex-col items-center gap-0.5 border-l border-border text-center">
          <span className="text-[10px] font-bold leading-[13px] text-muted">
            Worst
            <br />
            Tipper Avg
          </span>
          <strong className="text-xs font-semibold">3</strong>
        </div>
        <div className="flex flex-col items-center gap-0.5 border-l border-border text-center">
          <span className="text-[10px] font-bold leading-[13px] text-muted">
            Most Tipped
            <br />
            Incorrect
          </span>
          <div className="relative size-5">
            <Avatar className="size-5">
              <Avatar.Image
                src={compImage("imgClub1.png")}
                alt="Most tipped incorrect team"
              />
            </Avatar>
            <Circle
              size={20}
              strokeWidth={0.5}
              aria-hidden="true"
              className="absolute inset-0 text-white"
            />
          </div>
        </div>
      </div>
    </Surface>
  );
}
