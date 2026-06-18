import React, { useState } from "react";
import { useFetch } from "./hooks/useFetch";

const App = () => {
  const [url, setUrl] = useState("http://localhost:3000/books");

  const { products } = useFetch(url);

  return (
    <div>

      <div className="btns">
        <button onClick={() => setUrl("http://localhost:3000/books")}>All</button>
        <button onClick={() => setUrl("http://localhost:3000/books/category/Diniy")}>Diniy</button>
        <button onClick={() => setUrl("http://localhost:3000/books/category/Hadis")}>Hadis</button>
        <button onClick={() => setUrl("http://localhost:3000/books/category/Badiiy")}>Badiiy</button>
      </div>

{products && products.map((item) => (
  <div key={item.id}>
    <h2>{item.title}</h2>
  </div>
))}
    </div>
  );
};

export default App;