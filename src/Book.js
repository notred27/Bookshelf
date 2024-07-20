import './App.css';




function Book({bookIdx, dim, bookName, author}) {

    console.log(dim["width"])
    return (

        <div style={{display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center"}}>
            <h6 style = {{width:"220px", textAlign:"center", margin:"0px"}}>250%</h6>

            <progress value={0.5} style={{marginBottom:"35px"}}></progress>
            

            <div style={{width:"fit-content"}}>
            <div className="book-container">
                <div className = "book" style = {{width:`${dim["depth"]}`, height:`${dim["height"]}`}}>

                    <img className = "book-face spine" 
                            style={{width:`${dim["width"]}`, height:`${dim["height"]}`, left:`calc(${dim["depth"]} / 2 - ${dim["width"]} / 2)`, transform:`translateZ(calc(${dim["depth"]} / 2))`}}
                            alt='spine' src = {require(`./Images/spine${bookIdx}.jpg`)} />

                    <img className = "book-face frontpages" 
                        style={{width:`${dim["width"]}`, height:`${dim["height"]}`, left:`calc(${dim["depth"]} / 2 - ${dim["width"]} / 2)`, transform:`rotateY(180deg) translateZ(calc(${dim["depth"]} / 2))`}}
                        alt='front' src = {require(`./Images/out${bookIdx}.jpg`)} />

                    <img className = "book-face top" 
                        style={{width:`${dim["width"]}`, height:`${dim["depth"]}`, left:`calc(${dim["depth"]} / 2 - ${dim["width"]} / 2)`, top:`calc(${dim["height"]} / 2 - ${dim["depth"]} / 2)`, transform:`rotateX(90deg) translateZ(calc(${dim["height"]} / 2))`}}
                        alt='top' src = {require(`./Images/top${bookIdx}.jpg`)} />

                    <img className = "book-face bottom" 
                        style={{width:`${dim["width"]}`, height:`${dim["depth"]}`, left:`calc(${dim["depth"]} / 2 - ${dim["width"]} / 2)`, top:`calc(${dim["height"]} / 2 - ${dim["depth"]} / 2)`, transform:`rotateX(-90deg) translateZ(calc(${dim["height"]} / 2))`}}
                        alt='bottom' src = {require(`./Images/top${bookIdx}.jpg`)} />
                
                    <img className = "book-face back" 
                        style={{width:`${dim["depth"]}`, height:`${dim["height"]}`, transform:`rotateY(-90deg) translateZ(calc(${dim["width"]} / 2))`}}
                        alt='back-cover' src = {require(`./Images/back${bookIdx}.jpg`)} />

                    <img className = "book-face cover" 
                        style={{width:`${dim["depth"]}`, height:`${dim["height"]}`, transform:`rotateY(90deg) translateZ(calc(${dim["width"]} / 2))`}}
                        alt= 'cover' src = {require(`./Images/cover${bookIdx}.jpg`)} />

                </div>
            </div>
            </div>

            <h2 style = {{width:"220px", textAlign:"center", marginTop:"20px", marginBottom:"5px"}}>{bookName}</h2>
            <h6 style = {{width:"220px", textAlign:"center", margin:"0px"}}>{author}</h6>

            <div    style={{display:"flex"}}>
                <span className='tag'>Sci-Fi</span>
                <span className='tag'>Dune</span>
                <span className='tag'>Sci-Fi</span>


            </div>

        </div>


    )
}

export default Book;