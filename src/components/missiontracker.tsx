import { Code2, FlaskConical, GraduationCap, Zap } from "lucide-react";
import type { Subject } from "@/lib/chase-game";

const STEPS = [
  { subject: "physics", test: "Physics", building: "Power Station", icon: Zap },
  { subject: "mathematics", test: "Maths", building: "Research Lab", icon: GraduationCap },
  { subject: "chemistry", test: "Chemistry", building: "Chemical Laboratory", icon: FlaskConical },
  { subject: "computer-science", test: "C++", building: "Coding Studio", icon: Code2 },
] as const;

type Props = { done: boolean[]; progress: string[]; onStart: (subject: Subject) => void };

export default function MissionTracker({ done, progress, onStart }: Props) {
  const current = done.indexOf(false);
  return (
    <section className="tracker" aria-label="Your missions">
      <ol>
        {STEPS.map(({ subject, test, building, icon: Icon }, i) => {
          const state = done[i] ? "done" : i === current ? "current" : "locked";
          return (
            <li key={subject} className={state}>
              <Icon size={30} />
              <strong>{i + 1}. {test} test</strong>
              <span>{done[i] ? `✓ ${building} built` : building}</span>
              {state === "current" ? (
                <button type="button" onClick={() => onStart(subject)}>
                  Take test ({progress[i]})
                </button>
              ) : (
                <small>{state === "done" ? "Completed" : `🔒 Pass ${STEPS[i - 1]!.test} first`}</small>
              )}
            </li>
          );
        })}
      </ol>
      {current === -1 && <p>All four buildings are built. Your town is complete!</p>}
    </section>
  );
}
