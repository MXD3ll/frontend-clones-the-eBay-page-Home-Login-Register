import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff } from "lucide-react";
import { CountrySelect } from "react-country-state-city";
import "react-country-state-city/dist/react-country-state-city.css";

function Register() {
    const [type, setType] = useState("personal");
    const [show, setShow] = useState(false);
    const [Businessname, setBusinessname] = useState("")
    const [Whereisyourbusinessregistered, setWhereisyourbusinessregistered] = useState("")
    const [Businessemail, setBusinessEmail] = useState("")
    const [password, setPassword] = useState("");

    const isValid =
        Businessname !== "" &&
        Whereisyourbusinessregistered !== "" &&
        Businessemail !== "" &&
        password !== ""

    return (
        <div>
            <div className='flex justify-between'>
                <div className='ml-10 '>
                    <h1>
                        <span className="text-red-500 text-[50px]">e</span>
                        <span className="text-blue-600 text-[50px]">b</span>
                        <span className="text-yellow-400 text-[50px]">a</span>
                        <span className="text-green-600 text-[50px]">y</span>
                    </h1>
                </div>
                <div className='flex justify-end mt-6 mr-10 text-[18px]'>
                    <h1 className='text-gray-600'>Already have an account? <Link to='/Login' className='font-bold text-black'>Sign in</Link></h1>
                </div>
            </div>

            <div className='grid grid-cols-2'>
                <h2><img src='/image/regis2.png' alt='' className='mt-15 rounded-4xl ml-40 h-full w-190' /></h2>

                <h2>
                    <div className="max-w-xl mx-auto mt-50">

                        <div className='font-bold text-[40px] '>
                            <h2> Create an account</h2>
                        </div>
                        <div className="flex border border-gray-400 rounded-full w-142 p-1 mt-10">
                            <Link
                                to="/Register"
                                onClick={() => setType("personal")}
                                className={`w-1/2 py-2 rounded-full transition text-center
                                    ${type === "personal" ? "bg-black text-white" : "text-black"}`}
                            >
                                Personal
                            </Link>

                            <Link
                                to="/RegisterBusiness"
                                onClick={() => setType("RegisterBusiness")}
                                className={`w-1/2 py-2 rounded-full transition text-center
                                    ${type === "RegisterBusiness" ? "bg-black text-white" : "text-black"}`}
                            >
                                Business
                            </Link>
                        </div>
                        <h1 className='mt-3'>Continue to register as a business or nonprofit, or if you plan to sell a large number of goods.</h1>
                        <form className="space-y-4 mt-6">

                            <div className="flex gap-4">
                                <input
                                    type="text"
                                    placeholder="Business Name"
                                    value={Businessname}
                                    onChange={(e) => setBusinessname(e.target.value)}
                                    className="w-full border border-gray-500 rounded-lg px-4 py-2 mt-4"
                                />
                            </div>
                            <input
                                type="text"
                                placeholder="Business email"
                                value={Businessemail}
                                onChange={(e) => setBusinessEmail(e.target.value)}
                                className="w-full border border-gray-500 rounded-lg px-4 py-2 mt-4"
                            />

                            <div className="relative">
                                <input
                                    type={show ? "text" : "password"}
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full border border-gray-500 rounded-lg px-4 py-2 mt-4"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShow(!show)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 mt-2"
                                >
                                    {show ? <Eye size={20} /> : <EyeOff size={20} />}
                                </button>
                            </div>
                            <CountrySelect
                                onChange={(country) => console.log(country)}
                                placeHolder="Where is your Business Registered?"
                                containerClassName="w-full mt-4"
                                inputClassName="w-full border border-gray-500 rounded-lg px-4 py-2"
                                className="w-full border border-gray-500 rounded-lg"
                            />
                            <h1>If your business isn't registered, select your country of residence.</h1>
                            <div className='flex justify-center mt-5'>
                                <input
                                    type="checkbox"
                                    className="w-5 h-5 border border-black rounded mt-1.5"
                                />
                                <span className='text-[18px] ml-2'><h1 className='mr-50 w-full'>Im only interested in buying on eBay for now</h1></span>
                            </div>
                            <h1>By selecting Create personal account, you agree to our <Link to='' className='font-bold '>User Agreement</Link> and acknowledge reading our <Link to='' className='font-bold '>User Privacy Notice</Link>.</h1>
                        </form>
                    </div>
                </h2>
            </div>
        </div>
    )
}

export default Register