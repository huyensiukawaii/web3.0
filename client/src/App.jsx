import { useState } from 'react'
import './App.css'
import { Footer, Loader, Navbar, Service, Transactions, Welcome } from './components';

function App() {
  const [count, setCount] = useState(0)

  return (
   <div className="min-h-screen">
     <div className="gradient-bg-welcome">
      <Navbar />
      <Welcome />
    </div>
    <Service />
    <Transactions />
    <Footer />
   </div>
  );
}

export default App;
