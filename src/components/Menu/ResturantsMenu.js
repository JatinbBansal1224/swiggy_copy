import { useState, useEffect } from "react";
import { CDN_URL } from "../../utils/constant";
import Shimmer from "../Shimmer";
import resList from "../../utils/mockdata";
import "./ResturantsMenu.css";
import { useParams } from "react-router-dom";
const ResturantsMenu = () => {
    //   useEffect(() => {
        //     fetchMenu();
        //   }, []);
        
        //   const fetchMenu = async () => {
            //     const data = await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=29.13523011506215&lng=75.7531450688839&restaurantId=685171&catalog_qa=undefined&submitAction=ENTER");
            
            //     const json = await data.json();
            
            //     console.log(json)
            //   };
  const { id } = useParams();
  const resInfo = resList.find((restaurant) => restaurant.info.id === id);
  const {
    name,
    cloudinaryImageId,
    costForTwo,
    cuisines,
    avgRating,
    totalRatingsString,
    menu
  } = resInfo?.info || {};
  return !resInfo ? (
    <Shimmer />
  ) : (
    <div className="menu-page">
      <h1>{name}</h1>
      <img src={CDN_URL + cloudinaryImageId} alt="photo" />
      <h2>{costForTwo}</h2>
      <h2>{cuisines.join(", ")}</h2>
      <h2>
        {avgRating}({totalRatingsString}+ ratings)
      </h2>
      <ul>
        {menu?.map((item) => (<li key={item.id}>{item.name} - ₹{item.price/100}</li>))}
      </ul>
    </div>
  );
};

export default ResturantsMenu;
