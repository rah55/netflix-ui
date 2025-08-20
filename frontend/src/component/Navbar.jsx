import { Link } from "react-router-dom"
export const Navbar=()=>{
    return(
        <div className="  text-white bg-black flex justify-between z-10 w-full absolute top-0 xl:px-10">
            <h1 className="font-bold text-red-800 text-2xl px-2 py-3 sm:px-10 xl:text-5xl ">NETFLIX  </h1>
            <div className="py-3 pr-4 sm:px-10">
                <button className="border-white border-1  bg-black mx-2 px-4 rounded xl:text-xl  xl:px-8 py-2"> English</button>
                <button className="border-white border-1  px-2  rounded bg-red-700  xl:text-xl  xl:px-1 py-2"> <Link to={"/signin"}> SignIn </Link></button>
                {/* <button className="border-white border-1 px-2 rounded bg-red-800"> <Link to={"/signup"}> Signup </Link></button> */}
            </div>
        </div>
    )
}