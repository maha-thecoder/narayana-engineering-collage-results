import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import StudentLogin from './studentlogin'
import StudentResult from './StudentResult'
import { Routes,Route, useLocation } from 'react-router-dom' 


function App() {

  return (
    <Routes>
    <Route path='/' element={
          <StudentLogin/>

    }/>

    <Route path='/Result' element={
      <StudentResult/>
    }/>
    
    
    </Routes>
  )
}

export default App
