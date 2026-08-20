import ResturantCard from "./ResturantCard";
import resList from "../utils/mockdata";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Body = () => {
  const [listOfResturants, setListOfResturants] = useState(resList);
  const [filteredResturants, setfilteredResturants] = useState(resList);

  const [searchText, setsearchtext] = useState("");

  // useEffect(() => {
  //   fetchData();
  // }, []);

  // const fetchData = async () => {
  //   const data = await fetch(
  //     "https://www.swiggy.com/dapi/restaurants/list/v5?lat=29.13523011506215&lng=75.7531450688839&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
  //   );
  //   const json = await data.json();
  //   // console.log(
  //   //   json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants,
  //   // );
  //   setListOfResturants(
  //     json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants,
  //   );
  //   setfilteredResturants(
  //     json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants,
  //   );
  // };
  // ! Conditional rendering
  // if(listOfResturants.length === 0){
  //   return <Shimmer/>
  // }
  const onlineStatus = useOnlineStatus();

  if (onlineStatus === false) {
    return <h1>Looks like you are offline</h1>;
  }

  return listOfResturants.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input
            type="text"
            className="search-box"
            placeholder="Search"
            value={searchText}
            onChange={(e) => {
              setsearchtext(e.target.value);
            }}
          ></input>
          <button
            className="search-btn"
            onClick={() => {
              const filteredResturants = listOfResturants.filter((res) =>
                res.info.name.toLowerCase().includes(searchText.toLowerCase()),
              );

              setsearchtext("");

              setfilteredResturants(filteredResturants);
            }}
          >
            Search
          </button>
        </div>
        <button
          className="filter-btn"
          onClick={() => {
            const filteredList = filteredResturants.filter(
              (res) => res.info.avgRating > 4,
            );
            setfilteredResturants(filteredList);
          }}
        >
          Top Rated Resturants
        </button>
      </div>
      <div className="res-container">
        {filteredResturants.map((resturant) => (
          <Link key={resturant.info.id} to={"/resturants/" + resturant.info.id}>
            <ResturantCard resData={resturant} />
          </Link>
        ))}
      </div>
    </div>
  );
};
export default Body;
