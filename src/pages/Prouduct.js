import React, { useState } from 'react'
import { prouducts } from '../data'
import './Prouduct.css'
import { Link } from 'react-router-dom'

export default function Prouduct() {
  const [prouductsdata, setProuductsdata] = useState(prouducts)

  return (
    <div className="prouduct-container">
      {prouductsdata.map((prouduct) => (
        <div key={prouduct.id} className="prouduct-card">
          <img src={prouduct.avatar} alt={prouduct.name} className="prouduct-img" />
          <h3 className="prouduct-name">{prouduct.name}</h3>
          <p className="prouduct-price">{prouduct.price}</p>
          <p className="prouduct-stock">موجودی: {prouduct.stocke}</p>
          <p>
            <Link 
              to={`/specialprouduct/${prouduct.id}`} 
              className="prouduct-detail-link"
            >
              مشاهده جزییات محصول
            </Link>
          </p>
        </div>
      ))}
    </div>
  )
}
