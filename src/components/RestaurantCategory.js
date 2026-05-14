import ItemList from "./ItemList";

const RestaurantCategory = ({ category }) => {
    return (
        <div className="my-4">
            <div className="w-6/12 mx-auto my-6  bg-gray-100">
                <div className=" bg-gray-300 rounded-full flex items-center justify-center"> 
                <span className="font-bold text-lg">{category.card?.card?.title} ({category.card?.card?.itemCards?.length}) </span>
                <span className="ml-2 text-sm text-gray-500">Click</span>
                </div>
                  <ItemList items={category.card?.card} />
            </div>
        </div>
    );
}

export default RestaurantCategory;  