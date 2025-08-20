import { Link } from "react-router-dom";

export const Description = () => {
  return (
    <div className=" z-6 flex-col justify-center items-center mt-10 px-7 text-center  xl:w-160  ">
      <div className=" text-white flex-cols justify-center items-center  ">
        <h1 className="font-extrabold text-3xl xl:text-5xl mb-2 w-fit">
          Unlimited Movies, TV shows and more
        </h1>
        <h3 className="font-bold mb-2 xl:text-2xl  ">Starts at 149.Cancel at any time</h3>
        <h3 className="mb-5 px-2 font-medium xl:text-xl   ">
          Ready to watch? Enter your email to create or restart your membership.
        </h3>
      </div>

      <div className=" flex-cols sm:flex justify-center items-center   ">
        <input
          className="text-white border-2 font-medium backdrop-blur-lg mb-3 w-full  py-3 px-3 border-white rounded sm:w-fit xl:w-75  "
          type="text"
          placeholder="Email Address"
        />

        <button className="bg-red-700 font-medium text-xl text-white mb-3  w-40 rounded py-3 px-3   sm:ml-2  xl:w-50   ">
          <Link to={"/signup"}>Get Started</Link>
        </button>
      </div>
    </div>
  );
};
