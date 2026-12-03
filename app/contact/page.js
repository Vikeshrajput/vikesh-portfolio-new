import PageHead from "../../components/PageHead";
import { profile } from "../../data/resume";

export const metadata = { title: "Contact | Vikesh Rajput" };

export default function Contact() {
  const rows = [
    ["Email", profile.email, `mailto:${profile.email}`],
    ["Phone", profile.phone, `tel:${profile.phone}`],
    ["LinkedIn", "vikesh-rajput-a116a7247", profile.linkedin],
    ["GitHub", "Vikeshrajput", profile.github],
    ["Location", profile.location, "https://maps.google.com/?q=Karond+Bhopal"],
  ];
  return (
    <>
      <PageHead title="Contact" intro="Open to frontend and React.js roles. Reach out any time." />
      <div className="wrap contact" style={{ paddingBottom: 64 }}>
        {rows.map(([k, v, href]) => (
          <a className="row" key={k} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
            <span>{k}</span><b>{v}</b>
          </a>
        ))}
      </div>
    </>
  );
}
