import { useState, useEffect } from "react";

const useRestaurantMenu = (resId)=>{

    const [restInfo, setRestInfo] = useState(null);

    useEffect(()=>{
        fetchMenu();
    },[]);  

     const fetchMenu = async () => {
            console.log("fetchMenu called  for if id "+resId);
            let data = await fetch("https://namastedev.com/api/v1/listRestaurantMenu/"+resId);
            const json = await data.json();
            // const menu=json?.data?.cards[2]?.card?.card?.info;
            // let item=json?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR;
            const menu = json?.data;
        setRestInfo(menu);
        }

    return restInfo;
}

export default useRestaurantMenu;