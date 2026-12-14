"use client";

import { Button, ToggleButton, ToggleButtonGroup } from "@heroui/react";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Circle } from "lucide-react";

export function Round() {
  const [round, setRound] = useState(13);
  const visibleRounds = Array.from(
    { length: 5 },
    (_, index) => round - 2 + index,
  );

  return (
    <div className="flex flex-col items-center border-b border-border py-4 gap-3">
      <span className="text-sm font-semibold leading-[14px]">Round</span>
      <div className="flex items-center gap-1">
        <Button
          isIconOnly
          variant="outline"
          aria-label="Previous round"
          className="size-12 min-w-12 rounded-full"
          onPress={() => setRound((value) => Math.max(1, value - 1))}
        >
          <ChevronLeft size={16} aria-hidden="true" />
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
              className={`relative flex flex-col gap-0 size-12 min-w-12 rounded-full text-sm font-semibold leading-4 ${round === number ? "text-accent" : "text-muted"}`}
            >
              {round === number && <span className="" />}
              <span className="relative">{number}</span>
              {number === 13 && (
                <Circle
                  fill="currentColor"
                  stroke="none"
                  aria-label="Current round"
                  className="text-accent size-1.5"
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
          <ChevronRight size={16} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
