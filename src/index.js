import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './App.css';

import Book from './Book.js';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    
    <header>
      <div style = {{marginLeft:"10vw", position:"relative"}}>
        <h1>Like books?</h1>

        <button style = {{fontWeight:"bold", fontFamily: "Poppins, sans-serif", fontSize:"2em", position:"absolute", right:"0", borderRadius:"20px", border:"solid white 4px", color:"white", backgroundColor:"black", padding:"5px"}}>Get Started</button>

        <h3>We've got that covered.</h3>

      </div>

      <div style={{display:"flex", marginRight:"20vw"}}>
        <Book bookIdx={1} dim={{width:"90px", height:"300px", depth:"170px"}} bookName={"Dune"} author = {"Frank Herbert"}></Book>
        <Book bookIdx={0} dim={{width:"40px", height:"300px", depth:"170px"}} bookName={"Dune Messiah"} author = {"Frank Herbert"}></Book>
        <Book bookIdx={2} dim={{width:"60px", height:"300px", depth:"170px"}} bookName={"Children of Dune"} author = {"Frank Herbert"}></Book>
      </div>
      


    </header>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
