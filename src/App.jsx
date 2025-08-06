import { useState } from 'react'
function App ()
{
  return <>
  <div className='flex justify-around px-2 sm:w-full'>
    <h1 className='text-4xl font-semibold pt-2'>Nedus</h1>

   <div className='flex items-center pt-2 '>
          <input 
            className='border border-gray-300 sm:flex hidden w-96 h-10 pl-4 ' 
            type="text" 
            placeholder='Search products' 
          />
          <input 
            className='border border-gray-300 h-10 w-32 sm:flex hidden bg-gray-200 pl-2 ' 
            type="text" 
            placeholder='All Categories' 
          />
          <i className="fa-solid fa-magnifying-glass bg-black text-white text-2xl w-10 h-10 flex items-center justify-center sm:ml-0 ml-28 "></i>
        </div>
        





        
   
    <div className='mt-3 flex gap-2'>
      <button className='px-6 py-2 bg-blue-500 sm:flex hidden'>Login</button>
      <button className='px-6 py-2 bg-blue-500 sm:flex hidden'>Signin</button>
      <i class="fa-solid fa-heart text-3xl"></i> 
           <i class="fa-solid fa-cart-shopping text-3xl"></i>
           <i class="fa-solid fa-bars sm:hidden text-2xl"></i>
    </div>
  </div>



  <div className='sm:flex hidden justify-between px-10 bg-slate-800 text-white mt-2'>
    <div className='flex gap-2 bg-red-600 text-white pt-2'>
    <i class="fa-solid fa-bars text-2xl"></i>
    <h1 className='text-3xl'>All Categories</h1>
    <i class="fa-solid fa-chevron-down text-2xl"></i>
    </div>

    <div>
      <ul className='flex gap-4 text-2xl pt-2'> 
        <li>Home</li>
        <li>About</li>
        <li>Product</li>
        <li>Pagest</li>
        <li>contact</li>
      </ul>

    </div>
    <div className=' ml-[480px]'>
    <i class="fa-solid fa-headphones text-5xl text-rose-600"></i>
    </div>
    <div>   
      <div>
        <h1>Contact us</h1>
        <h1>+25261709404</h1>
      </div>
    </div>
  </div>
  <div className='text-center mt-4'>
    <h1 className='text-3xl'>TV COLLECTION</h1>
    <p className='text-gray-500'>Home/Product/TV COLLECTION</p>
  </div>
  </>
}

export default App
