import { products } from "../data/mockData";
import Product from "../components/Product";

function Home() {
  return (
    <div className="home">
      <div className="home__container">
        <img
          className="home__image"
          src="https://images-eu.ssl-images-amazon.com/images/G/02/digital/video/merch2016/Hero/Covid19/Generic/GWBleedingHero_ENG_COVIDUPDATE__XSite_1500x600_PV_en-GB._CB428684220_.jpg"
          alt="Hero"
        />

        <div className="home__row">
          <Product {...products[0]} />
          <Product {...products[1]} />
        </div>

        <div className="home__row">
          <Product {...products[2]} />
          <Product {...products[3]} />
          <Product {...products[4]} />
        </div>

        <div className="home__row">
          <Product {...products[5]} />
        </div>
      </div>
    </div>
  );
}

export default Home;
