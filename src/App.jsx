import { ProdutoProvider } from './context/ProdutoContext'
import Home from './pages/Home'

export default function App(){
  return (
    <ProdutoProvider>
      <Home />
    </ProdutoProvider>
  )
}
