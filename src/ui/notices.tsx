import Link from "next/link";
import { Header } from "./Header";
import { Notice } from "./Notice";
import { JOIN_ITEM, getHref, SIGN_IN_PATH, type Site, SITES } from "./sites";

export function SignInFirst({ site }: { site: Site }) {
  return (
    <Notice
      title="Sign in first"
      actions={
        <>
          <a className="button big" href={SIGN_IN_PATH}>
            Sign in
          </a>
          <Link className="button big plain" href={getHref(JOIN_ITEM, site)}>
            Join SOCIS
          </Link>
        </>
      }
    >
      You need an account to see this page.
    </Notice>
  );
}

export function NotAllowed() {
  return (
    <Notice
      title="Execs only"
      actions={
        <Link className="button big" href="/">
          Go back
        </Link>
      }
    >
      Your account can&apos;t do this. If it should, ask an admin to change
      that.
    </Notice>
  );
}

export function LostPage() {
  return (
    <Header
      word="404"
      tools={
        <a className="button big" href={SITES.home}>
          Take me home
        </a>
      }
    >
      We sorted everything and this page still isn&apos;t here.
    </Header>
  );
}

export function BrokenPage({ onRetry }: { onRetry: () => void }) {
  return (
    <Notice
      title="That didn't load"
      actions={
        <button type="button" className="button big" onClick={onRetry}>
          Try again
        </button>
      }
    >
      Something broke on our side. Give it another try in a minute.
    </Notice>
  );
}
