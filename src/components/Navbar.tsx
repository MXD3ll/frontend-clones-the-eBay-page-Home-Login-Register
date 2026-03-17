import React from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBell, faCartArrowDown } from '@fortawesome/free-solid-svg-icons'


function Navbar() {
  return (
    <div className="flex items-center justify-between text-[12px] h-[45px] px-10">

      <ul className="flex gap-6 ml-50">
        <li>Hi! <Link to='/Login' className='text-[#0000FF]'>Sign in</Link> or <Link to='/Register' className='text-[#0000FF]'>register</Link></li>
        <li>Deals</li>
        <li>Brand Outlet</li>
        <li>Gift Cards</li>
        <li>Help & Contact</li>
      </ul>

      <ul className="flex gap-6 mr-50">
        <li>Ship to</li>
        <li>Sell</li>
        <li>
          <Link to="/">Watchlist</Link>
        </li>

        <li className="relative group">
          <Link to="/" className="flex items-center gap-1">
            My eBay ▾
          </Link>
    
          
          <div className="absolute top-6 left-0 hidden group-hover:block bg-white shadow-lg rounded-xl w-56 p-4">
            <ul className="flex flex-col gap-3 text-sm">
              <Link to ='/'><li>Summary</li></Link>
              <Link to ='/'><li>Recently Viewed</li></Link>
              <Link to ='/'><li>Bids/Offers</li></Link>
              <Link to ='/'><li>Watchlist</li></Link>
              <Link to ='/'><li>Purchase History</li></Link>
              <Link to ='/'><li>Buy Again</li></Link>
              <Link to ='/'><li>Selling</li></Link>
              <Link to ='/'><li>Saved Feed</li></Link>
              <Link to ='/'><li>Saved Searches</li></Link>
              <Link to ='/'><li>Saved Sellers</li></Link>
              <Link to ='/'><li>Payments</li></Link>
              <Link to ='/'><li>My Garage</li></Link>
              <Link to ='/'><li>Preferences</li></Link>
              <Link to ='/'><li>My Collection</li></Link>
              <Link to ='/'><li>Messages</li></Link>
              <Link to ='/'><li>PSA Vault</li></Link>
            </ul>
          </div>
        </li>
        <Link to='/'><a className="text-[18px]"><FontAwesomeIcon icon={faBell} /></a></Link>
        <Link to='/'><a className="text-[18px]"><FontAwesomeIcon icon={faCartArrowDown} /></a></Link>
      </ul>

    </div>
  )
}

export default Navbar

