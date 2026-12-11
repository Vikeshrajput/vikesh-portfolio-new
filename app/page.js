import Link from "next/link";
import { education, experience, profile, skills } from "../data/resume";

export default function Home() {
  const headline = `Hi, I'm ${profile.name} I build fast, clean interfaces`;
  const highlight = "fast, clean";
  const highlightStart = headline.indexOf(highlight);
  const wordsAndSpaces = headline.match(/\S+|\s+/g) || [];
  let characterIndex = 0;

  return (
    <>
      <section className="wrap hero">
        <div>
          <h1 className="animated-headline" aria-label={headline}>
            <span className="sr-only">{headline}</span>
            <span aria-hidden="true">
              {wordsAndSpaces.map((wordOrSpace, tokenIndex) => {
                const startIndex = characterIndex;
                characterIndex += Array.from(wordOrSpace).length;

                if (/^\s+$/.test(wordOrSpace)) {
                  return (
                    <span className="hero-char hero-space" key={tokenIndex} style={{ animationDelay: `${startIndex * 18}ms` }}>
                      {wordOrSpace}
                    </span>
                  );
                }

                const letters = Array.from(wordOrSpace).map((character, index) => {
                  const absoluteIndex = startIndex + index;
                  return (
                    <span className="hero-char" key={absoluteIndex} style={{ animationDelay: `${absoluteIndex * 18}ms` }}>
                      {character}
                    </span>
                  );
                });
                const isHighlighted = startIndex < highlightStart + highlight.length && characterIndex > highlightStart;

                return (
                  <span className="hero-word" key={tokenIndex}>
                    {isHighlighted ? <em>{letters}</em> : letters}
                  </span>
                );
              })}
            </span>
          </h1>
          <p className="lead">{profile.role} from Bhopal with 1 year 7 months of React.js experience. I turn designs into responsive pages that work on every screen.</p>
          <div className="btns">
            <Link href="/experience" className="btn primary">See my work experience</Link>
            <a href={profile.github} className="btn" target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} className="btn" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <img className="art" src="/images/hero.svg" alt="Illustration of a developer workspace with code windows" />
      </section>

      <section className="home-section wrap" aria-labelledby="education-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Learning and growth</p>
            <h2 id="education-heading">Education</h2>
          </div>
          <Link className="text-link" href="/education">View all education <span aria-hidden="true">→</span></Link>
        </div>
        <div className="education-preview">
          {education.slice(0, 2).map((item) => (
            <article className="card education-card" key={item.degree}>
              <span className="score">{item.score}</span>
              <p className="meta">{item.year}</p>
              <h3>{item.degree}</h3>
              <a href={item.website} className="institution-link" target="_blank" rel="noreferrer">
                {item.school} <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section wrap home-about" aria-labelledby="about-heading">
        <div className="home-about-copy">
          <p className="eyebrow">A little about me</p>
          <h2 id="about-heading">Thoughtful interfaces built for real people</h2>
          <p>{profile.summary}</p>
          <div className="chips">
            {skills[0].items.slice(0, 4).map((skill) => <span className="chip" key={skill}>{skill}</span>)}
          </div>
          <Link className="text-link" href="/about">More about me <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="home-section wrap home-next" aria-labelledby="next-heading">
        <div>
          <p className="eyebrow">What I bring</p>
          <h2 id="next-heading">Curiosity, craft, and a focus on the details</h2>
        </div>
        <div className="next-card">
          <p className="meta">{experience.length} roles · React.js · Responsive UI</p>
          <p>From reusable components to polished, accessible pages, I enjoy turning ideas into useful experiences.</p>
          <Link className="text-link" href="/experience">Explore my experience <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  );
}
