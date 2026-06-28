import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpg';
import cafeteria from '../assets/cafeteria.jpg';
import './Home.css'

function Home() {
  return (
     <>
         <section className="hero">
             <div className="hero__content">
                 <img src={logo} alt="Logo CRAZY Sugar Café" className="hero__logo" />
                 <h1 className="hero__title">
                      CRAZY Sugar Café <span className="hero__title-accent"></span>
                 </h1>
                 <p className="hero__subtitle">
                     Bienvenidos al lugar mas dulce de la ciudad.
                 </p>
                 <Link to="/blog" className="hero__cta">
                      Ingresar al sitio
                    </Link>
                </div>
            </section>

            <section className="intro">
              <div className="intro__inner">
                   <img src={cafeteria} alt="Nuestro local" className="intro__image" />
                   <div className="intro__text">
                      <h2>No es solo café</h2>
                      <p>
                         Crazy Sugar Café nacio como un pequeño sueño: crear un lugar donde el café y los postres se disfruten con calma.
                      </p> 
                    </div>
                </div>
            </section>            
        </>
    )
}    
export default Home 