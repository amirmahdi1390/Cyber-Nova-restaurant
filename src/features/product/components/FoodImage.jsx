import React from 'react'

function FoodImage({data}) {
    let {image} = data
  return (
   <>
    <div className="food-image">
                <img src={image} />
            </div>
   </>
  )
}

export default FoodImage