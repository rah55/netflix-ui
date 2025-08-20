export const MiddleCards = ({ middleCard }) => {
  return (
    <>
     <p className="text-white mt-8 lg: text-xl font-bold"> More Reason to Join</p>
      <div className="grid grid-cols-1  mt-5 p-2 md:grid-cols-2 gap-2 xl:grid-cols-4 font-extrabold ">
        {middleCard.map((card, index) => {
          return (
            <div
              key={index}
              className="text-white bg-purple-800 rounded-xl p-4 m-1  2xl:text-center"
            >
              <div className="font-bold text-xl  xl: font-extrabold xl:text-2xl ">{card.title}</div>
              <div className=" font-bold text-gray-300 mt-2 "> {card.desc}</div>
              <div className="flex justify-end mt-5">
                 <img  className="h-[50px] w-[60px] mt-3" src={card.url} alt="" />
              
              </div>
             
            </div>
          );
        })}
      </div>
    </>
  );
};
