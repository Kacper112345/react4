import { useEffect, useState } from "react";

interface Product {
  name: string
}

function FiltrCars() {
  const [poke, setpoke] = useState<Product[]>([]);
  const [pokes, filtrpoke] = useState("");
 const [isLoading, setIsLoading] = useState(true)


useEffect(() => {
let active = true
const controll = new AbortController()


async function dane() {

  try {
  const request = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=151`, {signal: controll.signal})
  const data = await request.json()

  if(active) {
    setpoke(data?.results)
  
  }


} catch(error) {
  if((error as Error).name !== "AbortError") {
    alert("Wystąpił poważny błąd")
  }
}

finally {
if(active) {
  setIsLoading(false)
}
}

}




dane()

return () => {
  controll.abort()
  active = false

}

}

 
 
 
  ,[])


  const filtered = poke.filter((product) =>
    product.name.toLowerCase().includes(pokes.toLowerCase())
  );

  return (
    
    <div>
      <h2>Lista produktów</h2>



      <input
        type="text"
        value={pokes}
      onChange={(e) => filtrpoke(e.target.value)}
        placeholder="Szukaj..."

      />


{isLoading ? (
  <AppLoader/>
) : (
      <ol>
        {filtered.map((product , index) => (
          <li key={index}>{product.name}</li>
        ))}
      </ol>
)}
      {!isLoading &&  filtered.length === 0 && <p>Brak wyników</p>}
    </div>
  );
}

function AppLoader() {
  return(
    <div>
      <div className="spinner" style={{
        width: '40px',
        height: '40px',
        border: '4px solid #f3f3f3',
        borderTop: '4px solid #3498db',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }}></div>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}


function App() {
  return <FiltrCars />;
}

export default App;