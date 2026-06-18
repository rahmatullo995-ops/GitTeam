import React, { useEffect, useState } from 'react';

const useFetch = (url) => {
    let [products, setProducts] = useState([])

    useEffect(() => {
        fetch(url)
            .then((res) => res.json())
            .then((data) => setProducts(data))
    }, [])


console.log(products);

    


  return  { products }
}

export { useFetch };
