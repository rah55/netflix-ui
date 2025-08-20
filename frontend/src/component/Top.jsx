import { Navbar } from "./Navbar";
import { Description } from "./Description";
import netflix from "../assets/netflix.jpg";

export const Top = () => {
  return (
    <div className="h-[calc(100vh-250px)] relative flex items-center justify-center ">
      <div className="h-full bg-black border-2 w-full absolute z-2 "></div>
      <img
        className="w-full h-full absolute z-4 opacity-20 "
        src={netflix}
        alt=""
      />
      <Navbar />
      <Description />
    </div>
  );
};
