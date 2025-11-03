import {TournamentCard} from "../components/TournamentCard.jsx";
import {useState, useEffect} from "react";
import {TournamentCardSkeleton} from "../components/TournamentCardSkeleton.jsx";

const Tournaments = () => {
    const [tournaments, setTournaments] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        fetch(`https://track.neuro-game-club.ru/api/tournaments`)
            .then(res => res.json())
            .then(data => {
                setTournaments(data)
                setLoading(false);
            })
    }, []);
    return (
        loading ? (
            <div className="grid grid-cols-4 gap-4 container mx-auto">
                <TournamentCardSkeleton/>
                <TournamentCardSkeleton/>
                <TournamentCardSkeleton/>
                <TournamentCardSkeleton/>
            </div>
        ) : (
            <div className="grid grid-cols-4 gap-4 container mx-auto">
                {tournaments.map((tournament) => (
                    <TournamentCard key={tournament.id} tournament={tournament}/>
                ))}
            </div>
        )
    )
}
export {Tournaments}