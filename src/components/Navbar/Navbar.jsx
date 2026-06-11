import "./Navbar.css"

function Navbar() {
  return (
    <header className="cabecalho">
      <div className="container">
        <h1 className="logo-site">
          Obama<span>Tech</span>
        </h1>

        <nav>
          <ul>
            <li><a href="#">Início</a></li>
            <li><a href="#">Cursos</a></li>
            <li><a href="#">Ebooks</a></li>
            <li><a href="#">Contato</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar