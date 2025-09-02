import { createContext, useContext, useState } from 'react'

const ProdutoContext = createContext()

export function ProdutoProvider({ children }) {
  const [produtos, setProdutos] = useState([])

  const adicionarProduto = (produto) => setProdutos(prev => [...prev, { id: crypto.randomUUID(), ...produto }])

  return (
    <ProdutoContext.Provider value={{ produtos, adicionarProduto }}>
      {children}
    </ProdutoContext.Provider>
  )
}

export const useProdutos = () => useContext(ProdutoContext)
