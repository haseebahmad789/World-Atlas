import axios from 'axios'
import React, { useEffect, useState, useTransition } from 'react'

const Country = () => {

  const [Data, setData] = useState([])
  const [Loading, setLoading] = useState(true)
  const [Search, setSearch] = useState('')
  const [SortOrder, setSortOrder] = useState('')

  console.log(Search)

  const getData = async () => {
    const response = await axios.get('https://restcountries.com/v3.1/all?fields=name,capital,population,region,flags')
    console.log(response.data)
    setData(response.data)
    setTimeout(() => {
      setLoading(false)
    }, 3000);
  }

  useEffect(() => {
    getData()
  }, [])

   // 🔍 Filter logic based on Search input
  let filteredData = Data
  .filter((country) =>
    country.name.common.toLowerCase().includes(Search.toLowerCase())
  )
    if (SortOrder === 'asc') {
    filteredData = filteredData.sort((a, b) =>
      a.name.common.localeCompare(b.name.common)
    );
  } else if (SortOrder === 'desc') {
    filteredData = filteredData.sort((a, b) =>
      b.name.common.localeCompare(a.name.common)
    );
  }
  

  return (
    <div className='w-full min-h-screen  flex flex-col gap-10'>
      <div className="cards w-full py-10 px-5 flex items-center justify-center gap-5 flex-wrap ">

        <div className="filters w-full py-6 flex justify-center gap-6">
          <input
          value={Search}
          onChange={(e) => {setSearch(e.target.value)}}  
          type="search" className='outline-none border border-zinc-700 px-4 py-2 text-2xl mb-4 rounded-xl'  placeholder='Search...'/>
          <button onClick={() => setSortOrder('asc')} className='h-13 px-10 rounded-lg cursor-pointer border border-zinc-700'>Asc</button>
          <button onClick={() => setSortOrder('desc')} className='h-13 px-10 rounded-lg cursor-pointer border border-zinc-700'>Desc</button>
        </div>

        {Loading ? <div class="loader"></div> :
        filteredData.map((elem, idx) => {
          return <div key={idx} className="card w-100 min-h-50 px-5 py-5 rounded-tl-2xl rounded-br-2xl flex flex-col items-center justify-center border border-zinc-700 ">
          <img className='w-80 h-50 rounded-lg mb-6' src={elem.flags.png} alt="Image" />
          <h1 className='text-4xl font-bold mb-5'>{elem.name.common.length > 10 ? elem.name.common.slice(0,10) + " ..." : elem.name.common}</h1>
          <h3 className='text-lg text-zinc-500 mb-2'>Population: <span className='text-[#F1F1F1]'>{elem.population}</span></h3>
          <h3 className='text-lg text-zinc-500 mb-2'>Region: <span className='text-[#F1F1F1]'>{elem.region}</span></h3>
          <h3 className='text-lg text-zinc-500 mb-2'>Capital: <span className='text-[#F1F1F1]'>{elem.capital}</span></h3>
        </div>
        })
        }
        
      </div>
    </div>
  )
}

export default Country