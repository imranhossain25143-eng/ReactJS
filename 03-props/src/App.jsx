import React from 'react'
import Card from './components/Card'



const App = () => {
  return (
    <div className='parent'>
      <Card user='Virat' age={18} img='https://images.unsplash.com/photo-1572246538688-3f326dca3951?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='Anuska' age={18} img='https://images.unsplash.com/photo-1781456507417-0b2a8f837d1e?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='Benstock' age={33} img='https://images.unsplash.com/photo-1781633793478-7e8ad6705d51?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>

    </div>
  )
}

export default App
