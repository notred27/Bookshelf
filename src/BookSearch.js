import React, {useState} from 'react'



function BookSearch({addBook}) {
    let [results, setResults] = useState([]);

    function addToLibrary(book) {
        addBook(book["title"], book["author_name"].join(", "), `https://covers.openlibrary.org/b/olid/${book["cover_edition_key"]}-M.jpg`, book["number_of_pages_median"])
    }

    function search(e) {
        e.preventDefault();
        let title = document.getElementById('bookSearchForm').elements['titleField'].value;
        if(title.indexOf(' ') !== -1) {
            title = title.replaceAll(' ', "?");

        }
        console.log(title);

        fetch(`https://openlibrary.org/search.json?q=${title}&page=1`)
        .then((res) => res.json())
        .then((json) => {
            console.log(json)
        
            setResults(json["docs"])
        });
    }

    return (

        <div >

            <form id = "bookSearchForm" onSubmit={(e) => (search(e))}>
                <input id = "titleField" placeholder="Title"></input>
                {/* <input id = "authorField" placeholder="Author"></input> */}

                <button type="submit"> Go! </button>
            </form>

            <div style = {{height:"40vh", overflow:"scroll"}}>
                {results.map((book) => (
                    <div> 
                        {Object.keys(book).includes("cover_edition_key") ? <img alt={book["title"]} src = {`https://covers.openlibrary.org/b/olid/${book["cover_edition_key"]}-S.jpg`} /> : null}
                        {book["title"]} 
                        <button onClick={() => (addToLibrary(book))}>Add to Library</button>
                    </div>
                ))}
            </div>
            
        </div>

    )
}

export default BookSearch;