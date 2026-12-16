import mathsAcademyArtwork from "@/assets/mathematics-academy.png";
import researchLabArtwork from "@/assets/research-lab.png";
import chemicalLabArtwork from "@/assets/chemical-lab.png";
import codingStudioArtwork from "@/assets/coding-studio.png";
import type { BuildingId } from "@/lib/chase-game";

const BUILDING_ORDER: BuildingId[] = [
  "research-lab",
  "chemical-lab",
  "coding-workshop",
  "math-centre",
];

const BUILDING_ART: Record<BuildingId, { name: string; image: string }> = {
  "power-station": { name: "Power Station", image: researchLabArtwork },
  workshop: { name: "Workshop", image: codingStudioArtwork },
  "research-lab": { name: "Research Lab", image: researchLabArtwork },
  "math-centre": { name: "Maths Academy", image: mathsAcademyArtwork },
  "chemical-lab": { name: "Chemical Lab", image: chemicalLabArtwork },
  "coding-workshop": { name: "Coding Studio", image: codingStudioArtwork },
};

export default function Neighbourhood({ buildings }: { buildings: BuildingId[] }) {
  const nextBuilding = BUILDING_ORDER.find((id) => !buildings.includes(id));
  return (
    <section className="neighbourhood" aria-label="Your growing neighbourhood">
      <h2>Your neighbourhood</h2>
      <p>
        {buildings.length
          ? `${buildings.length} ${buildings.length === 1 ? "building is" : "buildings are"} part of your town. Keep learning to grow Brightbridge.`
          : "Complete a learning challenge to add your first illustrated building to Brightbridge."}
      </p>
      <ul>
        {buildings.map((id) => {
          const building = BUILDING_ART[id];
          return (
            <li key={id}>
              <img src={building.image} alt="" loading="lazy" />
              <span>{building.name}</span>
            </li>
          );
        })}
        {nextBuilding && (
          <li className="next">
            <span className="next-building-plus">+</span>
            <span>Next: {BUILDING_ART[nextBuilding].name}</span>
          </li>
        )}
      </ul>
    </section>
  );
}
