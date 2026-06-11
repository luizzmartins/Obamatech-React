import "./BannerPrincipal.css"

function BannerPrincipal(props) {
  return (
    <section className="banner-principal">
      <h2>{props.titulo}</h2>
      <p>{props.subtitulo}</p>
    </section>
  )
}

export default BannerPrincipal