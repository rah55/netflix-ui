import { useRef } from "react";

export const Movies = ({ moviesList }) => {

  // let slider = useRef(0);
  // const slideLeft =()=>{
  //   slider.current.scrollLeft =slider.current.scrollLeft -500

  // }
  // const slideRight =()=>{
  //   slider.current.scrollLeft =slider.current.scrollLeft + 500

  // }
   const scrollContainerRef = useRef(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft -= 500; // Adjust scroll distance as needed
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft += 500; // Adjust scroll distance as needed
    }
  };








  console.log(moviesList);
  return (
    <> <p className="text-white text-xl font-bold mb-2 ">Top rated</p>
      <div className="flex   items-center  ">
        
          <button className="text-2xl border-2 border-amber-50 h-40 p-2 rounded-2xl bg-gray-200 m-2"onClick={scrollLeft} > &lt; </button>
        <div   className="w-full h-full scroll overflow-x-scroll whitespace-nowrap scroll-smooth no-scrollbar " ref={scrollContainerRef} >
          
          {moviesList.map((movie, index) => (
            <img
            // onClick={()=>console.log(movie.title)}
             
              key={index}
              className=" m-2 inline-block cursor-pointer hover:scale-105 ease-in-out duration-300 rounded-lg w-[110px] h-[110px]  sm:w-[200px] h-[200px] "
              src={"https://image.tmdb.org/t/p/original" + movie.poster_path}
              alt=""
              
            />
            
          ))}
        </div>
           <button className="text-2xl border-2 border-amber-50 h-40 p-2 rounded-2xl bg-gray-200 m-2" onClick={scrollRight}> &gt; </button>
      </div>
      

      
    </>
  );
};
