import ComponenteTres from "./ComponenteTres.jsx";

export default function ComponenteContainer() {
  return (
    <section className="container">
      <div className="cards">
        <ComponenteTres />
        <ComponenteTres />
        <ComponenteTres />
        <ComponenteTres />
      </div>
      <footer className="container-footer">COMPONENTE DOS</footer>
    </section>
  );
}