import './App.css';
import Book from './Book.js';
import React, {useState} from "react";
import BookShelf from './Bookshelf.js';
import BookSearch from './BookSearch.js';



function App() {
  const standardDim = {width:"90px", height:"300px", depth:"170px"}

  const [savedBooks, setSavedBooks] = useState([]);

  function addBook(name, author, cover, avg_page) {
      setSavedBooks((prevBooks) => [... prevBooks, <Book  bookIdx={"dune"} dim={standardDim} bookName={name} author = {author} cover = {cover}></Book>])
  }


  return (
    <div >
      <header>
      <div style = {{marginLeft:"10vw", position:"relative"}}>
        <h1>Like books?</h1>

        <button style = {{fontWeight:"bold", fontFamily: "Poppins, sans-serif", fontSize:"2em", position:"absolute", right:"0", borderRadius:"20px", border:"solid white 4px", color:"white", backgroundColor:"black", padding:"5px"}}>Get Started</button>

        <h3>We've got that covered.</h3>

      </div>

      <div style={{display:"flex", marginRight:"20vw"}}>
        <Book bookIdx={"dune"} dim={{width:"90px", height:"300px", depth:"170px"}} bookName={"Dune"} author = {"Frank Herbert"} style = {{animation: "spin 10s linear"}}></Book>
        {/* <Book bookIdx={0} dim={{width:"40px", height:"300px", depth:"170px"}} bookName={"Dune Messiah"} author = {"Frank Herbert"}></Book>
        <Book bookIdx={2} dim={{width:"60px", height:"300px", depth:"170px"}} bookName={"Children of Dune"} author = {"Frank Herbert"}></Book> */}
      </div>

        

    </header>



    <BookShelf savedBooks = {savedBooks}/>
    
    
    <BookSearch addBook = {addBook}></BookSearch>
    


    </div>
  );
}

export default App;
