import { type Metadata } from "next";
import { getLinks } from "@/server/siteLinks";
import { Header } from "@/ui/Header";
import { SIGN_IN_URL, SIGN_UP_URL } from "@/ui/sites";
import { Socials } from "@/ui/Socials";

export const metadata: Metadata = { title: "Join" };

export default async function JoinPage() {
  const links = await getLinks();

  return (
    <>
      <Header
        word="JOIN"
        tools={
          <a className="button big" href={SIGN_IN_URL}>
            Sign in
          </a>
        }
      >
        Come build things with us.
      </Header>
      <section className="band raised split">
        <h2 className="title">Get your card</h2>
        <div>
          <p>
            Make an account with your @uoguelph.ca email. You get a card, and
            you can tell us which events you&apos;re coming to.
          </p>
          <a className="button big" href={SIGN_UP_URL}>
            Make an account
          </a>
        </div>
      </section>
      <section className="band split">
        <h2 className="title">Get the emails</h2>
        <div>
          <p>
            Sign up for updates and we&apos;ll tell you what&apos;s coming up.
          </p>
          <a className="button big" href={links.updates}>
            Sign up for updates
          </a>
        </div>
      </section>
      <section className="band raised split">
        <h2 className="title">Or just lurk</h2>
        <div>
          <p>Follow us and show up when something looks good.</p>
          <div className="row">
            <Socials links={links} />
            <a className="button big plain" href={links.linktree}>
              Everything else
            </a>
          </div>
        </div>
      </section>
      <section className="band split">
        <h2 className="title">Or help run it</h2>
        <div>
          <p>
            Run events, fix the website, make posters. Tell us what you&apos;re
            into.
          </p>
          <a className="button big" href={links.apply}>
            Apply to be an exec
          </a>
        </div>
      </section>
    </>
  );
}
