import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff } from "lucide-react";

function Register() {
    const [type, setType] = useState("personal");
    const [show, setShow] = useState(false);
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("");

    const isValid =
        firstName !== "" &&
        lastName !== "" &&
        email !== "" &&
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
                <h2><img src='/image/regis.png' alt='' className='mt-15 rounded-4xl ml-40 h-full w-190' /></h2>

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
                        <form className="space-y-4 mt-10">

                            <div className="flex gap-4">
                                <input
                                    type="text"
                                    placeholder="First Name"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    className="w-1/2 border border-gray-500 rounded-lg px-4 py-2"
                                />

                                <input
                                    type="text"
                                    placeholder="Last Name"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    className="w-1/2 border border-gray-500 rounded-lg px-4 py-2"
                                />
                            </div>

                            <input
                                type="text"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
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
                                    className="absolute right-3 top-1/2 -translate-y-1/2 mt-4"
                                >
                                    {show ? <Eye size={20} /> : <EyeOff size={20} />}
                                </button>
                            </div>
                            <h1>By selecting Create personal account, you agree to our <Link to='' className='font-bold '>User Agreement</Link> and acknowledge reading our <Link to='' className='font-bold '>User Privacy Notice</Link>.</h1>
                            <button
                                type="submit"
                                disabled={!isValid}
                                className={`w-full py-3 rounded-full text-white
                                    ${isValid ? "bg-blue-600" : "bg-gray-300 cursor-not-allowed"}`}>
                                Create personal account</button>
                            <div className='relative border-b border-black/25 mt-8'>
                                <p className='absolute top-0 right-[27%] translate-[-50%] bg-white p-2 rounded-full '>or continue with</p>
                            </div>

                            <div className="flex justify-center gap-6 mt-10">
                                <button className="flex items-center gap-3 px-8 py-3 border border-gray-400 rounded-full font-semibold">
                                    <svg width={20} height={20} viewBox="0 0 640 640">
                                        <path d="M564 325.8C564 467.3 467.1 568 324 568C186.8 568 76 457.2 76 320C76 182.8 186.8 72 324 72C390.8 72 447 96.5 490.3 136.9L422.8 201.8C334.5 116.6 170.3 180.6 170.3 320C170.3 406.5 239.4 476.6 324 476.6C422.2 476.6 459 406.2 464.8 369.7L324 369.7L324 284.4L560.1 284.4C562.4 297.1 564 309.3 564 325.8z" />
                                    </svg>
                                    Google
                                </button>

                                <button className="flex items-center gap-3 px-8 py-3 border border-gray-400 rounded-full font-semibold">
                                    <svg width={20} height={20} viewBox="0 0 640 640">
                                        <path d="M447.1 332.7C446.9 296 463.5 268.3 497.1 247.9C478.3 221 449.9 206.2 412.4 203.3C376.9 200.5 338.1 224 323.9 224C308.9 224 274.5 204.3 247.5 204.3C191.7 205.2 132.4 248.8 132.4 337.5C132.4 363.7 137.2 390.8 146.8 418.7C159.6 455.4 205.8 545.4 254 543.9C279.2 543.3 297 526 329.8 526C361.6 526 378.1 543.9 406.2 543.9C454.8 543.2 496.6 461.4 508.8 424.6C443.6 393.9 447.1 334.6 447.1 332.7z" />
                                    </svg>
                                    Apple
                                </button>

                                <button className="flex items-center gap-3 px-8 py-3 border border-gray-400 rounded-full font-semibold">
                                    <svg width={20} height={20} viewBox="0 0 640 640">
                                        <path d="M576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 440 146.7 540.8 258.2 568.5L258.2 398.2L205.4 398.2L205.4 320L258.2 320L258.2 286.3C258.2 199.2 297.6 158.8 383.2 158.8C399.4 158.8 427.4 162 438.9 165.2L438.9 236C432.9 235.4 422.4 235 409.3 235C367.3 235 351.1 250.9 351.1 292.2L351.1 320L434.7 320L420.3 398.2L351 398.2L351 574.1C477.8 558.8 576 450.9 576 320z" />
                                    </svg>
                                    Facebook
                                </button>
                            </div>
                        </form>
                    </div>
                </h2>
            </div>
        </div>
    )
}

export default Register