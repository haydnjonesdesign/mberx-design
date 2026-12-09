"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Avatar, Button, Input, Sheet, Surface } from "@heroui/react";
import { CompIcon, compImage } from "./competition-assets";

// Static examples from the design, not live players, scoring or moderation.
const demoMessages = [
  {
    name: "Jase_R",
    text: "That pack mark at the G! Give him the car 🚗",
    time: "5h",
    reactions: "🤯👏🔥",
    image: "imgMitchKHeroUiAvatar",
    colour: "#ec4899",
  },
  {
    name: "Ella_T",
    text: "Blues need cleaner entries inside 50 tonight! 🏉",
    time: "4h",
    reactions: "👀🙌",
    image: "imgMitchKHeroUiAvatar1",
    colour: "#ec4899",
  },
  {
    name: "Lachie_D",
    text: "That tackle saved a certain goal. Huge effort! 💪",
    time: "3h",
    reactions: "😤👏🏉",
    image: "imgMitchKHeroUiAvatar2",
    colour: "#f97316",
  },
  {
    name: "MberX",
    text: "🎉🎉🎉 EllieAtTheG had a perfect round.\n8/8 tips with a margin of 2. Woot woot.",
    time: "2h",
    reactions: "🔥",
    image: "imgMitchKHeroUiAvatar3",
    colour: "var(--accent)",
  },
  {
    name: "Priya_S",
    text: "Who’s your tip for the flag? I’m backing the Lions 🏆",
    time: "2h",
    reactions: "🤔👀⚡",
    image: "imgMitchKHeroUiAvatar4",
    colour: "#d946ef",
  },
  {
    name: "Noah_B",
    text: "Nothing beats a close one at the ’G on a Friday! 🙌",
    time: "1h",
    reactions: "🔥👏",
    image: "imgMitchKHeroUiAvatar5",
    colour: "#3b82f6",
  },
];

// Figma lays emoji out at 1em; browsers use the colour-emoji font's own
// advance (~1.23em). Tightening emoji runs keeps line breaks on the design's.
const emojiPattern = new RegExp(
  "(\\p{Extended_Pictographic}+(?:\\u200D\\p{Extended_Pictographic}+|\\uFE0F)*)",
  "gu",
);

function EmojiText({ text }: { text: string }) {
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

const reactionPill =
  "absolute bottom-[-11px] rounded-full border border-border bg-surface px-1.5 py-0.5 text-xs";

function BottomNavigation() {
  return (
    <nav
      aria-label="Main navigation"
      className="absolute bottom-4 left-2 right-2 flex h-[76px] items-center justify-center gap-0.5 rounded-full bg-[rgb(0_47_121/60%)] backdrop-blur-[6px]"
    >
      {[
        ["Home", "imgMaterialIcons"],
        ["Games", "imgMdiGamepadVariantOutline"],
        ["Tipping", "imgMaterialIcons1"],
        ["The Hub", "imgMaterialIcons2"],
        ["Rewards", "imgMaterialIcons3"],
      ].map(([label, icon]) => (
        <span
          key={label}
          className={`flex flex-col items-center gap-1 px-2 py-4 text-xs whitespace-nowrap ${label === "Tipping" ? "text-accent" : ""}`}
        >
          <CompIcon name={icon} size={24} />
          {label}
        </span>
      ))}
    </nav>
  );
}

export function ChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const messageLog = useRef<HTMLDivElement>(null);
  const expandedInput = useRef<HTMLInputElement>(null);
  const restoringFocus = useRef(false);

  function changeOpen(open: boolean) {
    if (!open) restoringFocus.current = true;
    setIsOpen(open);
    setNotice("");
  }

  function scrollToNewest() {
    const log = messageLog.current;
    if (log) log.scrollTop = log.scrollHeight;
  }

  useEffect(() => {
    if (isOpen) scrollToNewest();
  }, [isOpen, messages]);

  function sendMessage(event: React.FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((previous) => [...previous, text]);
    setDraft("");
    expandedInput.current?.focus();
  }

  return (
    <>
      <Surface
        className="fixed bottom-0 left-1/2 z-20 h-[210px] w-full max-w-sm -translate-x-1/2 rounded-t-2xl bg-overlay p-6 shadow-[inset_0_0_1px_var(--overlay-shadow)]"
        aria-label="Competition chat"
      >
        <span
          className="absolute top-2 left-[calc(50%_-_18px)] h-1 w-9 rounded-sm bg-border"
          aria-hidden="true"
        />
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            className="flex h-6 min-h-6 gap-2 rounded-none bg-transparent p-0 text-[16px] font-semibold text-foreground"
            onPress={() => changeOpen(true)}
            aria-label="Expand chat"
            aria-expanded={isOpen}
          >
            <CompIcon name="imgMessageCircle" size={24} />
            Chat
          </Button>
          <span className="flex items-center gap-1 text-sm">
            <CompIcon name="imgEllipse1" size={5} />
            <CompIcon name="imgMessagesSquare" />
            {3 + messages.length}
          </span>
        </div>
        <div className="flex items-start gap-4 py-3">
          <Input
            aria-label="Chat message"
            aria-haspopup="dialog"
            placeholder="Start chatting"
            className="h-9 min-h-9 min-w-0 flex-1 rounded-xl bg-field px-3 py-2 text-sm placeholder:text-muted"
            value={draft}
            readOnly
            onPointerDown={() => {
              restoringFocus.current = false;
              changeOpen(true);
            }}
            onFocus={() => {
              if (restoringFocus.current) {
                restoringFocus.current = false;
                return;
              }
              changeOpen(true);
            }}
          />
          <Button
            isIconOnly
            aria-label="Open chat to send a message"
            className="size-8 min-h-8 min-w-8 rounded-full p-0"
            onPress={() => changeOpen(true)}
          >
            <CompIcon name="imgSend" />
          </Button>
        </div>
        <BottomNavigation />
      </Surface>
      <Sheet
        isOpen={isOpen}
        onOpenChange={changeOpen}
        onAnimationEnd={(open) => {
          if (open) scrollToNewest();
        }}
      >
        <Sheet.Backdrop className="z-50 bg-backdrop">
          <Sheet.Content className="mx-auto h-[calc(100dvh_-_40px)] max-h-[calc(100%_-_40px)] w-full max-w-[480px]">
            <Sheet.Dialog
              className="h-full rounded-t-2xl bg-overlay px-6 pt-6 pb-[112px] text-foreground"
              aria-label="Competition chat"
            >
              <Sheet.Handle className="absolute top-0 left-[calc(50%_-_24px)] h-5 w-12 px-1.5 py-2 [&>span]:h-1 [&>span]:w-9 [&>span]:rounded-sm [&>span]:bg-border" />
              <Button
                variant="ghost"
                aria-label="Collapse chat"
                onPress={() => changeOpen(false)}
                className="absolute top-0 left-[calc(50%_-_30px)] h-6 min-h-6 w-[60px] min-w-[60px] bg-transparent p-0"
              />
              <Sheet.Header className="flex h-8 shrink-0 flex-row items-center justify-between gap-2 p-0">
                <Sheet.Heading className="flex items-center gap-2 text-base font-semibold!">
                  <CompIcon name="expanded-imgMessageCircle" size={24} />
                  Chat
                </Sheet.Heading>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    className="h-8 min-h-8 rounded-2xl px-3 py-1.5 text-sm"
                    onPress={() =>
                      setNotice(
                        "Chat rules are not available in this prototype.",
                      )
                    }
                  >
                    Rules
                  </Button>
                  <Button
                    isIconOnly
                    variant="secondary"
                    className="size-8 min-h-8 min-w-8 rounded-2xl p-0 text-sm"
                    aria-label="Chat settings"
                    onPress={() =>
                      setNotice(
                        "Chat settings are not available in this prototype.",
                      )
                    }
                  >
                    <CompIcon name="expanded-imgSettings" />
                  </Button>
                </div>
              </Sheet.Header>
              {notice && (
                <div
                  className="absolute top-[62px] left-6 right-6 z-[2] rounded-xl border border-border bg-default p-2 text-xs"
                  role="status"
                >
                  {notice}
                  <Button
                    variant="ghost"
                    size="sm"
                    onPress={() => setNotice("")}
                  >
                    Dismiss
                  </Button>
                </div>
              )}
              <Sheet.Body
                className="min-h-0 flex-1 overscroll-contain p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                ref={messageLog}
                role="log"
                aria-label="Chat messages"
                aria-live="polite"
                aria-relevant="additions"
              >
                <div className="flex flex-col gap-4 pb-4 pr-4">
                  {demoMessages.map((message) => (
                    <Fragment key={message.name}>
                      <article className="relative flex items-start gap-2 text-xs">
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
                            <Avatar.Image
                              src={compImage(`expanded-${message.image}`)}
                              alt=""
                            />
                            <Avatar.Fallback>{message.name[0]}</Avatar.Fallback>
                          </Avatar>
                        )}
                        <div
                          className={`min-w-0 flex-1 whitespace-pre-line rounded-xl border px-2 pt-1.5 pb-4 [overflow-wrap:anywhere] ${message.name === "MberX" ? "border-surface shadow-[0_0_6px_1px_var(--accent)]" : "border-border"}`}
                        >
                          <p
                            className="mb-0.5 font-semibold"
                            style={{ color: message.colour }}
                          >
                            {message.name}
                          </p>
                          <p>
                            <EmojiText text={message.text} />
                          </p>
                        </div>
                        <span className="shrink-0 text-xs text-muted">
                          {message.time}
                        </span>
                        <span
                          className={`${reactionPill} left-[60px]`}
                          aria-label={`Reactions: ${message.reactions}`}
                        >
                          <EmojiText text={message.reactions} />
                        </span>
                      </article>
                      {message.name === "Priya_S" && (
                        <p className="pt-1.5 text-center text-xs text-muted">
                          EllieAtTheG has been muted.
                        </p>
                      )}
                    </Fragment>
                  ))}
                </div>
                <div className="flex flex-col gap-6 py-3 pl-10">
                  <article className="relative flex gap-2 text-xs">
                    <span className="shrink-0 text-xs text-muted">now</span>
                    <p className="min-w-0 flex-1 rounded-xl border border-border bg-default px-2 pt-1.5 pb-4 [overflow-wrap:anywhere]">
                      <EmojiText
                        text={
                          "Pies by a kick tonight. My heart can’t take it 😂"
                        }
                      />
                    </p>
                    <span className={`${reactionPill} right-[21px]`}>
                      <EmojiText text="😅" />
                    </span>
                  </article>
                  {messages.map((message, index) => (
                    <article
                      key={index}
                      className="relative flex gap-2 text-xs"
                      aria-label="Your message"
                    >
                      <span className="shrink-0 text-xs text-muted">now</span>
                      <p className="min-w-0 flex-1 rounded-xl border border-border bg-default px-2 pt-1.5 pb-4 [overflow-wrap:anywhere]">
                        <EmojiText text={message} />
                      </p>
                    </article>
                  ))}
                </div>
              </Sheet.Body>
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 47,
                  left: 24,
                  right: 24,
                  height: 80,
                  pointerEvents: "none",
                  background: "var(--surface)",
                  maskImage: "url('/competitions/expanded-imgLayer.svg')",
                  maskSize: "100% 80px",
                  transform: "rotate(180deg)",
                }}
              />
              <form
                className="flex shrink-0 items-start gap-4"
                onSubmit={sendMessage}
              >
                <Input
                  ref={expandedInput}
                  autoFocus
                  aria-label="Chat message"
                  placeholder="Start chatting"
                  className="h-9 min-h-9 min-w-0 flex-1 rounded-xl bg-field px-3 py-2 text-sm placeholder:text-muted"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && event.nativeEvent.isComposing)
                      event.preventDefault();
                  }}
                />
                <Button
                  type="submit"
                  isIconOnly
                  aria-label="Send message"
                  aria-disabled={!draft.trim()}
                  className="size-8 min-h-8 min-w-8 rounded-full p-0"
                >
                  <CompIcon name="expanded-imgSend" />
                </Button>
              </form>
              <BottomNavigation />
            </Sheet.Dialog>
          </Sheet.Content>
        </Sheet.Backdrop>
      </Sheet>
    </>
  );
}
