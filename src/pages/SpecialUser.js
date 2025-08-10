import React, { useState } from 'react'
import './SpecialUser.css'
import { userroutes } from '../data'
import { useParams } from 'react-router-dom'

export default function SpecialUser() {
    let [spacialusers] = useState(userroutes)
    const param = +useParams().id
   
    let resultuser = spacialusers.find(item => item.id === param)
    
    if (!resultuser) {
        return <div className="spacial-user">کاربری یافت نشد.</div>
    }
    
    return (
        <div className='spacial-user'>
            <div className="user-card">
                <img src={resultuser.avatar} alt={resultuser.username} className="user-avatar" />
                <h2 className="user-name">{resultuser.username}</h2>
                <p className={`user-status ${resultuser.status === "active" ? "active" : "inactive"}`}>
                    وضعیت: {resultuser.status}
                </p>
                <p className="user-transaction">
                    تراکنش: <span>{resultuser.tranzaction}</span>
                </p>
            </div>
        </div>
    )
}
