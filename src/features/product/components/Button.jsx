import React from 'react'
import { Link } from 'react-router'

function Button({to,title}) {
  return (
 <>
  <Link to={to} className="btn btn-back">
                    <i className="fas fa-arrow-left"></i>
                    {title}
                    </Link>
 </>
  )
}

export default Button