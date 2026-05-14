
import {useState,useEffect} from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory"; 
const RestaurantMenu = () => {  
    const {id} = useParams();  
    const restInfo= useRestaurantMenu(id);
    const items = restInfo?.cards[2]?.card?.card?.info;
    // const itemCards = restInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR;
    const category = restInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.
    filter((card) => card.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory");


    if(restInfo === null){
        return <Shimmer/>;
    }
    return (
        <div className="text-center">
            <h1 className="text-2xl font-bold my-6" >{items?.name}</h1>
            <h2 className="text-lg font-semibold" >{items?.cuisines?.join(", ")}</h2>  
            {category.map((cat) => (
                <RestaurantCategory key={cat.card?.card?.title} category={cat}/>
            ))}     
        </div>
    );
}

export default RestaurantMenu;