import './App.css';




function Book({bookIdx, bookDimensions, bookName, author}) {

    // console.log(bookDimensions["width"])
    return (

        <div style={{display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", margin:"50px"}}>


            <div style={{width:"fit-content"}}>
            <div class="book-container">
                <div class = "book">
                    <img class = "book-face back" alt='back-cover' src = {require(`./Images/back${bookIdx}.jpg`)} />
                    <img class = "book-face cover" alt= 'cover' src = {require(`./Images/cover${bookIdx}.jpg`)} />
                    <img class = "book-face spine" alt='spine' src = {require(`./Images/spine${bookIdx}.jpg`)} />
                    <img class = "book-face frontpages" alt='front' src = {require(`./Images/out${bookIdx}.jpg`)} />
                    <img class = "book-face top" alt='top' src = {require(`./Images/top${bookIdx}.jpg`)} />
                    <img class = "book-face bottom" alt='bottom' src = {require(`./Images/top${bookIdx}.jpg`)} />
                </div>
            </div>
            </div>

            <h2 style = {{width:"220px", textAlign:"center", marginTop:"20px", marginBottom:"5px"}}>{bookName}</h2>
            <h6 style = {{width:"220px", textAlign:"center", margin:"0px"}}>{author}</h6>

        </div>


    )
}

export default Book;