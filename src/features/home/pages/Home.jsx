import "../styles/home.css"
import Products from "../components/products.jsx"
import HeroSection from "../components/HeroSection.jsx"
import useProducts from "../../../store/useProducts.js"
import Holograms from '../../shared/components/effects/Holograms.jsx';
import hologramsList from './../../../utils/effects/hologramsList.js';
function Home() {
   
let {products} = useProducts()

    return(
        <>
<Holograms hologramsList={hologramsList}></Holograms>

           
        <HeroSection></HeroSection>
            <section className="menu-section">
                <div className="section-title">
                    <h2>Quantum Cuisine</h2>
                </div>
                <div className="menu-grid" id="menu">
                    {products.map((e,i)=>{
                          return  <Products image={e.image} about={e.about} price={e.price}name={e.name} id={i+1}></Products>
                    })}
                </div>
            </section>
        </>
    )
}

export default Home
