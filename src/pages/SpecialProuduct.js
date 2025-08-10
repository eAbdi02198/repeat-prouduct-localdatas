import React, { useState } from 'react';
import './SpecialProuduct.css';
import { useParams } from 'react-router-dom';
import { prouducts } from '../data';

export default function SpecialProuduct() {
  const { id } = useParams();
  const param = Number(id);

  const [products] = useState(prouducts);

  const product = products.find(p => p.id === param);

  if (!product) {
    return <div>محصولی یافت نشد.</div>;
  }

  return (
    <div className="special-prouduct">
      <img src={product.avatar} alt={product.name} className="special-prouduct-img" />
      <h2>{product.name}</h2>
      <p>قیمت: {product.price}</p>
      <p>موجودی: {product.stocke}</p>
    </div>
  );
}
