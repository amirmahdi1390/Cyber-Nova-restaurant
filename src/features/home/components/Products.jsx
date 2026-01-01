import { Link } from "react-router";

function Products({image,name,about,price,id}) {
    return (  
        <>
         <div className="menu-item" style={{ ['--delay']: `${id}` }}>
                        <div className="menu-item-image">
                            <img src={image} alt={name}/>
                        </div>
                        <div className="menu-item-content">
                            <h3>{name}</h3>
                            <p>{about}</p>
                            <div className="menu-item-price">
                                <span className="price">${price}</span>
                                <Link to={`/product/${name}`} className="add-to-cart">
                                    <i className="fas fa-bolt"></i>
                                    Details
                                </Link>
                            </div>
                        </div>
                    </div>
        </>
    );
}

export default Products;