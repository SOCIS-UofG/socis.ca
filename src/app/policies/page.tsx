import { type Metadata } from "next";
import { Header } from "@/ui/Header";
import { Pattern } from "@/ui/Pattern";

export const metadata: Metadata = { title: "Policies" };

const POLICIES = [
  {
    name: "Constitution",
    file: "Constitution.b199f8d94896faea389401adc586b46406e2bde7b138a706a9bd0f4085b2c337.pdf",
  },
  {
    name: "Makerspace Policy",
    file: "MakersSpacePolicy.00dfd8c4f3d7d2efd1439db08946f3f48a49efbd2dc1ffbf3e0a41b0cafbf88c.pdf",
  },
  {
    name: "Committee and Staff Policy",
    file: "CommitteeAndStaffPolicy.b1c787905db2b7ea403cbf709e0e5bf83eff286fa616828678927deee22b8165.pdf",
  },
  {
    name: "Club Space Policy",
    file: "ClubSpacePolicy.12eb2669ee9969510dda0b61b7cb8d8176d7d53cc454e108410fee977165f6c3.pdf",
  },
  {
    name: "Equipment Loan Document",
    file: "EquipmentLoanDocument.0ee599fa984ae1f302ff5be8288919277515126982853b5fea8ff1e1d8e45256.pdf",
  },
];

export default function PoliciesPage() {
  return (
    <>
      <Header word="POLICIES">The rules, in case you need them.</Header>
      <section className="covers">
        {POLICIES.map(({ name, file }) => (
          <a key={name} href={`/pdfs/${file}`}>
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
