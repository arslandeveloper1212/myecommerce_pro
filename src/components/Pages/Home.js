import React from 'react'
import { Link } from 'react-router-dom'
import CarosuelSlider from '../CarosuelSlider'
import ShopOur from '../ShopOur'
import BestDeal from '../BestDeal'
import Choosebybrand from '../Choosebybrand'
import GetUpTo from '../GetUpTo'
import Allproducthere from '../Allproducthere'
import MostSelling from '../MostSelling'
import TrendingProducts from '../TrendingProducts'
import BestSellingStore from '../BestSellingStore'
import { FrequentlyAskedQuestion } from '../FrequentlyAsked'
import './Home.css'




const Home = () => {
  return (
    <div className="home-page">
      <CarosuelSlider />
      <section className='shop_our_top_categories'>
        <div className='container home-section'>
          <div className='row'>
            <div className='home-section-heading'>
              <div>
                <span>Explore the collection</span>
                <h2>Shop our top categories</h2>
              </div>
              <p>Thoughtfully selected for the way you live, work, and unwind.</p>
            </div>
            <ShopOur />
          </div>
        </div>
      </section>
      <section className='Today_best_Deals_for_you'>
        <div className='container home-section'>
          <div className='row'>
            <div className='home-section-heading'>
              <div>
                <span>Limited-time offers</span>
                <h2>Today's best deals</h2>
              </div>
              <p>Popular picks at prices you'll love.</p>
            </div>
            <BestDeal />
          </div>
        </div>
      </section>
      <section className='Choose_by_brand'>
        <div className='container home-section'>
          <div className='row'>
            <div className='home-section-heading'>
              <div>
                <span>Trusted names</span>
                <h2>Choose by brand</h2>
              </div>
              <p>Quality labels, all in one easy-to-browse collection.</p>
            </div>

            <Choosebybrand />


          </div>
        </div>
      </section>
      <section className='Get_up_to'>
        <div className='container home-section'>
          <div className='row'>
            <div className='home-section-heading'>
              <div>
                <span>Big savings</span>
                <h2>Get up to 70% off</h2>
              </div>
              <p>More value, without compromising on style.</p>
            </div>

            <GetUpTo />


          </div>
        </div>
      </section>


      <section className='banner_inner_here home-promo position-relative d-flex justify-content-center align-items-center'>
        <img src='/img/bs.png' alt='title' style={{ width: "100%" }} />
        <div className='green_bannerinner_background position-absolute top-50 end-0 translate-middle-y p-lg-5 p-md-5 p-0  pr-3' style={{ objectFit: "cover", marginRight: "53px;" }}>
          <div>
            <h1>Get 5% Cash Back <br /> On $200</h1>
            <p>Shopping is a bit of a relaxing hobby for me, <br /> which is sometimes troubling for the bank balance.</p>
            <Link to="/shop" className='btn_class text-decoration-none'>Learn More</Link>
          </div>

        </div>
      </section>

      <section className='d-flex justify-content-center banner_inner_media_query  align-items-center' style={{ background: "#003d29" }}>
        <div className='container'>
          <div className='row' style={{ color: "white", padding: "45px" }}>
            <div className='col-12' style={{ textAlign: "center" }}>
              <h1>Get 5% Cash Back <br /> On $200</h1>
              <p>Shopping is a bit of a relaxing hobby for me, <br /> which is sometimes troubling for the bank balance.</p>
              <Link to="/shop" className='btn_class text-decoration-none'>Learn More</Link>
            </div>
          </div>
        </div>
      </section>







      <section className='Product_detail_here'>
        <div className='container home-section'>
          <div className='row'>
            <div className='home-section-heading'>
              <div>
                <span>Browse all</span>
                <h2>Find your next favorite</h2>
              </div>
              <p>Filter the collection and add your picks to the cart.</p>
            </div>
            <Allproducthere />


          </div>
        </div>

      </section>


      <section>
        <div className='cash_back_jumbotron home-cashback py-5'>
          <div className='container'>
            <div className='row align-items-center'>
              <div className='col-lg-6 col-md-6 col-12'>
                <h2 style={{ fontSize: "55px", fontWeight: "bold" }}>Get 5% Cash Back</h2>
                <h5>on Shopcart.com</h5>
                <Link to="/shop" className='btn_green_class mt-4 text-decoration-none'>Learn More</Link>
              </div>
              <div className='col-lg-6 col-md-6 col-12'>
                <img src='/img/card.png' alt="Shopcart rewards card" loading="lazy" decoding="async" className='img-fluid mt-sm-4 m-auto d-flex' />
              </div>
            </div>
          </div>
        </div>
      </section>


      <section>
        <div className='Most_Selling_Products'>
          <div className='container home-section'>
            <div className='row'>
              <div className='home-section-heading'>
                <div>
                  <span>Community favorites</span>
                  <h2>Most selling products</h2>
                </div>
                <p>The products everyone's adding to their carts.</p>
                <MostSelling />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='Trending_Products_For_You!'>
        <div className='container home-section'>
          <div className='row'>
            <div className='home-section-heading'>
              <div>
                <span>New and noteworthy</span>
                <h2>Trending for you</h2>
              </div>
              <p>Fresh looks and smart upgrades for every room.</p>
              <TrendingProducts />
            </div>
          </div>
        </div>
      </section>


      <section className='best_selling_store'>
        <div className='container home-section'>
          <div className='row'>
            <div className='home-section-heading'>
              <div>
                <span>Shop with confidence</span>
                <h2>Best selling stores</h2>
              </div>
              <p>Meet the brands customers keep coming back to.</p>
              <BestSellingStore />
            </div>
          </div>
        </div>
      </section>


      <section className='service_to_help_your_shop'>
        <div className='container home-section'>
          <div className='row'>
            <div className='home-section-heading'>
              <div>
                <span>Here to help</span>
                <h2>Services that make shopping easier</h2>
              </div>
              <p>Answers and support whenever you need it.</p>
              <FrequentlyAskedQuestion />
            </div>
          </div>
        </div>
      </section>

      <section className='line_hr mt-5 mb-5'>
        <div className='container'>
          <hr></hr>
        </div>
      </section>


    </div>
  )
}

export default Home
