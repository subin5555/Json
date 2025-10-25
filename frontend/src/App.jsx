import * as React from 'react';
import Header from './Components/Header'
import Footer from './Components/Footer'
import { Route, Routes } from 'react-router-dom';
import LandingPage from './Pages/LandingPage'
import PlanGenerator from './Pages/PlanGenerator'
import Form from './Pages/Form'
import History from './Pages/History'
import PageNotFound from './Pages/PageNotFound'
import Login from "./Pages/Login";


function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/plangenerator' element={<PlanGenerator />} />
        <Route path='/login' element={<Login />} />
        <Route path='/form' element={<Form />} />
        <Route path='/history' element={<History />} />
        <Route path='/*' element={<PageNotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
