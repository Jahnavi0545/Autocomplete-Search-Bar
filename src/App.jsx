import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [input,setInput]=useState([""]);
  const [results,setResults]=useState([]);
  const [showResults,setShowResults]=useState(false);
  const [cache,setCache]=useState({});
 
const fetchData=async()=>{
  if(cache[input]){
  console.log("cache hit", input);
  setResults(cache[input]);
  return;
}
  console.log("API CALLS", input);
  const data=await fetch("https://dummyjson.com/recipes/search?q=" + input);
  const json=await data.json();
  setResults(json?.recipes);
  setCache((prev)=>({...prev,[input]:json?.recipes}));

} 
 useEffect(()=>{
  const timer=setTimeout(()=>(fetchData()), 300);
  return ()=>clearTimeout(timer);
 },[input]) 
 

  return (
    <>
     <h1>Autocomplete Search Bar</h1>
     <input type ="text" 
     className='search-input'
     value={input}
     onChange={(e)=>setInput(e.target.value)}
     onFocus={()=>setShowResults(true)}
     onBlur ={()=>setShowResults(false)}
     />
     {showResults && (
     <div className="results-container">
     {results.map((r)=>(
      <span key={r.id} className="results">{r.name}</span>
     ))}
     </div>
     )}
    </>
  )
}


export default App;
