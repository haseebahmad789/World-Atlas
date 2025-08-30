import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Country from './Pages/Country'
import Contact from './Pages/Contact'
import Footer from './Components/Footer'

const App = () => {

  const aboutData =[
  {
    "id": 1,
    "countryName": "Pakistan",
    "Capital": "Islamabad",
    "Population": 241500000,
    "InterestingFact": "Pakistan is home to the second highest mountain in the world, K2."
  },
  {
    "id": 2,
    "countryName": "Canada",
    "Capital": "Ottawa",
    "Population": 38930000,
    "InterestingFact": "Canada has more lakes than any other country in the world."
  },
  {
    "id": 3,
    "countryName": "Brazil",
    "Capital": "Brasília",
    "Population": 214300000,
    "InterestingFact": "The Amazon Rainforest, the largest tropical rainforest, is mostly in Brazil."
  },
  {
    "id": 4,
    "countryName": "Australia",
    "Capital": "Canberra",
    "Population": 26180000,
    "InterestingFact": "Australia is home to more kangaroos than people."
  },
  {
    "id": 5,
    "countryName": "Egypt",
    "Capital": "Cairo",
    "Population": 111000000,
    "InterestingFact": "Egypt is home to the only remaining wonder of the ancient world—the Great Pyramid of Giza."
  },
  {
    "id": 6,
    "countryName": "India",
    "Capital": "New Delhi",
    "Population": 1428000000,
    "InterestingFact": "India is the world’s largest democracy."
  },
  {
    "id": 7,
    "countryName": "France",
    "Capital": "Paris",
    "Population": 67400000,
    "InterestingFact": "France is the most visited country in the world."
  },
  {
    "id": 8,
    "countryName": "South Africa",
    "Capital": "Pretoria (administrative), Cape Town (legislative), Bloemfontein (judicial)",
    "Population": 60200000,
    "InterestingFact": "South Africa has three capital cities."
  },
  {
    "id": 9,
    "countryName": "Russia",
    "Capital": "Moscow",
    "Population": 146400000,
    "InterestingFact": "Russia is the largest country in the world by land area."
  },
  {
    "id": 10,
    "countryName": "Japan",
    "Capital": "Tokyo",
    "Population": 125800000,
    "InterestingFact": "Japan is made up of over 6,800 islands."
  },
  
]



  return (
    <div className='w-full min-h-screen bg-[#0f0f0f] text-[#F1F1F1] font-[RedRose] flex flex-col items-center justify-center'>
      <Navbar/>
      <div className="w-[75%] min-h-screen mt-19">
        <Routes>
          <Route path='/' element = {<Home aboutData = {aboutData} />} />
          <Route path='/about' element = {<About aboutData = {aboutData} />} />
          <Route path='/country' element = {<Country/>} />
          <Route path='/contact' element = {<Contact/>} />
        </Routes>
      </div>
      <Footer/>
    </div>
  )
}

export default App