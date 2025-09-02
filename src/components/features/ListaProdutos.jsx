import ProdutoCard from './ProdutoCard'

export default function ListaProdutos({ produtos }){
  const produtosPorSecao = produtos.reduce((acc, item) => {
    if(!acc[item.secao]) acc[item.secao] = []
    acc[item.secao].push(item)
    return acc
  }, {})

  return (
    <div>
      {Object.keys(produtosPorSecao).length === 0 && (
        <p style={{textAlign:'center', color:'#6b7280'}}>Nenhum produto cadastrado ainda.</p>
      )}
      {Object.keys(produtosPorSecao).map(secao => (
        <section key={secao} style={{marginBottom:'2rem'}}>
          <h2 className="section-title">{secao}</h2>
          <div className="grid">
            {produtosPorSecao[secao].map((p) => (
              <ProdutoCard key={p.id} produto={p} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
