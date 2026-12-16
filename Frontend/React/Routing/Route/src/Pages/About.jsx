import React from 'react'
import ShowUser from '../Components/ShowUser'
import ShowPremiumUser from '../Components/ShowPremiumUser'

export default function About() {
  return (
    <div>
      <center>About Page</center><br /><br />
      <center>
        <ShowUser name = {"Sampa"} email={"sampanayak97@gmail.com"}/>
      <ShowPremiumUser name = {"Sampa"} email={"sampanayak97@gmail.com"}/>
      </center>
    </div>
  )
}
