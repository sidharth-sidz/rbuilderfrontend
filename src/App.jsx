import {Route, Routes } from "react-router-dom"
import Footer from "./components/Footer"
import LandingPage from "./pages/LandingPage"
import Header from "./components/Header"
import ResumeGenerator from "./pages/ResumeGenerator"
import PageNotFound from "./pages/PageNotFound"
import Form from "./pages/Form"
import History from "./pages/History"


function App() {


  return (
    <>
      <Header/>
      <Routes>
        <Route path="/" element={<LandingPage/>}></Route>
        <Route path="/resumegenerator" element={<ResumeGenerator/>}></Route>
         <Route path="/form" element={<Form/>}></Route>
          <Route path="/history" element={<History/>}></Route>
           <Route path="/*" element={<PageNotFound/>}></Route>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
