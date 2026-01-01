import React from "react";
function CyberLines({cyberLinesList}) {
  return (
    <>
      {cyberLinesList.map((e)=>{
        return  <div className="cyber-line" style={{ top: `${e.top}%`, width: `${e.width}%`, animationDelay: `${e.animationDelay}s` }}></div>
      })}
    </>
  );
}

export default CyberLines;
