import React from 'react'
import Collections from '../components/Collections'
import Header from '../components/Header'
import Footer from'../components/Footer'
import Banner from'../components/Banner'
import WomenCollection from '../components/WomenCollection'
import { Gents,Ladies } from '../data'
import { useState } from 'react'
export const MainPage = () => {
  const[menfashion, setmenfasthion] =useState(Gents)
    const[womenfashion, setwomenfasthion] =useState(Ladies)
  console.log(Gents)
  return (
    <div>
    <Header/>
      <Banner/>
           <Collections fashion = {menfashion}/>
           <WomenCollection womenfashion = {womenfashion}/>
                 <Footer/>

    </div>
  )
}
export default MainPage