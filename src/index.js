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
      <div>
        <h1>Like books?</h1>
        <h3>We've got that covered</h3>
      </div>

      <div style={{display:"flex", flex:"1"}}>
        <Book bookIdx={1} dim={{width:"100px", height:"300px", depth:"200px"}} bookName={"Dune"} author = {"Frank Herbert"}></Book>
        <Book bookIdx={0} dim={{width:"40px", height:"300px", depth:"200px"}} bookName={"Dune Messiah"} author = {"Frank Herbert"}></Book>
        <Book bookIdx={2} dim={{width:"40px", height:"300px", depth:"200px"}} bookName={"Children of Dune"} author = {"Frank Herbert"}></Book>
      </div>
      


    </header>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
