import { type Metadata } from "next";
import Link from "next/link";
import { TeamPage } from "@/components/TeamPage";
import { getTeam } from "@/server/team";

export const metadata: Metadata = { title: "Team" };

export default async function Page() {
  const members = await getTeam();

  return (
    <>
      <TeamPage members={members} />
      <section className="band columns grid three">
        <p>
          <b>Who we are</b>
          SOCIS is the Society of Computing and Information Science. We&apos;re
          the official student society for the School of Computer Science at the
          University of Guelph.
        </p>
        <p>
          <b>What we do</b>
          We run events, organize hackathons, look after the clubs and speak up
          for computer science students.
        </p>
        <p>
          <b>Why we do it</b>
          University&apos;s better when you know people. We want everybody to
          have a place to meet, build things and do well.
        </p>
      </section>
      <section className="band raised split">
        <h2 className="title">Want to help run it?</h2>
        <div>
          <p>Apply to be an exec, or just come to things first.</p>
          <div className="row">
            <Link className="button big" href="/join">
              Join the team
            </Link>
            <Link className="button big plain" href="/policies">
              Read our policies
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
