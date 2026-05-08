import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
// Importação correta para CSS Modules
import styles from './DetalhesProduto.module.css';

function DetalhesProduto() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((resposta) => {
        if (!resposta.ok) throw new Error('Produto não encontrado');
        return resposta.json();
      })
      .then((dados) => {
        if (!dados) throw new Error('Produto inexistente');
        setProduto(dados);
        setCarregando(false);
      })
      .catch(() => {
        setErro(true);
        setCarregando(false);
      });
  }, [id]);

  if (carregando) return <h2 className={styles.loadingTexto}>Buscando detalhes do produto... 📦</h2>;
  
  if (erro || !produto) {
    return (
      <div className={styles.detalhesPage} style={{ textAlign: 'center' }}>
        <h2>Produto não encontrado! 🚫</h2>
        <Link to="/" className={styles.linkVoltar}>Voltar para a loja</Link>
      </div>
    );
  }

  return (
    <div className={styles.detalhesPage}>
      <div className={styles.produtoWrapper}>
        <div className={styles.imagemContainer}>
          <img 
            src={produto.image} 
            alt={produto.title} 
            className={styles.imagemDetalhe}
          />
        </div>

        <div className={styles.infoContainer}>
          <span className={styles.categoriaTag}>{produto.category}</span>
          <h1 className={styles.tituloProduto}>{produto.title}</h1>
          <h2 className={styles.precoDestaque}>
            R$ {produto.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </h2>
          
          <p className={styles.descricaoTexto}>{produto.description}</p>
          
          <div className={styles.avaliacaoBox}>
            <strong>{produto.rating?.rate}</strong> / 5 ({produto.rating?.count} avaliações)
          </div>

          <Link to="/" className={styles.linkVoltar}>
            ← Voltar para a Loja
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DetalhesProduto;