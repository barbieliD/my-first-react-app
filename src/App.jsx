// @ts-check

import { useState } from 'react'
import './App.css'
import { Signin } from './components/Signin'
import RefreshIcon from '@mui/icons-material/Refresh';
import { flex } from '@mui/system';


function App() {
  const [count, setCount] = useState(0)

  const handleAddClick = () => {
    setCount(count + 1)
  }
  const handleSubtractClick = () => {
    if(count === 0)
    {
      return 0;
    }
   else
    {
      setCount(count - 1);
    }
  }

  const handleRefreshClick = () => {
    setCount(0);
  }

  return (
    <div className="app" data-testid="app">
      <div className="Container">
        <div 
          data-testid="refresh-container" 
          style={{
            display: 'flex', 
            justifyContent: 'flex-end', 
            paddingRight: '10px', 
            marginTop: '10px', 
          }}>
            <RefreshIcon onClick={handleRefreshClick} style={{ color: 'red', fontSize: '17px' }} data-testid="refresh-icon"/>
        </div>
        
        <div className="total_amount_card"
           style={{ backgroundImage: `linear-gradient(to right, rgba(253, 230, 90, 100%), rgba(204, 254, 87, 100%))` }}>
          
          {/* <span className="amount">5</span>
          <RefreshIcon className="refresh_icon" /> */}
        
        
          <div className='counter_container'>
            <div style={{fontSize: '40px'}}>{count}</div>
          </div>
        </div>
        <div className="button_container" style={{ backgroundImage: `linear-gradient(to right, rgba(253, 230, 90, 100%), rgba(204, 254, 87, 100%))` }}>
          <button onClick={handleAddClick}
            style={{ 
              backgroundColor: 'blue', 
              color: 'white', border: 'none', 
              padding: '5px 10px', 
              borderRadius: '5px',
              width: '100%',
              fontSize: '40px',
            }} 
            data-testid="refresh-button"
            
          >
            +
          </button>
          <button onClick={handleSubtractClick}
            style={{ 
              backgroundColor: 'red', 
              color: 'white', border: 'none', 
              padding: '5px 10px', 
              borderRadius: '5px',
              width: '100%',
              fontSize: '40px',
            }} 
            data-testid="refresh-button"
          >
            -
          </button>
        </div>
      </div>
    </div>
  )
}

export default App