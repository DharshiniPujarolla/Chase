import { Home, School, Store, TreePine, Warehouse } from "lucide-react";

const PLOTS = [
  { name: "Cottage", icon: Home },
  { name: "Park", icon: TreePine },
  { name: "Shop", icon: Store },
  { name: "Barn", icon: Warehouse },
  { name: "School", icon: School },
];
const ANSWERS_PER_PLOT = 3;

// Derived from saved progress, so the town keeps growing without extra storage.
export default function Neighbourhood({ correct }: { correct: number }) {
  const built = Math.floor(correct / ANSWERS_PER_PLOT);
  const left = ANSWERS_PER_PLOT - (correct % ANSWERS_PER_PLOT);
  return (
    <section className="neighbourhood" aria-label="Your growing neighbourhood">
      <h2>Your neighbourhood</h2>
      <p>
        {left} more correct {left === 1 ? "answer" : "answers"} to add a {PLOTS[built % PLOTS.length]!.name.toLowerCase()}.
      </p>
      <ul>
        {Array.from({ length: built }, (_, i) => {
          const { name, icon: Icon } = PLOTS[i % PLOTS.length]!;
          return (
            <li key={i}>
              <Icon size={28} />
              {name}
            </li>
          );
        })}
        <li className="next">
          <span>+</span>Next plot
        </li>
      </ul>
    </section>
  );
}
