import React from 'react'

const About = ({aboutData}) => {
  console.log(aboutData)
  return (
    <div className='w-full min-h-screen py-15'>
      <h1 className='text-center text-4xl font-bold'>Here are the Interesting Facts <br />we're proud of</h1>
      <div className="cards w-full py-10 flex gap-5 flex-wrap">
        {aboutData.map((elem, idx) => {
          return <div key={idx} className="card w-110 min-h-50 px-5 py-5 rounded-tl-4xl rounded-br-4xl border border-zinc-700">
            <h1 className='text-4xl font-bold mb-5'>{elem.countryName}</h1>
            <h3 className='text-lg text-zinc-500 mb-2'>Capital: <span className='text-[#F1F1F1]'>{elem.Capital}</span></h3>
            <h3 className='text-lg text-zinc-500 mb-2'>Population: <span className='text-[#F1F1F1]'>{elem.Population}</span></h3>
            <h3 className='text-lg text-zinc-500 mb-2'>Interesting Fact: <span className='text-[#F1F1F1]'>{elem.InterestingFact}</span></h3>
          </div>
        })}
      </div>
    </div>
  )
}

export default About