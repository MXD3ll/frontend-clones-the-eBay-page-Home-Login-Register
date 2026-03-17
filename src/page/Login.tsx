import { faCircleInfo } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'

function Login() {
    return (
        <div>
            <div className='ml-60 flex items-center'>
                <h1>
                    <span className="text-red-500 text-[50px]">e</span>
                    <span className="text-blue-600 text-[50px]">b</span>
                    <span className="text-yellow-400 text-[50px]">a</span>
                    <span className="text-green-600 text-[50px]">y</span>
                </h1>
            </div>
            <div className='flex justify-center'>
                <div className=' w-130 h-200 mt-15'>
                    <div className='font-bold text-[30px] flex justify-center'>
                        <h1>Sing in to your account</h1>
                    </div>
                    <div className=' mt-5'>
                        <div className='flex justify-between items-center px-5'>
                            <h1>New to eBay</h1>
                            <button className='border border-black-500 py-2 px-5 rounded-full text-black w-45 ml-35'><Link to='/Register'>Create account</Link></button>
                        </div>
                        <input
                            type="text"
                            placeholder='Email or username'
                            className='w-full h-15 py-3 px-2 border-2 border-black rounded-xl mt-10 text-gray-500' />
                        <button className='py-4 px-5 rounded-full text-white w-full mt-10  bg-blue-600 font-bold text-[17px]'><Link to='/Register'>Continue</Link></button>
                        <div className='relative border-b border-black/25 mt-13'>
                            <p className='absolute top-0 right-[44%] translate-[-50%] bg-white p-2 rounded-full'>or</p>
                        </div>
                        <button className='py-4 px-5 rounded-full text-black w-full mt-15  bg-white-600 font-bold text-[19px] border border-black flex items-center'>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width={24} height={24}>
                                <path d="M564 325.8C564 467.3 467.1 568 324 568C186.8 568 76 457.2 76 320C76 182.8 186.8 72 324 72C390.8 72 447 96.5 490.3 136.9L422.8 201.8C334.5 116.6 170.3 180.6 170.3 320C170.3 406.5 239.4 476.6 324 476.6C422.2 476.6 459 406.2 464.8 369.7L324 369.7L324 284.4L560.1 284.4C562.4 297.1 564 309.3 564 325.8z" />
                            </svg><span className='ml-31'>Continue With Google</span></button>

                        <button className='py-4 px-5 rounded-full text-black w-full mt-5  bg-white-600 font-bold text-[19px]  border border-black flex items-center'>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width={24} height={24}>
                                <path d="M576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 440 146.7 540.8 258.2 568.5L258.2 398.2L205.4 398.2L205.4 320L258.2 320L258.2 286.3C258.2 199.2 297.6 158.8 383.2 158.8C399.4 158.8 427.4 162 438.9 165.2L438.9 236C432.9 235.4 422.4 235 409.3 235C367.3 235 351.1 250.9 351.1 292.2L351.1 320L434.7 320L420.3 398.2L351 398.2L351 574.1C477.8 558.8 576 450.9 576 320z" />
                            </svg><span className='ml-31'>Continue With Facebook</span></button>
                        <button className='py-4 px-5 rounded-full text-black w-full mt-5  bg-white-600 font-bold text-[19px] border border-black flex items-center'>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" width={24} height={24}>
                                <path d="M447.1 332.7C446.9 296 463.5 268.3 497.1 247.9C478.3 221 449.9 206.2 412.4 203.3C376.9 200.5 338.1 224 323.9 224C308.9 224 274.5 204.3 247.5 204.3C191.7 205.2 132.4 248.8 132.4 337.5C132.4 363.7 137.2 390.8 146.8 418.7C159.6 455.4 205.8 545.4 254 543.9C279.2 543.3 297 526 329.8 526C361.6 526 378.1 543.9 406.2 543.9C454.8 543.2 496.6 461.4 508.8 424.6C443.6 393.9 447.1 334.6 447.1 332.7zM390.5 168.5C417.8 136.1 415.3 106.6 414.5 96C390.4 97.4 362.5 112.4 346.6 130.9C329.1 150.7 318.8 175.2 321 202.8C347.1 204.8 370.9 191.4 390.5 168.5z" />
                            </svg><span className='ml-31'>Continue With Apple</span></button>
                        <div className='flex justify-center mt-5'>
                            <input
                                type="checkbox"
                                className="w-5 h-5 border border-black rounded mt-1.5"
                            />
                            <span className='text-[18px] ml-2'>stay signed <a className="text-[18px] mt-1"><FontAwesomeIcon icon={faCircleInfo} /></a></span>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default Login