import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Couriers from './pages/Couriers.jsx'
import Login from './pages/Login.jsx'

function App() {
    return (
        <>
            <Navbar />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/couriers" element={<Couriers />} />
                    <Route path="/login" element={<Login />} />
                </Routes>
            </main>
            <Footer />
        </>
    )
}

export default App
