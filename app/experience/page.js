import PageHead from "../../components/PageHead";
import { experience } from "../../data/resume";

export const metadata = { title: "Work experience | Vikesh Rajput" };

export default function Experience() {
  return (
    <>
      <PageHead title="Work experience" intro="Roles in frontend development and customer support." />
      <div className="wrap" style={{ paddingBottom: 64 }}>
        <div className="timeline">
          {experience.map((e) => (
            <article className="card" key={e.company}>
              <h3>{e.title}</h3>
              <p className="meta">
                {e.website ? (
                  <a className="company-link" href={e.website} target="_blank" rel="noreferrer">
                    {e.company} <span aria-hidden="true">↗</span>
                  </a>
                ) : e.company}
                {" · "}{e.period}
              </p>
              <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
