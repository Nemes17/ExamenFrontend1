//creamos Footer que contiene informacion del estudiante,ficha y las apis utilizadas
function Footer() {
  const anio = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>© {anio} David Santiago Guerrero · Ficha:3223899 · ADSO </p>
      <p>
        Datos de prueba:{' '}
        <a href="https://fakestoreapi.com" target="_blank" rel="noreferrer">FakeStoreAPI</a>{' '}
        y{' '}
        <a href="https://dummyjson.com" target="_blank" rel="noreferrer">DummyJSON</a>
      </p>
    </footer>
  );
}

export default Footer;