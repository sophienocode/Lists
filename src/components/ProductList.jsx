import React from 'react'

export default function ProductList() {

    const products = [
        {
            id: 1, name: "Iphone 16", price: '$799',
        },
        {
            id: 2, name: "Iphone 16 Plus(128GB)", price: '$899 ',
        },
        {
            id: 3, name: "Iphone 16 Pro", price: '$999',
        },
    ]


  return (
    <>
      {products.map((product) => (
        <div key={product.id} >
            <h1>
                <p>Name: { product.name } </p>
                <p>Price: { product.price } </p>
            </h1> 
        </div>

      ))  }
    </>
  )
}
