import { createContext, useState } from 'react';

// Guarda os itens do carrinho para que as abas Produtos e Carrinho compartilhem os dados
export const CarrinhoContext = createContext();

export function CarrinhoProvider(props) {
  const [itens, setItens] = useState([]);

  function adicionar(produto) {
    setItens([...itens, produto]);
  }

  function remover(posicao) {
    setItens(itens.filter((item, i) => i !== posicao));
  }

  return (
    <CarrinhoContext.Provider value={{ itens, adicionar, remover }}>
      {props.children}
    </CarrinhoContext.Provider>
  );
}
