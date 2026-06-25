import React from 'react'
import Section1 from './components/Section1/Section1'

const App = () => {

  const data=[
    {
      img:'../public/Profile/pic1.png',
      intro:'Prime customers, that have access to bank credit and are satisfied with the curent product',
      color:'DC2626',
      tag:'Satisfied'
    },
    {
      img:'../public/Profile/pic2.png',
      intro:'Prime customers, that have access to bank credit and are not satisfied with the curent service',
      color:'2563EB',
      tag:'Underdeserved'
    },
    {
      img:'../public/Profile/pic3.png',
      intro:'Customers from near-prime and sub-prime segments with no access to bank credit',
      color:'#4338CA',
      tag:'Underbanked'
    },
    {
      img:'../public/Profile/pic4.png',
      intro:'Young professionals and first-time borrowers with growing financial needs and strong future potential',
      color:'#7C3AED',
      tag:'Emerging'
    },
    {
      img:'../public/Profile/pic5.png',
      intro:'High-income customers seeking premium financial products, wealth management, and exclusive benefits.',
      color:'#0F766E',
      tag:'Affluent'
    }
  ]
  return (
    <div> 
      <Section1 users={data}/>
    </div>
  )
}

export default App