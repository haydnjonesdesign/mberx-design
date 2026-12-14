"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Button, Input } from "@heroui/react";
import { Send } from "lucide-react";

type ChatComposerProps = {
  isOpen: boolean;
  onSend: (message: string) => void;
};

export function ChatComposer({ isOpen, onSend }: ChatComposerProps) {
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;

    onSend(text);
    setDraft("");
    inputRef.current?.focus();
  }

  return (
    <form
      className={`flex items-center gap-4 ${isOpen ? "" : "hidden"}`}
      onSubmit={handleSubmit}
    >
      <Input
        ref={inputRef}
        aria-label="Chat message"
        placeholder="Start chatting"
        className="flex-1 rounded-xl text-sm"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && event.nativeEvent.isComposing) {
            event.preventDefault();
          }
        }}
      />
      <Button
        type="submit"
        isIconOnly
        aria-label="Send message"
        aria-disabled={!draft.trim()}
      >
        <Send className="size-4" />
      </Button>
    </form>
  );
}
