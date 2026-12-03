export default function PageHead({ title, intro }) {
  return (
    <div className="wrap page-head">
      <h1>{title}</h1>
      <p>{intro}</p>
    </div>
  );
}
