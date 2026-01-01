import React from 'react'

function Holograms({hologramsList}) {
  return (
 <>

                {hologramsList.map((e)=>{
                    return  <div className="hologram" style={{ top: `${e.top}%`, left: `${e.left}` }}></div>
                })}
 </>
  )
}

export default Holograms