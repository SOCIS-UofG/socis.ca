"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { type TeamMember } from "@/server/team";
import { Chips } from "@/ui/forms/Chips";
import { Select } from "@/ui/forms/Select";
import { Header } from "@/ui/Header";
import { MemberCard } from "@/ui/MemberCard";
import { type Team, TEAMS } from "@/ui/roles";

const EVERYONE = "Everyone";
const OPTIONS = [EVERYONE, ...TEAMS] as const;
const HIDDEN = { opacity: 0, scale: 0.6 };
const SHOWN = { opacity: 1, scale: 1 };

function getYears(members: TeamMember[]): number[] {
  const years = new Set(members.flatMap((member) => member.years));

  return [...years].sort((one, other) => other - one);
}

/** People without a year show up in every year. */
function isShown(
  member: TeamMember,
  team: Team | typeof EVERYONE,
  year: number | undefined,
): boolean {
  const isOnTeam = team === EVERYONE || member.team === team;
  const wasThere =
    !year || member.years.length === 0 || member.years.includes(year);

  return isOnTeam && wasThere;
}

export function TeamPage({ members }: { members: TeamMember[] }) {
  const years = getYears(members);
  const [team, setTeam] = useState<Team | typeof EVERYONE>(EVERYONE);
  const [year, setYear] = useState<number | undefined>(years[0]);
  const shown = members.filter((member) => isShown(member, team, year));

  const tools = (
    <>
      <Chips label="Team" options={OPTIONS} picked={team} onPick={setTeam} />
      {year && years.length > 1 && (
        <Select
          label="Year"
          options={years.map(String)}
          value={String(year)}
          onPick={(picked) => setYear(Number(picked))}
        />
      )}
    </>
  );

  return (
    <>
      <Header word="TEAM" tools={tools}>
        The students who run it.
      </Header>
      <section className="band raised">
        {shown.length === 0 && <h2 className="title">Nobody here yet</h2>}
        <div className="grid four">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map(({ id, name, title, photo }) => (
              <motion.div
                key={id}
                layout
                initial={HIDDEN}
                animate={SHOWN}
                exit={HIDDEN}
              >
                <MemberCard name={name} note={`SOCIS ${title}`} photo={photo} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
