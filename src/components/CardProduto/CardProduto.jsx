import "./CardProduto.css"

function CardProduto(props) {
  function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    })
  }

  function adicionarAoCarrinho() {
    alert(`Você adicionou o produto: ${props.nome} ao carrinho!`)
  }

  return (
    <div className="card-produto">
      <img src={props.imagem} alt={props.nome} />

      <div className="conteudo-produto">
        <span className="categoria-produto">
          {props.categoria}
        </span>

        <h3>{props.nome}</h3>

        <p className="descricao-produto">
          {props.descricao}
        </p>

        <div className="rodape-produto">
          <span className="preco-produto">
            {formatarPreco(props.preco)}
          </span>

          <button
            className="botao-comprar"
            onClick={adicionarAoCarrinho}
          >
            Comprar
          </button>
        </div>
      </div>
    </div>
  )
}

export default CardProduto