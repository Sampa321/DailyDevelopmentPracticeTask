import React from 'react'
import ShowUser from './ShowUser'

export default function ShowPremiumUser({name, email}) {
  return (
    <div>
      <span className='premium-text'>Premium</span>
      <ShowUser name={name} email={email}/>
    </div>
  )
}
