import PageHead from "../../components/PageHead";
import { education, certifications } from "../../data/resume";

export const metadata = { title: "Education | Vikesh Rajput" };

export default function Education() {
  return (
    <>
      <PageHead title="Education" intro="Degrees, schooling and certifications." />
      <div className="wrap grid">
        {education.map((e) => (
          <article className="card" key={e.degree}>
            <span className="score">{e.score}</span>
            <h3>{e.degree}</h3>
            <p className="meta">{e.school} · {e.year}</p>
            <a className="institution-link" href={e.website} target="_blank" rel="noreferrer">
              Visit {e.school} website <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
        <h2 style={{ marginTop: 24 }}>Training and certifications</h2>
        <div className="cols">
          {certifications.map((c) => (
            <article className="card" key={c.name}><h3>{c.name}</h3><p className="meta">{c.by}</p></article>
          ))}
        </div>
      </div>
    </>
  );
}
