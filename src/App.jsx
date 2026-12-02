import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import CircularProgress from '@mui/material/CircularProgress'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))
const Login = lazy(() => import('./pages/Login.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function App() {
    return (
        <>
            <Navbar />
            <main>
                <Suspense
                    fallback={
                        <div className="flex min-h-[60vh] items-center justify-center">
                            <CircularProgress />
                        </div>
                    }
                >
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/couriers" element={<Dashboard />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </Suspense>
            </main>
            <Footer />
        </>
    )
}

export default App
