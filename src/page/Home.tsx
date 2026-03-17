import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCamera, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import Product from '../components/Product'
import Carosel from "../components/Carosel";


function Home() {
  const [open, setOpen] = useState(false);

  const products: string[] = ["Laptops", "Computer parts", "Smartphones", "Enterprise networking", "Tablets and eBooks", "Storage and blank media", "Lenses and filters"]
  const productss: string[] = ["Tech", "Motors", "Luxury", "Collectibles and art", "Home and garden", "Trading cards", "Health and beauty"]

  const images = [
    "/image/img1.png",
    "/image/img2.png",
    "/image/img3.png",
    "/image/img4.png",
    "/image/img5.png",
    "/image/img6.png",
    "/image/img7.png",
  ]

  const img = [
    "/image/item.png",
    "/image/item1.png",
    "/image/item2.png",
    "/image/item3.png",
    "/image/item4.png",
    "/image/item5.png",
    "/image/item6.png",
  ]

  const slide = [
    { id: 1, img: "/image/sceen.png" },
    { id: 2, img: "/image/sceen2.png" },
    { id: 3, img: "/image/sceen3.png" },
    { id: 4, img: "/image/sceen4.png" },
  ]
  const [current, setCurrent] = useState(0)
    ;
  const prev = () => setCurrent((c) => (c - 1 + slide.length) % slide.length)
  const next = () => setCurrent((c) => (c + 1) % slide.length)

  return (
    <div>
      <Navbar />
      <div className='ml-60 flex items-center'>
        <h1>
          <span className="text-red-500 text-[50px]">e</span>
          <span className="text-blue-600 text-[50px]">b</span>
          <span className="text-yellow-400 text-[50px]">a</span>
          <span className="text-green-600 text-[50px]">y</span>
        </h1>

        <span className="relative group ml-3 mt-6">
          <Link to="/" onClick={() => setOpen(!open)} className="text-gray-600">Shop by category ▾</Link>
          {open && (
            <div className="absolute top-6 left-0 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 bg-white shadow-lg rounded-xl">
              <ul className="grid grid-cols-3 gap-30 w-350 p-4">

                <div className="w-100">
                  <Link to='/'><h1 className="font-bold">Motors</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Parts & Accessories</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Cars & Trucks</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Motorcycles</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">OtherVehicles & Trailers</h1></Link>

                  <Link to='/'><h1 className="font-bold mt-10">Clothing,Shoes & Accessories</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Women</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Men</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Handbags</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Collectible Sneakers</h1></Link>

                  <Link to='/'><h1 className="font-bold mt-10">Sporting Good</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Hunting Equipment</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Golf Equipment</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Outdoor Sports</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Cycling Equipment</h1></Link>

                  <Link to='/'><h1 className="mt-8 font-bold">All Bland &gt;</h1></Link>
                </div>

                <div className="w-100">
                  <Link to='/'><h1 className="font-bold">Electronics</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Computers, Tablets & Network Hardware</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Cell Phones, Smart Watches & Accessories</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Video Games & Consoles</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Cameras & Photo</h1></Link>

                  <Link to='/'><h1 className="font-bold mt-10">Business & Industrial</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Modular & Prefabricated Buildings</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Test, Measurement & Inspection Equipment</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Heavy Equipment, Parts & Attachments</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Restaurant & Food Service</h1></Link>

                  <Link to='/'><h1 className="font-bold mt-10">Jewelry & Watches</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Luxury Watches</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Wristwatches</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Fashion Jewelry</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Fine Jewelry</h1></Link>

                  <Link to='/'><h1 className="mt-8 font-bold">All Categories &gt;</h1></Link>
                </div>

                <div className="w-100">
                  <Link to='/'><h1 className="font-bold">Collectibles & Art</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Trading Cards</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Collectibles</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Coins & Paper Money</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Sports Memorabilia, Fan Shop & Sports Cards</h1></Link>

                  <Link to='/'><h1 className="font-bold mt-10">Home & Garden</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Yard, Garden & Outdoor Living Items</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Tools & Workshop Equipment</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Home Improvement</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Kitchen, Dining & Bar Supplies</h1></Link>

                  <Link to='/'><h1 className="font-bold mt-10">Other Categories</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Books, Movies & Music</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Toys & Hobbies</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Health & Beauty</h1></Link>
                  <Link to='/'><h1 className="mt-2 text-gray-500">Baby Essentials</h1></Link>

                  <Link to='/'><h1 className="mt-8 font-bold">Sales & Events &gt;</h1></Link>
                </div>

              </ul>
            </div>
          )}
        </span>
        <span className="ml-3 mt-6">
          <div className="flex items-center border-2 border-black rounded-full overflow-hidden w-[1100px] h-[45px]">
            <a className="text-[18px] text-gray-600 ml-4"><FontAwesomeIcon icon={faMagnifyingGlass} /></a>
            <input
              type="text"
              placeholder="Search for anything "
              className="flex-1 px-4 outline-none text-gray-600"
            />

            <a className="text-[18px]"><FontAwesomeIcon icon={faCamera} /></a>

            <div className="flex items-center gap-3 px-4 ">
              <span className="relative group">
                <Link to="/" className="flex items-center gap-1 text-gray-600">All Categories ▾</Link>
              </span>
            </div>
          </div>
        </span>

        <div className="mt-6 ml-3">
          <button className='bg-[#326AFA] py-2 px-4 rounded-full text-white w-30' onClick={() => alert("Search")}>Search</button>
          <Link to='/'><span className="ml-3 text-gray-600 hover:text-blue-600">Advanced &gt;</span></Link>
        </div>
      </div>
      <div className="mt-8 flex flex justify-center gap-7 text-[15px]">
        <Link to='/' className="hover:text-blue-600"><h1>Saved</h1></Link>
        <Link to='/' className="hover:text-blue-600"><h1>Electronice</h1></Link>
        <Link to='/' className="hover:text-blue-600"><h1>Motors</h1></Link>
        <Link to='/' className="hover:text-blue-600"><h1>Fashion</h1></Link>
        <Link to='/' className="hover:text-blue-600"><h1>Collectibles and Art</h1></Link>
        <Link to='/' className="hover:text-blue-600"><h1>Sport</h1></Link>
        <Link to='/' className="hover:text-blue-600"><h1>Health & Beauty </h1></Link>
        <Link to='/' className="hover:text-blue-600"><h1>Industrial Equipment</h1></Link>
        <Link to='/' className="hover:text-blue-600"><h1>Home & Garden</h1></Link>
        <Link to='/' className="hover:text-blue-600"><h1>Deals</h1></Link>
        <Link to='/' className="hover:text-blue-600"><h1>Sell</h1></Link>
      </div>
      <div className='ml-80 mt-15 text-[30px] font-bold'>The future in your hands</div>

      <div className='flex  justify-center text-[15px] gap-10 '>
        {products.map((product, index) => (
          <Product name={product} image={images[index]} />
        ))}
      </div>
      <div className="w-[1446px] mx-auto select-none">
        <div className="relative rounded-2xl overflow-hidden">
          {slide.map((s, i) => (
            <div key={s.id} className={`transition-opacity duration-500 ${i === current
                ? "opacity-100 relative"
                : "opacity-0 absolute inset-0"
              }`}>
              <img src={s.img} alt={`slide-${s.id}`} className="w-full h-[350px] object-cover" />
            </div>
          ))}
            <button onClick ={prev} className="absolute right-24 bottom-2   z-10 bg-white hover:bg-white text-gray-800 rounded-full w-9 h-9 flex items-center justify-center shadow transition">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width={23} height={23}><path fill="rgb(51, 46, 90)" d="M201.4 297.4C188.9 309.9 188.9 330.2 201.4 342.7L361.4 502.7C373.9 515.2 394.2 515.2 406.7 502.7C419.2 490.2 419.2 469.9 406.7 457.4L269.3 320L406.6 182.6C419.1 170.1 419.1 149.8 406.6 137.3C394.1 124.8 373.8 124.8 361.3 137.3L201.3 297.3z"/></svg> </button>
            <button onClick ={next} className="absolute right-14 bottom-2  z-10 bg-white hover:bg-white text-gray-800 rounded-full w-9 h-9 flex items-center justify-center shadow transition">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width={23} height={23}><path fill="rgb(51, 46, 90)" d="M439.1 297.4C451.6 309.9 451.6 330.2 439.1 342.7L279.1 502.7C266.6 515.2 246.3 515.2 233.8 502.7C221.3 490.2 221.3 469.9 233.8 457.4L371.2 320L233.9 182.6C221.4 170.1 221.4 149.8 233.9 137.3C246.4 124.8 266.7 124.8 279.2 137.3L439.2 297.3z"/></svg> </button>
        </div>
      </div>

      <div className="ml-80">
        <h2 className=" mt-15 text-[30px] font-bold">Shopping made easy</h2>
        <h2 >Enjoy reliability, secure deliveries and hassle-free returns.
          <button className='ml-250 bg-[#191919] py-2 px-4 rounded-full text-white font-bold' onClick={() => alert("start")}>Start now</button>
        </h2>
      </div>
      <Link to=''>
        <img src='/image/imag1.png' alt='' className='mt-15 rounded-4xl hover:scale-101 transition-all duration-300 ml-80 w-[1446px] h-[350px]' />
      </Link>
      <Carosel />

      <div className='ml-80 mt-15 text-[30px] font-bold'>Trending on eBay</div>
      <div className='flex  justify-center text-[15px] gap-10 '>
        {productss.map((product, index) => (
          <Product name={product} image={img[index]} />
        ))}
      </div>
      <Link to=''>
        <img src='/image/shopall.png' alt='' className='mt-15 rounded-4xl hover:scale-101 transition-all duration-300 ml-80' />
      </Link>
    </div>
  );
}

export default Home;