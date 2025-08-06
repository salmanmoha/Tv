import s2 from "./s2.png"
import s from "./s.png"
import s4 from "./s4.png"
import s5 from "./___3_-removebg-preview.png"
function Rp ()
{
    return <>
      
    <h1 className="text-3xl text-center mt-7">Related Products</h1>
    <div className="mt-10 sm:pl-3 pl-2 sm:gap-0 gap-2 relative flex  sm:justify-evenly flex-wrap">
    <div className="bg-gray-200 sm:w-[300px] w-[180px] h-[350px] ">
        <button className=" px-5  py-1 bg-green-400 rounded-3xl mt-1">New</button>
        <i class="fa-solid fa-heart sm:text-3xl text-xl text-rose-600 absolute sm:right-[1071px] right-[200px]"></i> 
       <img className=" sm:w-[250px] w-[175px] sm:pl-8 pl-1 mt-6" src={s2} alt="" />
       <button className=" sm:px-8 px-4 py-2 sm:mt-0 mt-12 sm:ml-14 ml-7 bg-gray-300 "><i class="fa-solid fa-cart-shopping"></i>Add to cart</button>
       <p className="sm:mt-11 mt-10">Smart Tv Lorem, ipsum. </p>
       <span className="text-3xl ml-8">800$<del className="text-gray-300 text-2xl">1,000</del></span>
    </div>
  


    <div className="bg-gray-200 sm:w-[300px] w-[180px] h-[350px] ">
        <button className="px-5 py-1 bg-rose-600 rounded-full mt-1 text-white">- 10%</button>
        <i class="fa-solid fa-heart sm:text-3xl text-xl border-gray-400 border rounded-full  text-gray-500 absolute sm:right-[728px] right-4"></i> 
       <img className=" sm:w-[270px] w-[170px] sm:pl-8 pl-1 mt-4" src={s} alt="" />
       <button className=" sm:px-8 px-4 py-2 sm:mt-0 mt-14 sm:ml-14 ml-7 bg-gray-300 "><i class="fa-solid fa-cart-shopping"></i>Add to cart</button>
       <p className=" sm:mt-9 mt-10">Smart Tv Lorem, ipsum.</p>
       <span className="text-3xl ml-8">800$<del className="text-gray-300 text-2xl">1,000</del></span>

    </div>

    <div className="bg-gray-200 sm:w-[300px] w-[180px] h-[350px] sm:mt-0 mt-14">
        <button className="px-5 py-1 bg-orange-500 text-white rounded-3xl mt-1">HOT</button>
        <i class="fa-solid fa-heart sm:text-3xl text-xl text-gray-500 border border-gray-400 absolute rounded-full sm:right-[383px] right-[200px]"></i> 
       <img className=" sm:w-[270px] w-[180px] sm:pl-8 mt-3" src={s4} alt="" />
       <button className=" sm:px-8 px-4 py-2 sm:mt-0 mt-14 sm:ml-14 ml-5 bg-gray-300 "><i class="fa-solid fa-cart-shopping"></i>Add to cart</button>
       <p className="mt-11">Smart Tv Lorem, ipsum. </p>
       <span className="text-3xl ml-8">900$<del className="text-gray-300 text-2xl">1,000</del></span>

    </div>

    <div className="bg-gray-200 sm:w-[300px] w-[180px] h-[350px] sm:mt-0 mt-14 ">
        <button className=" sm:px-5 px-4 py-1 bg-purple-500 text-white rounded-3xl mt-1">2 Years warranty</button>
        <i class="fa-solid fa-heart sm:text-3xl text-xl text-gray-500 border border-gray-400  rounded-full absolute sm:right-[43px] right-3"></i> 
       <img className=" sm:w-[290px] w-[180px] sm:pl-8 sm:mt[-305px]" src={s5} alt="" />
       <button className=" sm:px-8 px-4 py-2 sm:mt-0 mt-16 sm:ml-14 ml-5 bg-gray-300 text-rose-500"><i class="fa-solid fa-cart-shopping"></i>Out of Stock</button>
       <p className="mt-11">Smart Tv Lorem, ipsum.</p>
       <span className="text-3xl ml-8">700$<del className="text-gray-300 text-2xl">1,000</del></span>

    </div>

    </div>
    </>
}
export default Rp