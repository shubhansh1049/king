import logo from './logo.svg';
import './App.css';
import{BrowserRouter,Routes,Route}from "react-router-dom";
import Main from './Component/Main';
import Add from './Component/Add';

function App() {
  return (
    <div>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Main/>}/>
      
      <Route path='add' element={<Add/>}/>
        
    </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
