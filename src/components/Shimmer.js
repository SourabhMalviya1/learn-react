const Shimmer = () => { 
    return (
        <div className="shimmer-body">
            <div className="shimmer-filter"></div>
            <div className="shimmer-restaurant-list">
                {Array(10).fill("").map((e,index) => (
                    <div className="shimmer-restaurant-card" key={index}>
                        <div className="shimmer-restaurant-image"></div>
                        <div className="shimmer-restaurant-name"></div>
                        <div className="shimmer-restaurant-cuisine"></div>
                        <div className="shimmer-restaurant-rating"></div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Shimmer; 