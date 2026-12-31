import { CardMaker } from "@/components/CardMaker";
import { Upcoming } from "@/components/Upcoming";
import { getClubs } from "@/server/clubs";
import { getEvents, summarize } from "@/server/events";
import { ClubRow } from "@/ui/ClubRow";
import { Header } from "@/ui/Header";

export default async function HomePage() {
  const [{ upcoming, past }, clubs] = await Promise.all([
    getEvents(),
    getClubs(),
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
      <CardMaker />
    </>
  );
}
