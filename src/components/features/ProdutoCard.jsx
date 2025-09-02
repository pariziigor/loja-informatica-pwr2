import { formatCurrency } from '../../utils/format'

export default function ProdutoCard({ produto }){
  const logos = {
    asus: '/assets/logos/asus-logo.png',
    dell: '/assets/logos/dell-logo.png',
    hp: '/assets/logos/hp-logo.png',
    positivo: '/assets/logos/positivo-logo.png',
    generic: '/assets/logos/generic-logo.png',
  }
  const logo = logos[produto.marca] || logos.generic

  return (
    <div className="card" style={{textAlign:'center'}}>
      <img src={logo} alt={produto.marca} className="logo" />
      <h3 style={{margin:'0.5rem 0'}}>{produto.nome}</h3>
      <div className="price">{formatCurrency(produto.preco)}</div>
      <div className={`badge ${produto.estado==='Novo' ? 'badge--novo':'badge--usado'}`}>
        {produto.estado==='Novo' ? 'Produto Novo' : 'Produto Usado'}
      </div>
    </div>
  )
}
