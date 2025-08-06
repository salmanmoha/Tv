import imgOne from "./RCA Smart TV 24 Pollici (60 cm) Google TV HD con WiFi, Bluetooth, Triplo Tuner (DVB-T_T2, DVB-C, DVB-S_S2), App Store, 2025.jpeg"
import imgTwo from "./Panasonic 75 inch LX650Z 4K ANDROID 2022 TV.jpeg"
import imgt from "./_.jpeg"
import imgtwo from "./The Ultimate Guide to Smart TV Platforms_ Fire TV, Roku, WebOS, and More.jpeg"
import { useState } from "react"
function Product ()
{
    const [counter,setcounter]= useState(1)
    const Price = 600.72
    const increment = ()=>{
        setcounter(counter+1)
    }
    
    const Decrement = ()=>{
        if(counter>1)
        setcounter (counter -1)
    }
    return <>
  
    <div className="sm:flex block">
        <div className="sm:pl-3 pl-28  w-[250px]">
            <div className="border border-orange-600">
                <img className="w-[200px]" src={imgOne} alt="" />
            </div>

            <div>
                <img className="w-[210px]" src={imgTwo} alt="" />
            </div>

            <div>
                <img className="w-[200px]" src={imgt} alt="" />
            </div>
        </div>


        <div className="bg-gray-200  sm:w-[700px] w-[390px] pl-11 sm:pt-24 pt-14 sm:h-[650px] h-80 mt-3">
            <div>
                <img className=" sm:w-[600px] w-[300px]" src={imgtwo} alt="" />
            </div>
        </div>

     <div className="space-y-7 mt-2">
        <div className="pl-3">
            <h1>Brand LG</h1>
            <h1>Model Samrt</h1>
            <h1>Availability</h1>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugiat, magnam.</p>
        </div>
        <div className="pl-3 text-orange-500">
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        <i class="fa-solid fa-star"></i>
        </div>
        <div className="pl-5">
         <ul className="list-disc">
            <li>Lorem, ipsum dolor sit amet consectetur adipisicing.</li>
            <li>Lorem, ipsum dolor sit amet consectetur adipisicing.</li>
            <li>Lorem, ipsum dolor sit amet consectetur adipisicing.</li>
            <li>Lorem, ipsum dolor sit amet consectetur adipisicing.</li>
         </ul>
        </div>
        <hr />
        <div className="pl-3 sm:w-full ">
            <button className=" sm:px-12 px-8 py-2 border">100$</button>
            <button className="px-12 py-2 ">200$</button>
            <button className="px-12 py-2 ">400$</button>
        </div>
        <div className="pl-3">
            <button className=" sm:px-12 px-8 py-2">700$</button>
            <button className="px-12 py-2 ">800$</button>
            <button className="px-12 py-2 ">900$</button>
        </div>
        <hr />
        <div className="pl-3">
            <h1>USD(texes)</h1>
            <h1 className="text-2xl">{Price*counter} <span className="text-gray-400 text-xl" ><del>$800</del></span></h1>
        </div>
        <div className="pl-3 flex w-full  gap-2">
            <div>
            <button onClick={increment} className=" sm:px-4 px-3 py-2 bg-gray-300 border">+</button>
            <button className="px-4 py-2 bg-gray-300 border">{counter}</button>
            <button onClick={Decrement} className="px-4 py-2 bg-gray-300 border">-</button>
            </div>
            <div className="flex gap-2 sm:mt-0 ">
            <button className='px-6 py-2 bg-orange-500 text-white'>Buy now</button>
            <button className='px-6 py-2 border'>Add to cart</button>

            </div>
        </div>
     </div>




    </div>
    
    </>
}
export default Product