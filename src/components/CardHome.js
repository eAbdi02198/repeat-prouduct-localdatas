import React from 'react';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import './CardHome.css';

export default function CardHome({ title, rate, price, desc }) {
  return (
    <div className='card-home'>
      <div className="card-home-title">{title}</div>
      <div className="card-home-body">
        <div className="card-home-price">{price}</div>
        <span className="card-home-rate">
          {rate}{" "}
          {rate >= 0 ? (
            <ArrowUpwardIcon style={{ color: 'green', marginLeft: 4, fontSize: 20 }} />
          ) : (
            <ArrowDownwardIcon style={{ color: 'red', marginLeft: 4, fontSize: 20 }} />
          )}
        </span>
      </div>
      <div className="card-home-desc">{desc}</div>
    </div>
  );
}
