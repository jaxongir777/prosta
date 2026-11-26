import React from 'react'
import './App.css'
import Logo from './assets/react.svg'

export const App = () => {
  return (
    <header className='header'>
           <div className='container'>
               <div className='header-container'>
                   <img src= {Logo} alt="" />

                   <ul className='header-list'>
                      <li><a className='link' href="#">Home</a></li>
                      <li><a className='link' href="#">About</a></li>
                      <li><a className='link' href="#">Contact Us</a></li>
                   </ul>
               </div>
           </div>
    </header>
  )
}

export default App