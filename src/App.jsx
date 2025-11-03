import {Routes, Route} from 'react-router-dom'
import {Tournaments} from './pages/Tournaments.jsx'
import {Statistics} from './pages/Statistics.jsx'
import {Layout} from './components/Layout.jsx'
import {Mission} from './pages/Mission.jsx'
import {Leaderboard} from "./pages/Leaderboard.jsx";

function App() {

    return (
        <>
            <Routes>
                <Route path="/" element={<Layout/>}>
                    <Route index element={<Statistics />}/>
                    <Route path="tournaments" element={<Tournaments/>}/>
                    <Route path="tournaments/:id" element={<Leaderboard/>}/>
                    <Route path="mission" element={<Mission/>}/>
                </Route>
            </Routes>
        </>
    )
}

export default App
