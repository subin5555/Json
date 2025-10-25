import React from 'react'
import Preview from '../Components/Preview'
import Steps from '../Components/Steps'

function Form() {
  return (
    <>
      <div className='container-fluid'>
        <div className='row'>
          <div className='col-6 mt-5'>
            <Steps />
          </div>
          <div className='col-6 mt-5'>
            <Preview />
          </div>
        </div>
      </div>
    </>
  )
}

export default Form
