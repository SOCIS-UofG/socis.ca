import { CardMaker } from "@/components/CardMaker";
import { Shelf } from "@/components/Shelf";
import { Upcoming } from "@/components/Upcoming";
import { getClubs } from "@/server/clubs";
import { getEvents, summarize } from "@/server/events";
import { getShelf } from "@/server/shelf";
import { ClubRow } from "@/ui/ClubRow";
import { Header } from "@/ui/Header";

export default async function HomePage() {
  const [{ upcoming, past }, clubs, products] = await Promise.all([
    getEvents(),
    getClubs(),
    getShelf(),
  ]);

  return (
    <>
      <Header word="SOCIS" hasSorts>
        {"Guelph's computer science society. We like putting things in order."}
      </Header>
      <Upcoming upcoming={upcoming.map(summarize)} past={past.map(summarize)} />
      <section>
        {clubs.map((club) => (
          <ClubRow key={club.id} club={club} />
        ))}
      </section>
      <Shelf products={products} />
      <CardMaker />
    </>
  );
}
