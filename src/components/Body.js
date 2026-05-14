import RestaurantCard, {vegetarianRest} from "./RestaurantCard";
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";

import { Link } from "react-router-dom";

import useOnlineStatus from "../utils/useOnlineStatus";

const Body = () => {
  const [resList, setResList] = useState([]);
  const [filterResList, setFilterResList] = useState([]);
  const [searchText, setSearchText] = useState("");
  const onlineStatus = useOnlineStatus();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    console.log("useEffect called  ");
    const data = await fetch("https://namastedev.com/api/v1/listRestaurants");
    const json = await data.json();
    const restaurants =
      json?.data?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants;
    setResList(restaurants);
    setFilterResList(restaurants);
  };

  if (resList.length === 0) {
    return <Shimmer />;
  }

  if (!onlineStatus) {
    return <h1>Offline, Please check your internet connection!!</h1>;
  }

  return (
    <div className="body">
      <button
        className="border border-solid border-black relative z-50"
        onClick={() => {
          const newResList = resList.filter((res) => res.info.avgRating > 4.5);

          setFilterResList(newResList);
        }}
      >
        Top Rated Restaurants
      </button>
      <div className="m-4 p-4">
        <input
          type="text"
          placeholder="Search for restaurant"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="border border-solid border-black"
        />
        <button
          className="p-2 bg-blue-500 text-white rounded"
          onClick={() => {
            const filter = resList.filter((res) =>
              res.info.name.toLowerCase().includes(searchText.toLowerCase()),
            );
            setFilterResList(filter);
          }}
        >
          Search
        </button>
      </div>
      <div className="flex flex-wrap">
        {filterResList.map((restaurant) => (
          <Link
            key={restaurant.info.id}
            to={"/restaurant/" + restaurant.info.id}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <RestaurantCard {...restaurant.info} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
