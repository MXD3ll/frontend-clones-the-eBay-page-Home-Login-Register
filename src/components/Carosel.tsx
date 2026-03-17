import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { Link } from 'react-router-dom'

interface Product {
    desc: string
    price: string
    oldprice?: string
    img: string
}

const products: Product[] = [
    {
        desc: "Makita MAC100Q-R Quiet Series 1/2 HP\n1 gal. Air Compressor Certified...",
        price: '4,003.76',
        oldprice: '5,327.69',
        img: '/image/shop.png',
    },
    {
        desc: 'DEWALT DWS780R 12 in Dual Bevel\nSliding Compound Miter Saw Certified...',
        price: '16,791.00',
        oldprice: '22,603.38',
        img: '/image/shop1.png'
    },
    {
        desc: 'Google Pixel 8 Pro 256GB Factory\nUnlocked - Good...',
        price: '10,914.04',
        oldprice: '29,061.90',
        img: '/image/shop2.png'
    },
    {
        desc: 'Sony a1 II Mirrorless Camera Body Sony\nUSA Dealer *Sony USA Warranty...',
        price: '184,026.41',
        img: '/image/shop3.png',
    },
    {
        desc: 'Skullcandy CRUSHER ANC 2 Wireless\nHeadphones SENSORY BASS...',
        price: '2,938.16',
        oldprice: '8,072.43',
        img: '/image/shop4.png'
    },
    {
        desc: 'eufy SoloCam S3 Solar Wireless\nSecurity Camera 360°PTZ...',
        price: '2,905.87',
        oldprice: '6,457.88',
        img: '/image/shop5.png',
    },
    {
        desc: 'Lenovo LOQ 15.6" FHD 144Hz AMD\nRyzen 7 250 NVIDIA RTX 5060 Laptop...',
        price: '32,290.68',
        oldprice: '37,134.33',
        img: '/image/shop6.png',
    },
    {
        desc: 'Acer Nitro 60 Desktop i7-14700F RTX\n5070 32GB 1TB SSD N60-641...',
        price: '45,045.62',
        oldprice: '53,279.83',
        img: '/image/shop7.png',
    },
    {
        desc: 'Invicta Racing Men 48.5mm Tonneau\nQuartz Watch - Choice of Color',
        price: '1,452.77',
        img: '/image/shop8.png',
    },
    {
        desc: 'Gucci Unisex-Adult GG Logo Wool And\nSilk Scarf',
        price: '6,457.88',
        oldprice: '15,754.95',
        img: '/image/shop9.png',
    },
    {
        desc: 'Crocs Adult Bayaband Flip Flop Sandals',
        price: '645.50',
        img: '/image/shop10.png',
    },
    {
        desc: 'Italian 14k Yellow Gold Engravable Baby\nKid ID Figaro Bracelet 5.5" 1.8 grams',
        price: '9,025.01',
        oldprice: '14,530.95',
        img: '/image/shop11.png',
    },
    {
        desc: 'NEW 2025 Golf Buddy Voice XL GPS\nSpeaker Pre Loaded 40k course...',
        price: '2,421.50',
        oldprice: '6,457.88',
        img: '/image/shop12.png',
    },
    {
        desc: 'New Breitling Endurance Pro 44 Black\nDial Light Unisex Watch X82310281B1S2',
        price: '83,624.00',
        oldprice: '119,476.70',
        img: '/image/shop13.png',
    },
    {
        desc: 'Certified 1 cttw Round Cut Natural\nDiamond Studs 14K Rose Gold',
        price: '19,342.31',
        oldprice: '88,798.64',
        img: '/image/shop14.png',
    },

]

function Carosel() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: 'start' })

    return (
        <div className='w-full bg-[#FOFOFO]'>
            <div className='ml-80'>
                <h2 className=" mt-15 text-[30px] font-bold">Today's Deals</h2>
                <h2>All With Free Shipping</h2>
            </div>
            <div className='overflow-hidden px-4' ref={emblaRef}>
                <div className='flex gap-4'>
                    {products.map((product, i) => (
                        <div key={i}>
                            <div className='w-70 h-70 rounded-4xl overflow-hidden mb-4 mx-auto '>
                                <img
                                    src={product.img}
                                    className='w-full h-full object-cover rounded-4xl hover:scale-101 transition-all duration-300'
                                />
                            </div>
                            <div className='text-[15px]'>
                                <p className='whitespace-pre-line'>{product.desc}</p>

                                <div className='flex items-center gap-2 mt-2'>
                                    <p className='font-bold'>THB {product.price}</p>
                                    {product.oldprice && (
                                        <p className="text-gray-600 line-through text-sm">THB {product.oldprice}</p>)}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='flex justify-end gap-2 mt-5 px-4'>
                    <button onClick={() => emblaApi?.scrollPrev()} className='w-10 h-10 rounded-full bg-gray-300 hover:bg-gray-200 text-4xl flex justify-center items-center pb-3'>‹</button>
                    <button onClick={() => emblaApi?.scrollNext()} className='w-10 h-10 rounded-full bg-gray-300 hover:bg-gray-200 text-4xl flex justify-center items-center pb-3'>›</button>
                </div>
            </div>
        </div>
    );
}

export default Carosel