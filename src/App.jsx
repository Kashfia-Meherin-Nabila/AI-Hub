import './App.css'
import Banner from './componenets/banner/banner'
import Footer from './componenets/footer/footer'
import Models from './componenets/Models/Models'
import NavBar from './componenets/Navbar/Navbar'

const getModels = async () =>{
  const res =await fetch("/Models.json")
  return res.json();
}

const modelPromise = getModels();

function App() {
  
  return (
    <>
     <NavBar/>

     <Banner/>

     <Models modelPromise={modelPromise}/>

     <Footer/>
    </>
  )
}

export default App
