/** Bolum basligi: herkesin bildigi ad, altinda ev sahibinin tek cumlesi. */
const Heading = ({ id, title, intro }: { id: string; title: string; intro?: string }) => (
  <div className="heading">
    <h2 id={id}>{title}</h2>
    {intro && <p className="lead">{intro}</p>}
  </div>
);

export default Heading;
