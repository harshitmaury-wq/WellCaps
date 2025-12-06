import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import Login from './Components/login'
import { LayoutDashboard } from 'lucide-react'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () =>{
    setIsLoggedIn(true);
  };
  const handleLogout =() =>{
    setIsLoggedIn(false);
  };

 

  return (
    <>
    {isLoggedIn ? (
      <Navbar onLogout={handleLogout}/>
    ) : (<Login onSwitchToDashboard={handleLoginSuccess}/>

    )}
 
    
      
    </>
  )
}

export default App
