import React from "react";
import Holograms from "../../shared/components/effects/Holograms";
import hologramsList from "../../../utils/effects/hologramsList";
import CyberLines from "../../shared/components/effects/CyberLines";
import cyberLinesList from "../../../utils/effects/cyberLinesList";
import { useParams } from "react-router";
import products from "../../../utils/products/products";
import "../styles/product.css";
import FoodInfo from "../components/FoodInfo";
import FoodImage from "../components/FoodImage";
import Button from "../components/Button";
function Product() {
  let params = useParams();
  let foundProduct = products.find((e) => e.name == params.name);

  return (
    <>
      <Holograms hologramsList={hologramsList}></Holograms>
      <CyberLines cyberLinesList={cyberLinesList}></CyberLines>

      <div className="food-details-container">
        <div className="food-details">
          <FoodImage data={foundProduct}></FoodImage>

          <div className="food-info">
            <FoodInfo data={foundProduct}></FoodInfo>

            <div className="action-buttons">
              <Button to={"/home"} title={"back to menu"}></Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Product;
