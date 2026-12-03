import PageHead from "../../components/PageHead";
import { skills } from "../../data/resume";

export const metadata = { title: "Skills | Vikesh Rajput" };

export default function Skills() {
  return (
    <>
      <PageHead title="Skills" intro="Tools and strengths I work with." />
      <div className="wrap grid cols">
        {skills.map((s) => (
          <article className="card" key={s.group}>
            <h3>{s.group}</h3>
            <div className="chips">{s.items.map((i) => <span className="chip" key={i}>{i}</span>)}</div>
          </article>
        ))}
      </div>
    </>
  );
}
