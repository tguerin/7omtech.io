import type { Metadata } from "next";
import Link from "next/link";
import { ResetAnalyticsChoice } from "@/components/Analytics";
import { legalLabels, legalPath } from "@/components/games/legalLabels";
import { PageHeader } from "@/components/PageHeader";
import { gameList } from "@/data/games";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: "Publisher, host and privacy information for 7omtech.fr and its games.",
  alternates: { canonical: "/legal/" },
};

export default function LegalNoticePage() {
  return (
    <div className="page">
      <PageHeader title="Legal Notice" />
      <div className="prose">
        <h2>Publisher</h2>
        <p>
          {site.owner}, trading as {site.studio}, {site.location}.<br />
          {site.legal.address && <>{site.legal.address}<br /></>}
          {site.legal.siret && <>SIRET {site.legal.siret}<br /></>}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <h2>Host</h2>
        <p>Netlify, Inc., San Francisco, California, United States. <a href="https://www.netlify.com">netlify.com</a></p>
        <h2>Privacy on this site</h2>
        <p>
          If you accept, Google Analytics measures visits with cookies. If you decline, it is never loaded. Your choice is
          stored in your browser. Netlify may keep technical logs to deliver and protect the site. Some posts embed content
          from other sites, such as DartPad or StrawPoll, which have their own policies.
        </p>
        <p>
          You may ask to access, correct or delete your personal data by email, or file a complaint with
          the <a href="https://www.cnil.fr/en">CNIL</a>.
        </p>
        <p><ResetAnalyticsChoice /></p>
        <h2>Games</h2>
        {gameList.map((game) => (
          <div key={game.slug}>
            <h3>{game.name}</h3>
            <ul>
              {game.legal.map((doc) => (
                <li key={doc}>
                  <Link href={legalPath("en", game.slug, doc)}>{legalLabels.en[doc]}</Link>,{" "}
                  <Link href={legalPath("fr", game.slug, doc)} lang="fr">{legalLabels.fr[doc]}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
