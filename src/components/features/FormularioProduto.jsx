import { useState } from 'react'
import { useProdutos } from '../../context/ProdutoContext'
import Input from '../ui/Input'
import Button from '../ui/Button'

export default function FormularioProduto(){
  const { adicionarProduto } = useProdutos()
  const [form,setForm] = useState({ nome:'', preco:'', marca:'', secao:'', estado:'Novo' })

  const handleChange = (e) => setForm(prev => ({...prev, [e.target.name]: e.target.value}))

  const handleSubmit = (e) => {
    e.preventDefault()
    if(!form.nome || !form.preco || !form.marca || !form.secao) return
    adicionarProduto(form)
    setForm({ nome:'', preco:'', marca:'', secao:'', estado:'Novo' })
  }

  return (
    <div className="card" style={{maxWidth: 640, margin: '0 auto 2rem'}}>
      <h2 className="h2" style={{textAlign:'center'}}>Cadastrar Novo Produto</h2>
      <form onSubmit={handleSubmit} className="row">
        <div className="row">
          <label>Seção</label>
          <select name="secao" className="select" value={form.secao} onChange={handleChange}>
            <option value="">Selecione...</option>
            <option value="Computadores">Computadores</option>
            <option value="Acessórios">Acessórios</option>
            <option value="Impressoras">Impressoras</option>
            <option value="Games">Games</option>
            <option value="Gadegts">Gadegts</option>
          </select>
        </div>
        <div className="row">
          <label>Marca</label>
          <select name="marca" className="select" value={form.marca} onChange={handleChange}>
            <option value="">Selecione...</option>
            <option value="asus">Asus</option>
            <option value="dell">Dell</option>
            <option value="hp">HP</option>
            <option value="positivo">Positivo</option>
            <option value="generic">Genérico</option>
          </select>
        </div>
        <Input label="Nome do Produto" name="nome" value={form.nome} onChange={handleChange} />
        <Input label="Preço (R$)" type="number" step="0.01" name="preco" value={form.preco} onChange={handleChange} />
        <div className="row" style={{display:'flex', gap:'1rem'}}>
          <label><input type="radio" name="estado" value="Novo" checked={form.estado==='Novo'} onChange={handleChange} /> Novo</label>
          <label><input type="radio" name="estado" value="Usado" checked={form.estado==='Usado'} onChange={handleChange} /> Usado</label>
        </div>
        <Button type="submit">Cadastrar Produto</Button>
      </form>
    </div>
  )
}
