import { type Metadata } from "next";
import { getPolicies } from "@/server/policies";
import { Header } from "@/ui/Header";
import { Pattern } from "@/ui/Pattern";

export const metadata: Metadata = { title: "Policies" };

export default async function PoliciesPage() {
  const policies = await getPolicies();

  return (
    <>
      <Header word="POLICIES">The rules, in case you need them.</Header>
      <section className="covers">
        {policies.map(({ id, name, url }) => (
          <a key={id} href={url}>
            <Pattern name={name} />
            <div>
              <h2>{name}</h2>
              <p className="facts">Read the PDF</p>
            </div>
          </a>
        ))}
      </section>
    </>
  );
}
