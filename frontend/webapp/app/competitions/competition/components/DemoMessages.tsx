import { Reply } from "./Reply";

// Static examples from the design, not live players, scoring or moderation.
const demoMessages = [
  {
    name: "Jase_R",
    text: "That pack mark at the G! Give him the car 🚗",
    time: "5h",
    reactions: "🤯👏🔥",
    image: "imgMitchKHeroUiAvatar.png",
    colour: "#ec4899",
  },
  {
    name: "Ella_T",
    text: "Blues need cleaner entries inside 50 tonight! 🏉",
    time: "4h",
    reactions: "👀🙌",
    image: "imgMitchKHeroUiAvatar1.png",
    colour: "#ec4899",
  },
  {
    name: "Lachie_D",
    text: "That tackle saved a certain goal. Huge effort! 💪",
    time: "3h",
    reactions: "😤👏🏉",
    image: "imgMitchKHeroUiAvatar2.png",
    colour: "#f97316",
  },
  {
    name: "MberX",
    text: "🎉🎉🎉 EllieAtTheG had a perfect round. 8/8 tips with a margin of 2. Woot woot.",
    time: "2h",
    reactions: "🔥",
    image: "imgMitchKHeroUiAvatar3.png",
    colour: "var(--accent)",
  },
  {
    name: "Priya_S",
    text: "Who’s your tip for the flag? I’m backing the Lions 🏆",
    time: "2h",
    reactions: "🤔👀⚡",
    image: "imgMitchKHeroUiAvatar4.png",
    colour: "#d946ef",
  },
  {
    name: "Noah_B",
    text: "Nothing beats a close one at the ’G on a Friday! 🙌",
    time: "1h",
    reactions: "🔥👏",
    image: "imgMitchKHeroUiAvatar5.png",
    colour: "#3b82f6",
  },
];

export function DemoMessages() {
  return (
    <div className="flex flex-col gap-6 pb-4 pr-4 font-medium">
      {demoMessages.map((message) => (
        <Reply key={message.name} message={message} />
      ))}
    </div>
  );
}
