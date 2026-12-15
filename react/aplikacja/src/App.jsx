import './App.css'
function App(){
  const imie = "kaluzny";
  const rok = new Date().getFullYear();


  return(
    <div>
    <h1>moja pierwsza aplikacja</h1>
    <p>czesc , {imie}</p>
    <p>mamy rok , {rok}</p>
    </div>
  )
}
export default App