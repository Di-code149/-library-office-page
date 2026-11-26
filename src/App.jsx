import { useState } from 'react'
import { Route, Routes } from 'react-router'
import LibraryFooter from './components/LibraryFooter'
import LibraryHeader from './components/LibraryHeader'
import LibraryMain from './components/LibraryMain'
import LibraryLogin from './components/LibraryLogin'
import Office from './components/Office'

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    return (
        <div>
            {isLoggedIn && <LibraryHeader />}
            <Routes>
                <Route path="/" element={<LibraryLogin onLoginSuccess={() => setIsLoggedIn(true)} />} />
                <Route path="/office" element={<Office />} />
                <Route path="/dashboard" element={<LibraryMain />} />
            </Routes>
            <LibraryFooter />
        </div>
    )
}

export default App