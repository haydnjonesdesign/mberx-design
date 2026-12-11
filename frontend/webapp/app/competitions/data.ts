import type { CompetitionCardData } from "./components/CompetitionCard";
import type { CompetitionInsight } from "./components/InsightCard";

const teamForm = [
  ["home-club-02.png", "W"],
  ["home-club-12.png", "W"],
  ["home-club-06.png", "W"],
  ["home-club-13.png", "L"],
  ["home-club-14.png", "L"],
];

export const insightRows: CompetitionInsight[] = [
  {
    title: "Favourite",
    venue: "7:30pm GMHBA Stadium",
    team: "West Coast Eagles",
    ladder: "17th",
    form: teamForm,
    percentage: "—",
    club: "home-club-01.png",
    awayClub: "home-club-07.png",
    recent: [
      "home-club-08.png",
      "home-club-09.png",
      "home-club-10.png",
      "home-club-11.png",
      "home-club-12.png",
    ],
  },
  {
    title: "Toughest pick",
    venue: "7:40pm MCG",
    team: "Adelaide Crows",
    ladder: "4th",
    form: [
      ["home-club-08.png", "W"],
      ["home-club-12.png", "W"],
      ["home-club-06.png", "W"],
      ["home-club-13.png", "L"],
      ["home-club-14.png", "L"],
    ],
    percentage: "—",
    club: "home-club-02.png",
    awayClub: "home-club-08.png",
    recent: [
      "home-club-11.png",
      "home-club-09.png",
      "home-club-07.png",
      "home-club-10.png",
      "home-club-15.png",
    ],
  },
];

export const competitions: CompetitionCardData[] = [
  {
    type: "Private",
    name: "Balwyn Tiiiigs",
    leader: "BobSnail",
    rank: "1/52",
    avatar: "/competitions/home-leader-1.png",
    image: "/competitions/home-comp-1.png",
    href: "/competitions/competition",
  },
  {
    type: "Private",
    name: "Benders",
    leader: "FrankyTwoShoes",
    rank: "2/6",
    avatar: "/competitions/home-leader-2.png",
    image: "/competitions/home-comp-2.png",
    href: "/competitions/competition",
  },
  {
    type: "Public",
    name: "MberX",
    leader: "Spencer",
    rank: "57,684/61K",
    avatar: "/competitions/home-leader-1.png",
    image: "/competitions/home-comp-3.png",
    href: "/competitions/competition",
  },
  {
    type: "Public",
    name: "Callaway Golf",
    leader: "The Shark",
    rank: "247/865",
    avatar: "/competitions/home-leader-2.png",
    image: "/competitions/home-comp-4.png",
    href: "/competitions/competition",
  },
];
