import React from 'react'
import './Home.css'
import {homecardinfos} from '../data'
import CardHome from '../components/CardHome'
import SalesChart from '../components/SalesChart'
import MyUser from '../components/MyUser'

export default function Home() {
  return (
    <div className='home'>
<div className="home-row">
{homecardinfos.map(homecardinfo=>{
    return <CardHome {...homecardinfo} key={homecardinfo.id}></CardHome>
 })}
</div>
<SalesChart></SalesChart>
<MyUser></MyUser>
    </div>
  )
}
