// src/Home.jsx
function Home() {
  const boxes = [
    {id:1, title: "Poptávka", text: "Nahrajte své podklady spolu s detailním popisem vaší poptávky. Můžete přiložit hotové 3D modely, skicu, výkresy nebo obrázky. Pokud nemáte hotové materiály, stačí nám i vaše představa. Čím více detailů nám zašlete, tím lépe vaši zakázku zpracujeme."},
    {id:2, title:"Nabídka", text: "Obratem vám připravíme cenovou nabídku na míru. Navrhneme vhodný materiál a optimální postup tisku. Pokud nám zašlete hotový 3D model / výkres / skicu / obrázek, zašleme vám zároveň předpokládaný termín vyhotovení."},
    {id:3, title:"Schválení", text: "V případě tisku náročnějšího designu (klíčenky, figurky apod.) vám před výrobou zašleme návrh k odsouhlasení v počítači."},
    {id:4, title:"Vyhotovení", text: "Po schválení cenové nabídky a návrhu ihned zahájíme tisk. Hotové výtisky očistíme, pečlivě zabalíme a odešleme. O všech krocích vás budeme průběžně informovat."}
  ];
  return (
    <div>
        <div id="section1" style={{ position: "relative", minHeight:"100vh",maxWidth: "100vw", background: "#2c3e50", width: "100%", textAlign: "center", justifyContent: "center", display: "flex" }}>
          <div style={{marginTop: "45px", width: "90%",maxWidth: "1300px", height: "650px", backgroundImage: "url('/images/image.png')", backgroundSize: "cover", backgroundPosition: "center", borderRadius: "10px" }}>
            <h1 style={{color: "#e5e4e2",  paddingTop: "200px", fontSize: "60px"}}>3D Tisk na zakázku</h1>
            <p style={{color: "#e5e4e2",  fontSize: "20px"}}> Přeměníme Vaše představy v realitu</p>

            <button style={{ marginTop: "20px", backgroundColor: "#1ABC9C", color: "#e5e4e2", padding: "10px 20px", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold"}}>Poptejte se nás</button>
            <a onClick={(e) => {e.preventDefault(); document.getElementById("section2").scrollIntoView({ behavior: "smooth"})}} style={{
                    position: "absolute",
                    bottom: "120px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    cursor: "pointer"
                }} className="bounce">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="#e5e4e2" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 16L6 10H18L12 16Z" />
                </svg>
                </a>
          </div>
        </div>

        <div id="section2" style={{minHeight: "100vh",maxWidth:"100vw", background: "#2c3e50", color: "#e5e4e2", display: "flex", paddingTop:"100px", width: "100%", flexDirection: "column"}}>
        <p style={{fontSize: "30px", paddingLeft: "50px"}}>Jak to u nás funguje?</p>
                <div style={{paddingLeft: "50px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "5px", background: "none"}}>
                  {boxes.map (box => ( 
                    <div key={box.id} style ={{position: "relative", background: "#3498db", height: "400px",width:"85%", borderRadius: "10px", display: "flex", alignItems: "flex-start", justifyContent: "center", color:"white", fontSize: "18px", fontWeight:"bold", overflow: "hidden"}}>
                      <span style={{position: "absolute",top: "50%", left: "50%",transform: "translate(-50%, -50%)", fontSize: "200px", fontWeight: "bold", color:"#7db8df", zIndex: 0}}>{box.id}</span>
                        <div style={{position: "relative", zIndex: "1", display: "flex", flexDirection: "column", padding:"20px"}}>
                          <span style={{fontSize: "26px", display: "flex" }}>{box.title}</span>
                          <span style={{color: "#2c3e50"}}>{box.text}</span>
                        </div>                          
                    </div>
                  ))}
                </div>
                <p style={{textAlign: "center", marginTop: "100px"}}>Co jsme již vytvořili</p>
                <a onClick={(e) => {e.preventDefault(); document.getElementById("section3").scrollIntoView({ behavior: "smooth"})}} style={{
                    alignSelf: "center",
                    marginTop: "20px",
                    marginLeft: "30px",
                    cursor: "pointer",
                }} className="bounce">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="#e5e4e2" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 16L6 10H18L12 16Z" />
                </svg>
                </a>
        </div>

        <div id="section3" style={{minHeight: "100vh", maxWidth: "100vw", background: "#2c3e50"}}>
          <div style={{paddingLeft: "50px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "5px", background: "none"}}>
            <div style={{position: "relative", }}></div>
          </div>
        </div>
    </div>
  );
}

export default Home;