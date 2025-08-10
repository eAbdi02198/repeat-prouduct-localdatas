import React, { useState } from 'react'
import './MyUser.css'
import myuserData from '../data'
import {lasttransitionusers} from '../data'
export default function MyUser() {
  const [users, setUsers] = useState(myuserData)
  let [lasttransitionusersinfos,setLasttransitionusersinfos]=useState(lasttransitionusers)

  return (
    <div className='my-user'>
      <div className="newuser">
        <ul>
          {users.map((user, index) => (
            <li key={index}>
              <img src={user.image} alt={user.name} className="user-image" />
              <div>
                <div className="user-name">{user.name}</div>
                <div className="user-position">{user.Position}</div>
              </div>
              <span className="user-icon">{user.icon}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="lasttransitionusers">
        <table>
            <thead>
                <tr>
                    <th>customer</th>
                    <th>amount</th>
                    <th>date</th>
                    <th>status</th>
                </tr>
            </thead>
            <tbody>
                {lasttransitionusersinfos.map(lasttransitionusersinfo=>{
                    return <tr>
                        <td>{lasttransitionusersinfo.name}</td>
                        <td>{lasttransitionusersinfo.amount}</td>
                        <td>{lasttransitionusersinfo.data}</td>
                        <td>{lasttransitionusersinfo.status}</td>
                    </tr>
                })}
            </tbody>
        </table>
      </div>
    </div>
  )
}
