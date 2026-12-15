type Movement = "up" | "down" | "same";

type Member = {
  rank: number;
  movement: Movement;
  name: string;
  role?: string;
  avatar: string;
  score: number;
  margin: number;
  mostTipped: string;
  leastTipped: string;
  bestRound: string;
  perfectRounds: number;
  /** The signed-in player's row is drawn in the accent colour. */
  isYou?: boolean;
};

// Static examples from the design, not live scoring or ladder data.
export const members: Member[] = [
  {
    rank: 1,
    movement: "up",
    name: "Ethan",
    avatar: "imgMemberAvatar1.png",
    score: 36,
    margin: 104,
    mostTipped: "imgAvatarClubAfl.png",
    leastTipped: "imgAvatarClubAfl1.png",
    bestRound: "R7",
    perfectRounds: 4,
  },
  {
    rank: 2,
    movement: "down",
    name: "Maya",
    avatar: "imgMemberAvatar2.png",
    score: 36,
    margin: 118,
    mostTipped: "imgAvatarClubAfl1.png",
    leastTipped: "imgAvatarClubAfl2.png",
    bestRound: "R3",
    perfectRounds: 3,
  },
  {
    rank: 3,
    movement: "same",
    name: "Jack",
    role: "Admin",
    avatar: "imgMemberAvatar3.png",
    score: 36,
    margin: 142,
    mostTipped: "imgClub.png",
    leastTipped: "imgAvatarClubAfl3.png",
    bestRound: "R12",
    perfectRounds: 3,
  },
  {
    rank: 4,
    movement: "down",
    name: "Oliver",
    avatar: "imgMemberAvatar4.png",
    score: 36,
    margin: 149,
    mostTipped: "imgMemberClub1.png",
    leastTipped: "imgAvatarClubAfl4.png",
    bestRound: "R9",
    perfectRounds: 2,
  },
  {
    rank: 5,
    movement: "up",
    name: "Amelia",
    avatar: "imgMemberAvatar5.png",
    score: 36,
    margin: 171,
    mostTipped: "imgAvatarClubAfl3.png",
    leastTipped: "imgAvatarClubAfl5.png",
    bestRound: "QF",
    perfectRounds: 2,
  },
  {
    rank: 6,
    movement: "same",
    name: "Grace",
    avatar: "imgMemberAvatar6.png",
    score: 36,
    margin: 174,
    mostTipped: "imgClub2.png",
    leastTipped: "imgAvatarClubAfl6.png",
    bestRound: "R15",
    perfectRounds: 1,
  },
  {
    rank: 7,
    movement: "same",
    name: "Lucas",
    avatar: "imgMemberAvatar7.png",
    score: 36,
    margin: 183,
    mostTipped: "imgClub3.png",
    leastTipped: "imgClub.png",
    bestRound: "R4",
    perfectRounds: 2,
  },
  {
    rank: 8,
    movement: "up",
    name: "Zoe",
    avatar: "imgMemberAvatar8.png",
    score: 35,
    margin: 120,
    mostTipped: "imgClub4.png",
    leastTipped: "imgAvatarClubAfl7.png",
    bestRound: "R21",
    perfectRounds: 0,
  },
  {
    rank: 9,
    movement: "down",
    name: "Isla",
    avatar: "imgMemberAvatar9.png",
    score: 35,
    margin: 145,
    mostTipped: "imgAvatarClubAfl4.png",
    leastTipped: "imgAvatarClubAfl8.png",
    bestRound: "R11",
    perfectRounds: 1,
  },
  {
    rank: 10,
    movement: "up",
    name: "Noah",
    avatar: "imgMemberAvatar10.png",
    score: 34,
    margin: 195,
    mostTipped: "imgAvatarClubAfl5.png",
    leastTipped: "imgAvatarClubAfl9.png",
    bestRound: "R18",
    perfectRounds: 0,
    isYou: true,
  },
];
