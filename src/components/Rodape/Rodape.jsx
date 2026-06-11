import "./Rodape.css"

function Rodape(props) {
  return (
    <footer className="rodape">
      <div className="container">
        <p>
          &copy; {props.ano} {props.empresa} Digital Ltda.
          Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}

export default Rodape