import avengers from "../assets/logos/avengers.svg";
import fantasticFour from "../assets/logos/fantastic-four.svg";
import xmen from "../assets/logos/x-men.svg";
import wakanda from "../assets/logos/wakanda.svg";

export interface Team {
  name: string;
  tagline: string;
  accent: string;
  members: string[];
  logo?: ImageMetadata;
  path?: string;
}

export const teams: Team[] = [
  {
    name: "Avengers",
    tagline:
      "Earth’s mightiest, assembled one last time against a king who needs no army.",
    accent: "#ff3b3b",
    members: [
      "Thor",
      "Captain America",
      "Shang-Chi",
      "Loki",
      "Young Avengers",
      "Thunderbolts",
    ],
    logo: avengers,
  },
  {
    name: "Fantastic Four",
    tagline:
      "Science’s first family arrives from Earth-828 with the one mind that rivals Doom’s.",
    accent: "#2f9bff",
    members: ["Reed Richards", "Sue Storm", "Johnny Storm", "Ben Grimm"],
    logo: fantasticFour,
  },
  {
    name: "X-Men",
    tagline:
      "Mutants step into the light, and Doom has never forgiven anyone who outshines him.",
    accent: "#ffd400",
    members: [
      "Professor X",
      "Magneto",
      "Cyclops",
      "Nightcrawler",
      "Beast",
      "Mystique",
      "Gambit",
    ],
    logo: xmen,
  },
  {
    name: "Wakanda",
    tagline:
      "A vibranium throne, a kingdom of ghosts and a people who bow to no one.",
    accent: "#b36bff",
    members: ["Shuri", "M’Baku", "Namor"],
    logo: wakanda,
  },
];
