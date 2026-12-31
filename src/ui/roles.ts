export const TEAMS = [
  "Events",
  "Tech",
  "Comms",
  "Finance",
  "External",
  "Internal",
] as const;

export type Team = (typeof TEAMS)[number];

interface RoleInfo {
  /** What's saved in the database. */
  role: string;
  short: string;
  team?: Team;
}

/** From the top down. */
const ROLES: RoleInfo[] = [
  { role: "President", short: "President" },
  {
    role: "Vice-President of Internal Affairs",
    short: "VP Internal",
    team: "Internal",
  },
  {
    role: "Vice-President of External Affairs",
    short: "VP External",
    team: "External",
  },
  {
    role: "Vice-President of Communications",
    short: "VP Communications",
    team: "Comms",
  },
  {
    role: "Vice-President of Technology",
    short: "VP Technology",
    team: "Tech",
  },
  {
    role: "Vice-President of Financial Affairs",
    short: "VP Finance",
    team: "Finance",
  },
  {
    role: "Vice-President of Social Affairs",
    short: "VP Social",
    team: "Events",
  },
  { role: "Project Manager", short: "Project manager", team: "Tech" },
  { role: "Events Team", short: "Events team", team: "Events" },
  { role: "Marketing Team", short: "Marketing team", team: "Comms" },
  { role: "Technology Team", short: "Technology team", team: "Tech" },
];

/** Some people are saved as "Vice President" plus the name of their team. */
const ANY_VICE_PRESIDENT = "Vice President";
const LOWEST_RANK = ROLES.length + TEAMS.length;
const YEAR = /^20\d{2}$/;

/** Members who can sign the forms for the bigger events. */
export const SERM_APPROVED = "SE&RM Approved";

export interface Position {
  title: string;
  team: Team | null;
  years: number[];
  rank: number;
}

/** What somebody does on the team, or nothing when they're only a member. */
export function getPosition(roles: string[]): Position | null {
  const years = roles.filter((role) => YEAR.test(role)).map(Number);
  const known = ROLES.findIndex(({ role }) => roles.includes(role));
  const savedTeam = TEAMS.find((team) => roles.includes(team)) ?? null;
  const isVicePresident = roles.includes(ANY_VICE_PRESIDENT);

  if (known >= 0) {
    const { short, team = savedTeam } = ROLES[known];

    return { title: short, team, years, rank: known };
  }

  if (isVicePresident) {
    const title = savedTeam ? `VP ${savedTeam}` : "Vice president";

    return { title, team: savedTeam, years, rank: 1 };
  }

  if (savedTeam) {
    return {
      title: `${savedTeam} team`,
      team: savedTeam,
      years,
      rank: LOWEST_RANK,
    };
  }

  return null;
}

/** Everything an admin can give to somebody. */
export function getRoleOptions(year: number): string[] {
  return [
    ...ROLES.map(({ role }) => role),
    ANY_VICE_PRESIDENT,
    ...TEAMS,
    SERM_APPROVED,
    ...[year + 1, year, year - 1, year - 2].map(String),
  ];
}
