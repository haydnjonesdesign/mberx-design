import {
  AlarmClock,
  Calendar,
  CalendarClock,
  UserPlus,
} from "lucide-react";
import type { MessageData } from "./components/Reply";

export const messages: MessageData[] = [
  {
    name: "Jack",
    text: "Footy pub crawl next week. Add your name in the kitchen.",
    reactions: "",
    time: "5h",
    image: "imgMitchKHeroUiAvatar.png",
    colour: "#00d9a5",
  },
  {
    name: "Jack",
    text: "Season rewards are sorted: winner takes the comp trophy, runner-up gets the bragging rights, wooden spoon wears the donkey hat to the grand final.",
    reactions: "",
    time: "4h",
    image: "imgMitchKHeroUiAvatar.png",
    colour: "#00d9a5",
  },
  {
    name: "Jack",
    text: "Grand final party at Harlow, 2pm.",
    reactions: "",
    time: "3h",
    image: "imgMitchKHeroUiAvatar.png",
    colour: "#00d9a5",
  },
];

export const compRules = [
  [Calendar, "Runs Round 0 to Round 24"],
  [CalendarClock, "Late joiners get zero points for past games"],
  [AlarmClock, "Missed tips go to the away teams"],
  [UserPlus, "Users can invite other users"],
] as const;
