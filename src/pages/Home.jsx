import Container from '../components/layout/Container'
import FormularioProduto from '../components/features/FormularioProduto'
import ListaProdutos from '../components/features/ListaProdutos'
import { useProdutos } from '../context/ProdutoContext'

export default function Home(){
  const { produtos } = useProdutos()

  return (
    <Container>
      <header>
        <h1>Loja de Informática</h1>
      </header>
      <FormularioProduto />
      <ListaProdutos produtos={produtos} />
    </Container>
  )
}
