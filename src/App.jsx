import { useState, useEffect, useMemo, useCallback } from 'react'
import './App.css'

export const App = () => {
  const [query, setQuery] = useState([]);
  const [text, setText] = useState("");
  const [product, setProduct] = useState([]);
  useEffect(() => {
    const handler = setTimeout(() => {
      fetch(`http://localhost:3333/products?search=${text}`)
        .then(res => res.json())
        .then(data => setQuery(data))
        .catch(err => console.error("dati non trovati", err));
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [text]);

  const arrFiltrato = useMemo(() => {
    return query.filter((qry) => {
      const prodottoRitornato = (qry.name.toLowerCase().includes(text.toLowerCase()));
      return prodottoRitornato;
    });
  }, [text, query]);
  console.log(arrFiltrato);

  const productChase = useCallback(async (id) => {
    try {
      await fetch(`http://localhost:3333/products/${id}`)
        .then(res => res.json())
        .then(data => setProduct(data))
        .catch(err => console.error("dati non ricevuti", err));
    }
    catch (err) {
      console.error("chiamata fallita", err)
    }
  }, []);

  const handleSelect = (id) => {
    setText("");
    productChase(id);
  };

  console.log(product);

  return (
    <>
      <header>Nuovo E-COMMERCE</header>
      <main>
        <div className="campo-a-tendina">
          <input type="text" placeholder='Cerca oggetti' onChange={e => setText(e.target.value.toLowerCase())} value={text} />
          <div className="tendina"></div>
        </div>

        <ul>{arrFiltrato.map((item) => (
          text.length > 0 && <div className="container" key={item.id}>
            <button type='button' onClick={() => handleSelect(item.id)}>
              <li>{item.name} {item.brand}</li>
              <img src={item.image} alt="prodotto immagine" />
              <li>{item.description} {item.color}</li>
              <h2>{item.price}</h2>
            </button>
          </div>
        ))}</ul>


      </main>
      <footer>
        <div className="product-choice">
          Questo è il prodotto selezionato {product && (
            <article>
              <h1>{product.name} {product.brand}</h1>
              <img src={product.image} alt={product.name} />
              <p>{product.description}</p>
              <p>{product.color}</p>
              <h2>{product.price}</h2>
            </article>
          )}
        </div>
      </footer>
    </>
  )
}


