import { Match } from "./matchs.js";
import { Player, Composition, Renfort } from "./player.js";

export const TEAM = Object.freeze({
  CEDRIC: new Player(0, "Cédric"),
  THEO: new Player(0, "Théo"),
  ERIC: new Player(0, "Eric"),
  MANO: new Player(0, "Mano"),
  LUDO: new Player(0, "Ludo"),
  STEVEN: new Player(1, "Steven"),
  TONY: new Player(3, "Tony"),
});

export const [theo, cedric, ludo, eric, mano, steven, tony] = [
  TEAM.THEO,
  TEAM.CEDRIC,
  TEAM.LUDO,
  TEAM.ERIC,
  TEAM.MANO,
  TEAM.STEVEN,
  TEAM.TONY,
];

const matchD4Renfort = new Match("NOYELLES/LENS", "8h15").addNbWonMatchs(6);
const matchD2j6 = new Match("Billy Berclau 5", "9h", null, "D2");

/**
 * @type {Composition[]}
 */
export const composition = [
  { compo: [cedric, ludo, mano, theo], capitaine: cedric },
  { compo: [ludo, steven, eric, theo], capitaine: cedric },
  {
    compo: [theo, eric, cedric, steven],
    absents: [ludo, mano],
    capitaine: cedric,
  },
  {
    compo: [eric, theo, tony, steven],
    absents: [cedric, ludo, mano],
    capitaine: eric,
  },
  {
    compo: [cedric, steven, eric, theo],
    absents: [ludo, mano],
    capitaine: cedric,
    renfortsAutreEquipe: [new Renfort(tony, matchD4Renfort)],
  },
  {
    compo: [ludo, cedric, eric, mano],
    capitaine: cedric,
    absents: [tony],
    renfortsAutreEquipe: [
      new Renfort(theo, matchD2j6),
      new Renfort(steven, matchD2j6),
    ],
  },
  {
    compo: [cedric, theo, eric, ludo],
    capitaine: cedric,
    absents: [tony],
  },
];
