const ItemList = ({items}) => {
    console.log(items);
    return (
        <div>
           <ul>
            {items?.itemCards && items.itemCards.map((item) => (
                <li key={item.card?.info?.id}>{item.card?.info?.name} - ₹{item.card?.info?.price / 100}</li>
            ))}
           </ul>
        </div>
    );
}

export default ItemList;