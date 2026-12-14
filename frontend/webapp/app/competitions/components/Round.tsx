"use client";

import Image from "next/image";
import { Button, ToggleButton, ToggleButtonGroup } from "@heroui/react";
import { useState } from "react";
import { compImage } from "../competition-assets";

export function Round() {
  const [round, setRound] = useState(13);
  const visibleRounds = Array.from(
    { length: 5 },
    (_, index) => round - 2 + index,
  );

  return (
    <div className="flex flex-col items-center border-b border-border py-4">
      <span className="text-sm font-semibold leading-[14px]">Round</span>
      <div className="flex items-center gap-1">
        <Button
          isIconOnly
          variant="outline"
          aria-label="Previous round"
          className="size-12 min-w-12 rounded-full"
          onPress={() => setRound((value) => Math.max(1, value - 1))}
        >
          <Image
            src={compImage("home-chevron-left.svg")}
            alt=""
            width={16}
            height={16}
          />
        </Button>
        <ToggleButtonGroup
          aria-label="Round selector"
          selectionMode="single"
          selectedKeys={new Set([String(round)])}
          onSelectionChange={(keys) => {
            if (keys.size > 0) {
              setRound(Number([...keys][0]));
            }
          }}
          isDetached
          className="gap-1"
        >
          {visibleRounds.map((number) => (
            <ToggleButton
              key={number}
              id={String(number)}
              aria-label={`Round ${number}`}
              className={`relative size-12 min-w-12 rounded-full p-0 text-sm font-semibold ${round === number ? "text-accent" : "text-muted"}`}
            >
              {round === number && (
                <span className="absolute inset-2 rounded-lg bg-surface-secondary" />
              )}
              <span className="relative">{number}</span>
              {number === 13 && (
                <Image
                  src={compImage("home-current-dot.svg")}
                  alt="Current round"
                  width={4}
                  height={4}
                  className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2"
                />
              )}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
        <Button
          isIconOnly
          variant="outline"
          aria-label="Next round"
          className="size-12 min-w-12 rounded-full"
          onPress={() => setRound((value) => Math.min(24, value + 1))}
        >
          <Image
            src={compImage("home-chevron-right.svg")}
            alt=""
            width={16}
            height={16}
          />
        </Button>
      </div>
    </div>
  );
}
