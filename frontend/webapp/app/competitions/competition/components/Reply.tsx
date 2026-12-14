import Image from "next/image";
import { Avatar } from "@heroui/react";
import { compImage } from "../../competition-assets";

export type MessageData = {
  name: string;
  text: string;
  time: string;
  reactions: string;
  image: string;
  colour: string;
};

// Figma lays emoji out at 1em; browsers use the colour-emoji font's own
// advance (~1.23em). Tightening emoji runs keeps line breaks on the design's.
const emojiPattern = new RegExp(
  "(\\p{Extended_Pictographic}+(?:\\u200D\\p{Extended_Pictographic}+|\\uFE0F)*)",
  "gu",
);

export function EmojiText({ text }: { text: string }) {
  return (
    <>
      {text.split(emojiPattern).map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} className="tracking-[-0.75px]">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

export const reactionPill =
  "absolute bottom-[-11px] rounded-full border border-border bg-surface px-1.5 py-0.5 text-xs";

export function Reply({ message }: { message: MessageData }) {
  return (
    <>
      <article className="relative flex items-start gap-2 text-sm">
        {message.name === "MberX" ? (
          <span className="relative size-8 shrink-0 rounded-full bg-background">
            <Image
              src={compImage(`expanded-${message.image}`)}
              alt=""
              width={24}
              height={6}
              className="absolute top-[40.63%] left-[12.8%] h-[18.75%] w-[74.4%]"
            />
          </span>
        ) : (
          <Avatar className="size-8 shrink-0">
            <Avatar.Image src={compImage(`expanded-${message.image}`)} alt="" />
            <Avatar.Fallback>{message.name[0]}</Avatar.Fallback>
          </Avatar>
        )}
        <div
          className={`min-w-0 flex-1 whitespace-pre-line rounded-xl border px-2 pt-1.5 ${message.reactions ? "pb-4" : "pb-1.5"} [overflow-wrap:anywhere] ${message.name === "MberX" ? "border-surface shadow-[0_0_6px_1px_var(--accent)]" : "border-border"}`}
        >
          <p className="font-semibold" style={{ color: message.colour }}>
            {message.name}
          </p>
          <p>
            <EmojiText text={message.text} />
          </p>
        </div>
        <span className="shrink-0 text-xs text-muted">{message.time}</span>
        {message.reactions && (
          <span
            className={`${reactionPill} left-[60px]`}
            aria-label={`Reactions: ${message.reactions}`}
          >
            <EmojiText text={message.reactions} />
          </span>
        )}
      </article>
      {message.name === "Priya_S" && (
        <p className="pt-1.5 text-center text-xs text-muted">
          EllieAtTheG has been muted.
        </p>
      )}
    </>
  );
}
