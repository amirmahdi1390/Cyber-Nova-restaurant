import React from 'react'

function FoodInfo({data}) {
    let {about,price,name,ingredients,category} = data
  return (
   <>
    <h1 className="food-title">{name}</h1>
                
                <div className="food-category">{category}</div>
                
                <div className="food-price">{price}</div>
                
                <p className="food-description">
                  {about}
                </p>
                
                <h3 className="section-title">Ingredients</h3>
                <div className="ingredients-list">
                    <div className="ingredient">
                        <i className="fas fa-atom"></i>
                        <span>{ingredients}</span>
                    </div>
                    
                </div>
                
   </>
  )
}

export default FoodInfo