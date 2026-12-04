// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const handleClick = () => {
    const now = new Date()

    const currentDateTime = now.toLocaleString(undefined, {
      dateStyle: 'full',
      timeStyle: 'long',
    })

    const timezone = Intl.DateTimeFormat()
      .resolvedOptions().timeZone

    alert(
      `Pipeline is Succeed !\n` +
      `Current date & time: ${currentDateTime}\n` +
      `Timezone: ${timezone}`
    )
  }

  return (
    <div className="container">
      <h1>This is Sample React + Vite !</h1>
      <button onClick={handleClick}>
        Time Now
      </button>
    </div>
   
  )
}

export default App
