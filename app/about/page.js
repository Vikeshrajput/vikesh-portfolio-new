import PageHead from "../../components/PageHead";
import { profile } from "../../data/resume";

export const metadata = { title: "About | Vikesh Rajput" };

export default function About() {
  return (
    <>
      <PageHead title="About me" intro="Who I am and what I work on." />
      <div className="wrap about">
        {/* Replace with your AI-generated portrait: public/images/portrait.png */}
        <img className="art" src="/images/portrait.svg" alt="Stylized portrait illustration of Vikesh" />
        <div>
          <p>{profile.summary}</p>
          <p style={{ marginTop: 16 }}>Before moving into frontend work I spent 10 months in customer support, so I write interfaces with real users' problems in mind.</p>
          <div className="chips"><span className="chip">Hindi</span><span className="chip">English</span><span className="chip">{profile.location}</span></div>
        </div>
      </div>
    </>
  );
}
