import Book from "./Book";

function BookShelf({savedBooks}) {
    const standardDim = {width:"90px", height:"300px", depth:"170px"}

    

    return (
        <div style={{display:'flex', flexWrap:'wrap'}}>
            <Book bookIdx={"dune"} dim={{width:"90px", height:"300px", depth:"170px"}} bookName={"Dune"} author = {"Frank Herbert"} />
            <Book bookIdx={"dune_messiah"} dim={{width:"40px", height:"300px", depth:"170px"}} bookName={"Dune Messiah"} author = {"Frank Herbert"} />
            <Book bookIdx={"children_of_dune"} dim={{width:"60px", height:"300px", depth:"170px"}} bookName={"Children of Dune"} author = {"Frank Herbert"} />
            <Book bookIdx={"neuromancer"} dim={{width:"30px", height:"340px", depth:"200px"}} bookName={"Neuromancer"} author = {"Willaim Gibson"} />
            <Book bookIdx={"2001"} dim={{width:"30px", height:"270px", depth:"150px"}} bookName={"2001: A Space Odyssey"} author = {"Arthur C. Clarke"} />
            <Book bookIdx={"2061"} dim={{width:"30px", height:"270px", depth:"150px"}} bookName={"2061: Odyssey Three"} author = {"Arthur C. Clarke"} />
            <Book bookIdx={"3001"} dim={{width:"30px", height:"270px", depth:"150px"}} bookName={"3001: The Final Odyssey"} author = {"Arthur C. Clarke"} />




            {/* {savedBooks} */}
        </div>
    )
}

export default BookShelf;
