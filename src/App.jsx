import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import NavBar from './NavBar';
import Analytics from './Analytics';
import Transactions from './Transactions';

function App() {
  return(
        <Router>
          <NavBar/>
          <div>
            <Routes>
              <Route path='/' element={<Home/>}/>
              <Route path='/analytics' element={<Analytics/>}/>
              <Route path='/transactions' element={<Transactions/>}/>
              
            </Routes>
            </div>
        </Router>
  )
        
}

export default App
