import React from 'react'
import { HiDocumentDuplicate } from "react-icons/hi";
import { FaFileDownload } from "react-icons/fa";
import { Link } from 'react-router-dom'






function PlanGenerator() {
  return (
    <>
      <div
        className='container-fluid  d-flex flex-column justify-content-center align-items-center'
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/18545136/pexels-photo-18545136.jpeg?cs=srgb&dl=pexels-adinasta-kusuma-742250224-18545136.jpg&fm=jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          height: "100%", // full screen
          width: "100%",
          paddingTop: "150px",

        }}
      >

        <h1 className='text-center mb-5 text-white fw-bold fs-1'>CREATE YOUR FUTURE</h1>
        <div className='row mt-5 w-100 justify-content-center'>
          <div className='col-4  mb-5 '>
            <div className='shadow rounded p-5 text-center bg-white bg-opacity-75'>
              <h1 className='pb-2'><b>ENQUIRE</b></h1>

              <Link to="/login" className="btn btn-primary">
                ENQUIRE NOW
              </Link>

            </div>
          </div>
          <div className='col-4 mb-5'>
            <div className='shadow rounded p-5 text-center bg-white bg-opacity-75'>
              <h1 className='pb-2'><b>ADD YOUR TIME</b></h1>

              <Link to="/" className="btn btn-success me-3">
                VIEW OUR SITE
              </Link>
            </div>
          </div>
        </div>
        <div className='text-center mb-5'>
          <Link to={"/form"} className='btn btn-danger fw-bold'>
            LET'S BOOK
          </Link>
        </div>
      </div>
    </>
  );
}

export default PlanGenerator;

