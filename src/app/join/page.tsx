import { type Metadata } from "next";
import { Header } from "@/ui/Header";
import { LINKS, SIGN_IN_URL, SIGN_UP_URL } from "@/ui/sites";
import { Socials } from "@/ui/Socials";

export const metadata: Metadata = { title: "Join" };

const APPLY_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScORGBgbaR2bTcIz7-1jPkMrTReXvOUCAp3_gj9jj16NfKjBQ/viewform?usp=sf_link";
const UPDATES_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSezhrgnDqxv39uXXcdy-ebuYh6_QIsQDwNwfDZXXtUJ75xcSQ/viewform?usp=sf_link";

export default function JoinPage() {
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
          <a className="button big" href={UPDATES_URL}>
            Sign up for updates
          </a>
        </div>
      </section>
      <section className="band raised split">
        <h2 className="title">Or just lurk</h2>
        <div>
          <p>Follow us and show up when something looks good.</p>
          <div className="row">
            <Socials />
            <a className="button big plain" href={LINKS.linktree}>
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
          <a className="button big" href={APPLY_URL}>
            Apply to be an exec
          </a>
        </div>
      </section>
    </>
  );
}
