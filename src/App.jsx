import { Suspense } from 'react';
import MyNav from './components/myNav/MyNav';
import Perfumes from './components/perfumes/Perfumes';
import './App.css';
import { Bars, Circles } from 'react-loader-spinner';
import Sells from './components/sells/Sells';

function App() {

  const perfumesPromise = fetch('perfumes.json').then(res=>res.json());
  const sellsDataPromise = fetch('profitData.json').then(res=>res.json());
  
  return (
    // The main app container doesn't strictly need data-theme here 
    // since we set it on <html>, but it doesn't hurt. 
    // The theme is applied globally by the useEffect hook.
    <div className='bg-amber-50'>
        <MyNav></MyNav>
      <Suspense fallback={<div className="flex justify-center items-center min-h-screen">
            <Circles 
              height="60"
              width="60"
              color="#fcd34d"
              ariaLabel="bars-loading"
            />
          </div>}>
        <Perfumes perfumesPromise={perfumesPromise}></Perfumes>
        <Sells sellsDataPromise={sellsDataPromise}></Sells>
      </Suspense>
      
    </div>
  )
}

export default App