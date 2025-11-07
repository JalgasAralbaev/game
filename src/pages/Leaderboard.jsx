import {LeaderboardTable} from "../components/LeaderboardTable..jsx";
import {LeaderboardSkeleton} from "../components/LeaderboardSkeleton.jsx";

import {useParams} from "react-router-dom";
import {useState, useEffect} from "react";


const Leaderboard = () => {
    const [activeTab, setActiveTab] = useState('tab1');

    const tabs = [
        {id: 'tab1', label: 'Таблица лидеров'},
        {id: 'tab2', label: 'Особые достижения'},
    ];
    const {id} = useParams();
    const [players, setPlayers] = useState([])
    const [loading, setLoading] = useState(true);
    const [refresh, setRefresh] = useState(true);
    useEffect(() => {
        fetch(`https://track.neuro-game-club.ru/api/tournaments/${id}`)
            .then(res => res.json())
            .then(data => {
                setPlayers(data)
                setLoading(false);
            })
    }, [id, refresh]);
    const handleRefresh = () => {
        setLoading(true);
        setRefresh(!refresh);
    };
    return (
        <>
            <div className="flex mx-auto container gap-2 justify-center">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-3 font-medium rounded-md transition ${
                            activeTab === tab.id
                                ? 'text-gray-900  bg-gray-300'
                                : 'text-slate-400'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            {activeTab === 'tab1' && (
                <div className="container mx-auto">
                    <LeaderboardTable onRefresh={handleRefresh} loading={loading} players={players}/>
                </div>
            )}
            {activeTab === 'tab2' && (
                <div className="container mx-auto">
                    <h1 className="text-5xl text-center mt-40 text-slate-100">Скоро...</h1>
                </div>
            )}

        </>
    )
}

export {Leaderboard}