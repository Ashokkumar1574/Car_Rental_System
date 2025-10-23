import React from 'react'
import Tilte from '../components/Tilte'
import assets, { dummyCarData } from '../assets/assets'
import { useState } from 'react'
import CarCard from '../components/CarCard'
import Footer from '../components/Footer'

const Cars = () => {

   const [input , setInput] = useState("")

  return (
    <div>
      {/* Title Section */}
      <div className='flex flex-col items-center py-20 bg-light max-md:px-4'>
        <Tilte
          title='Available Cars' 
          subTitle='Browse selection of premium vehicles available for your next adventure.' 
        />

        <div className='flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow'>
        <img src={assets.search_icon} alt="" className='w-4 h-4.5 mr-2' />
        <input onClick={(e)=> setInput(e.target.value)} value={input} type="text" placeholder='Search by make, model, or keyword' className='w-full h-full rounded-full outline-none text-sm text-gray-600' />
        <img src={assets.filter_icon} alt="" className='w-4 h-4.5 ml-2' />
      </div>
      </div>
       
       <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'>
        <p className='text-gray-500 xl:px-20 max-w-7xl mx-auto'>Showing {dummyCarData.length} cars</p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4 xl:px-20 max-w-7xl mx-auto'>
          {dummyCarData.map((car, index)=>(
             <div key={index}>
              <CarCard car={car} />
             </div>
          ))}

        </div>

       </div>
      
      <Footer />

    </div>
  )
}

export default Cars