import React from 'react'
import { Link } from 'react-router'
function Header() {
  return (
    <header>
                <div className="header-container">
                    <div className="logo">
                        <i className="fas fa-robot logo-icon"></i>
                        <h1>CYBER NOVA</h1>
                    </div>
                    <nav>
                        <ul>
                            <li><Link to={"/home"}>Home</Link></li>
                            <li><Link to={"/home"}>Menu</Link></li>
                            <li><Link to={"/form"}>Add Food</Link></li>
                        </ul>
                    </nav>
                </div>
            </header>
  )
}

export default Header