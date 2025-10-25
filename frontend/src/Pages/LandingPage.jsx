import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <>
      <section style={{ width: "100%", overflowX: "hidden", height: "450px", backgroundImage: "url('https://cdn0.weddingwire.in/vendor/9838/3_2/960/jpg/special-events.jpeg')", backgroundSize: "cover", backgroundAttachment: "fixed" }}>
        <div className="row pt-5">
          <div className="col-12 col-md-4"></div>
          <div className="col-12 col-md-4 shadow border py-5 rounded my-5 text-center">
            <h1 className='fs-2 fw-bold mb-3 text-white'>Magical Kerala Wedding</h1>
            <p className='fs-5 fw-medium text-white'>Turn your special day into an enchanting celebration amid Kerala’s lush landscapes and rich traditions. As the best wedding planners in Kerala, we blend whimsy with elegance to create unforgettable moments</p>
            <Link to={"/PlanGenerator"}>
              <button className='btn btn-primary fw-semibold'>MAKE YOUR PLAN</button>
            </Link>
          </div>
          <div className="col-12 col-md-4"></div>


        </div>

      </section>

      <section className='p-5'>
        <h1 className='text-center fs-1 fw-bold'>Our Services</h1>
        <div className='row align-items-center'>
          <div className='col-12 col-md-6 p-5'>
            <h4 className='fw-semibold fs-2'>Complete Wedding</h4>
            <p className='fst-italic fs-5'>
              From 'Yes' to 'I do', we manage every aspect of your Kerala wedding, ensuring a seamless, stress-free celebration.</p>
            <h4 className='fw-semibold fs-2'>Theme Wedding

            </h4>
            <p className='fst-italic fs-5'>Express your unique love story through a customized theme, blending your passions with Kerala's rich cultural tapestry.</p>
            <h4 className='fw-semibold fs-2'>Fairytale Wedding
            </h4>
            <p className='fst-italic fs-5'>Bring your childhood dreams to life with an enchanting fairytale wedding set against Kerala's magical landscapes.</p>
            <h4 className='fw-semibold fs-2'>Destination Wedding

            </h4>
            <p className='fst-italic fs-5'>Discover Kerala's hidden gems for an unforgettable destination wedding, from serene backwaters to pristine beaches.</p>
            <h4 className='fw-semibold fs-2'>Royal Wedding
            </h4>
            <p className='fst-italic fs-5'>Experience the grandeur of Kerala's royal heritage with a lavish celebration fit for maharajas and maharanis.</p>
          </div>
          <div className='col-12 col-md-6'>
            <img className='w-75 ms-5 ' src="https://5.imimg.com/data5/SELLER/Default/2024/11/462865092/KL/FV/UY/73009269/event-management-services.jpeg" alt="" />
          </div>
        </div>

      </section>


      <section style={{ width: "100%", overflowX: "hidden", height: "450px", backgroundImage: "url('https://i.pinimg.com/736x/39/53/a3/3953a32d2930946ad62d781a19ecfca7.jpg')", backgroundSize: "cover", backgroundAttachment: "fixed" }}>
      </section>
    </>
  )
}

export default LandingPage
