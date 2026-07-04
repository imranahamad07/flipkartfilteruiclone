export default function notfound(){
    return <main  style={{display:"flex", justifyContent:"center", alignItems:"center"}}>
        <div style={{width:'200px', height:'200px', backgroundColor:'red'}}>
            <h1>404 Not Found</h1>
            <p onClick={()=>window.location.href='/'}>Go TO Homepage</p>
        </div>
    </main>
}
