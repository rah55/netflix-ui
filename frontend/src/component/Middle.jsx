import { useEffect, useState } from "react";
import { Movies } from "./Movies";
import axios from "axios";
import { MiddleCards } from "./MiddleCards";
import chatting from "../assets/chatting.png";
import computer from "../assets/computer.png";
import telescope from "../assets/telescope.png";
import downloading from "../assets/downloading.png";


export const Middle = () => {
   const middleCard = [
    
    { title: "Enjoy on your TV", desc: "Watch on smart TVs, Playstation,Xbox, Chromecast, Apple TV, Bluray players and more.", url: chatting },
    { title: "Download your shows to watch offline", desc: "Save your favourite easily and always have something to watch", url:computer },
    { title: "Watch everywhere", desc: "Stream unlimited movies and TV shows on your phone, tablet, laptop and TV.",url: telescope },
    { title: "Create profiles for kids", desc: " Send kids on adventures with their favourite characters in a space made just for them--free with your membership.", url:downloading },
  ];
 
  const [moviesList, setMoviesList] = useState([]);
  async function fetchData() {
    let api = await axios.get(
      "https://api.themoviedb.org/3/discover/movie?with_origin_country=IN&&api_key=322248add7d0a1ebf5a20a943c7bb785"
    );
    let data = await api.data.results;
    let spliceData = data.slice(0, 10);

    setMoviesList(spliceData);
  }
  useEffect(() => {
    fetchData();
  }, []);


//middle card data 
  

  return (
    <>
      <div
        className="   p-10 w-screen   bg-black xl:max-w-[1300px] m-auto
     "
      >
        <Movies moviesList={moviesList} />

        <MiddleCards middleCard={middleCard} />
       
      </div>
    </>
  );
};
