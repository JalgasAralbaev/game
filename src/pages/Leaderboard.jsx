import {LeaderboardTable} from "../components/LeaderboardTable..jsx";
import {LeaderboardSkeleton} from "../components/LeaderboardSkeleton.jsx";

import {useParams} from "react-router-dom";
import {useState, useEffect} from "react";


const Leaderboard = () => {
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
        setLoading(true); // Сначала показываем скелетон
        setRefresh(!refresh); // Потом триггерим useEffect
    };
    return (
        <div className="container mx-auto">
            {
                loading ? (
                    <LeaderboardSkeleton/>
                ) : (
                    <LeaderboardTable onRefresh={handleRefresh} players={players}/>
                )
            }

        </div>
    )
}

export {Leaderboard}