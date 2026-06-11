import Navbar from "./components/Navbar/Navbar"
import BannerPrincipal from "./components/BannerPrincipal/BannerPrincipal"
import CardProduto from "./components/CardProduto/CardProduto"
import Rodape from "./components/Rodape/Rodape"

function App() {
  const catalogoProdutos = [
    {
      id: 1,
      nome: "React de A a Z",
      categoria: "Curso Online",
      descricao:
        "Domine a biblioteca mais popular do mercado, do zero ao profissional.",
      preco: 199.9,
      imagem:
        "https://imgs.search.brave.com/NWeBPai8ri1mg3NtjICFz6zC_JJJHVTeydKhMdTMYO0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hcnF1/aXZvLmRldm1lZGlh/LmNvbS5ici9jdXJz/b3MvaW1hZ2VtL2N1/cnNvX28tcXVlLWUt/cmVhY3RfMjEyNy5w/bmc"
    },
    {
      id: 2,
      nome: "Guia de CSS Moderno",
      categoria: "Ebook",
      descricao:
        "Flexbox, Grid, Animações e as melhores práticas para layouts incríveis.",
      preco: 49.9,
      imagem:
        "https://imgs.search.brave.com/zGBgyBpeHpcnp0m6ykF3G_w0Rw0xg1RygXp1q-mbvIM/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly9jZG4t/d2NzbS5hbHVyYS5j/b20uYnIvMjAyNS8w/NC9jc3MucG5n"
    },
    {
      id: 3,
      nome: "Node.js Escalável",
      categoria: "Curso Online",
      descricao:
        "Construa APIs robustas e de alta performance com Node.js e TypeScript.",
      preco: 249.9,
      imagem:
        "https://imgs.search.brave.com/jDbyF5cOEYmSfW6C-1rmczqY0mmwAWcqQzSPhnhgS98/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bHVpenRvb2xzLmNv/bS5ici93cC1jb250/ZW50L3VwbG9hZHMv/MjAyMC8wOC9ub2Rl/anMuanBn"
    },
    {
      id: 4,
      nome: "UI/UX para Desenvolvedores",
      categoria: "Ebook",
      descricao:
        "Princípios de design essenciais para criar interfaces bonitas e intuitivas.",
      preco: 79.9,
      imagem:
        "https://imgs.search.brave.com/VrtwqbIkhlnO2YuRCVBFymXCH4qpTukFCOpNbpK3Ae8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9ibG9n/LmN1Ym9zLmFjYWRl/bXkvY29udGVudC9p/bWFnZXMvMjAyMy8w/NS91eC11aS0yLnBu/Zw"
    },
       {
      id: 5,
      nome: "Web Java",
      categoria: "Curso Online",
      descricao:
        "Aplicações web com Java, explorando conceitos de desenvolvimento front-end e back-end.",
      preco: 79.9,
      imagem:
        "https://imgs.search.brave.com/u0OYkzx7Jfuep-PgHVks95Td0MCJA_ZdwX2-PP1WBCs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAzLzkyLzAyLzY1/LzM2MF9GXzM5MjAy/NjU2OV9HWTd5c2Jl/dkpLNFp3WVYxaTlK/dm1rZjdnRk5QNzlW/RC5qcGc"
    },
      {
      id: 6,
      nome: "Python para Dados",
      categoria: "Curso Online",
      descricao:
        "Python para manipulação, visualização e análise de dados de forma prática e eficiente.",
      preco: 79.9,
      imagem:
        "https://imgs.search.brave.com/vbuCAPG0iWllfkcgTGCKqFgleygSSTsi1LZT9QJWAVc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9kaWRh/dGljYS50ZWNoL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDE5LzA1/L2xpbmd1YWdlbS1w/eXRob24tMTAyNHg1/NzkuanBn"
    }
  ]

  return (
    <>
      <Navbar />

      <main className="container conteudo-principal">
        <BannerPrincipal
          titulo="Aprenda as tecnologias do futuro."
          subtitulo="Explore nossos produtos digitais exclusivos e impulsione sua carreira."
        />

        <section className="secao-produtos">
          <div className="grade-produtos">
            {catalogoProdutos.map((item) => (
              <CardProduto
                key={item.id}
                nome={item.nome}
                categoria={item.categoria}
                descricao={item.descricao}
                preco={item.preco}
                imagem={item.imagem}
              />
            ))}
          </div>
        </section>
      </main>

      <Rodape empresa="ObamaTech" ano={2026} />
    </>
  )
}

export default App