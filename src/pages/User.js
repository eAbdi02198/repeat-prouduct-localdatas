import React, { useState } from 'react'
import './User.css'
import { userroutes } from '../data'
import DeleteIcon from '@mui/icons-material/Delete';
import { Link } from 'react-router-dom';

export default function User() {
    let [userdatas, setUserdatas] = useState(userroutes)
    
    const deletuser = (userid) => {
        setUserdatas(userdatas.filter(user => user.id !== userid))
    }

    return (
        <div className='user-pages'>
            <div className="user-row-heade">
                <div className="user-col-head">ID</div>
                <div className="user-col-head">NAME</div>
                <div className="user-col-head">AVATAR</div>
                <div className="user-col-head">STATUS</div>
                <div className="user-col-head">TRANSACTION</div>
                <div className="user-col-head">SHOW USER DETAILS</div>
                <div className="user-col-head">DELETE USER</div>
            </div>
            {userdatas.map(userroute => (
                <div key={userroute.id} className="user-row">
                    <div className="user-col">{userroute.id}</div>
                    <div className="user-col">{userroute.username}</div>
                    <div className="user-col">
                        <img src={userroute.avatar} alt={userroute.username} />
                    </div>
                    <div className="user-col">{userroute.status}</div>
                    <div className="user-col">{userroute.tranzaction}</div>
                    <div className="user-col">
                        <Link to={`/specialuser/${userroute.id}`} className="user-link">
                            مشاهده کاربر
                        </Link>
                    </div>
                    <div className="user-col">
                        <DeleteIcon 
                            style={{ cursor: 'pointer', color: 'red' }} 
                            onClick={() => deletuser(userroute.id)} 
                        />
                    </div>
                </div>
            ))}
        </div>
    )
}
