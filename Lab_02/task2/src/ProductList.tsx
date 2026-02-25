import React from 'react';
import { Card } from './Card';

type Product = {
  id: number;
  name: string;
  price: number;
};

const products: Product[] = [
  { id: 1, name: 'Widget', price: 9.99 },
  { id: 2, name: 'Gadget', price: 14.5 },
  { id: 3, name: 'Thingamajig', price: 4.75 },
];

export function ProductList() {
  return (
    <>
      {products.map((product) => (
        <Card
          key={product.id}
          title={product.name}
          className="product-card"
        >
          <p>Price: ${product.price}</p>
        </Card>
      ))}
    </>
  );
}

