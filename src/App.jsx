import './App.css';
import Navbar from './components/Navbar';
//import Folder from './components/Folder';
//import { RoutineProvider } from './context/RoutineContext';
import RoutineData from './components/RoutineData';

function App() {
  return (
    <div className='global-wrapper'>
      <RoutineData />  
    </div>
  );
}

export default App;
