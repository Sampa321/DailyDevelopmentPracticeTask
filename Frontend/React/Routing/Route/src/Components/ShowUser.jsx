import React from 'react'

export default function ShowUser({name, email}) {
  return (
    <div className='card'>
        <h3>Name : {name}</h3>
        <h3>Email : {email}</h3>
    </div>
  )
}
