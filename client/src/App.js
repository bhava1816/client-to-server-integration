import logo from './logo.svg';
import './App.css';
import { useState,useEffect } from 'react';


function App() {
   let [products, setproducts] = useState([]);

  useEffect(() => {
    let clientIntegration = async () => {
      let object = await fetch("http://localhost:1432/myproducts");
      let jsomyproducts = await object.json();
      console.log(jsomyproducts);
      setproducts(jsomyproducts);
    };
    clientIntegration();  
  }, [])
  return (
    <div className="App">
      {products.map((ele, i) => {
        return (
          <div id='main' key={i}>
            <h1>{ele.heroname}</h1>
            <img id='images' src={ele.image} alt={ele.heroname} width="150" title={ele.heroname} />
            
            <h2>top1:{ele.bestmovies.top1}</h2>
            <h2>top2:{ele.bestmovies.top2}</h2>
            <h2>top3:{ele.bestmovies.top3}</h2>
            
          </div>
        );
      })}
    </div>
  );
}

export default App;
