const LeaderboardTable = ({onRefresh, loading, players}) => {
    return (
        <>
            <div className="w-full flex justify-between py-2 text-lg font-medium text-slate-100">
                <p className="flex gap-2">
                    <svg className="w-6 h-6 text-emerald-700" fill="currentColor" viewBox="0 0 20 20">
                        <path
                            d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
                    </svg>
                    Таблица лидеров
                </p>
                <button onClick={onRefresh} disabled={loading}
                        className="px-4 py-2 cursor-pointer bg-emerald-700 text-slate-100 rounded-lg text-sm transition">
                    <svg className={`w-4 h-4 inline mr-2 ${loading ? 'animate-spin' : ''}`} fill="none"
                         stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                    </svg>
                    Обновить
                </button>
            </div>
            <table className="divide-y-2 divide-gray-700 w-full">
                <thead className="ltr:text-left rtl:text-right">
                <tr className="font-medium first:sticky first:left-0 text-slate-400 bg-gray-900">
                    <th className="px-3 text-center py-2 whitespace-nowrap">Ранк</th>
                    <th className="px-3 py-2 whitespace-nowrap">Игрок</th>
                    <th className="px-3 text-center py-2 whitespace-nowrap">Матчи</th>
                    <th className="px-3 text-center py-2 whitespace-nowrap">Убийства</th>
                    <th className="px-3 text-center py-2 whitespace-nowrap">Смерти</th>
                    <th className="px-3 text-center py-2 whitespace-nowrap">Ассисты</th>
                    <th className="px-3 text-center py-2 whitespace-nowrap">MVP</th>
                    <th className="px-3 text-center py-2 whitespace-nowrap">Ace</th>
                    <th className="px-3 text-center py-2 whitespace-nowrap">K/D</th>
                    <th className="px-3 text-center py-2 whitespace-nowrap">Очки</th>
                    <th className="px-3 text-center py-2 whitespace-nowrap">Награда</th>
                </tr>
                </thead>
                <tbody className="divide-y *:text-center divide-gray-700">
                {
                    loading ? ([...Array(20)].map((_, index) => (
                        <tr
                            key={index}
                            className="*:first:sticky *:first:left-0 even:bg-gray-800"
                        >
                            <td className="px-3 py-2 whitespace-nowrap">
                                <div className="h-4 w-8 bg-gray-700 rounded animate-pulse mx-auto"></div>
                            </td>

                            <td className="px-3 py-2 whitespace-nowrap">
                                <div className="h-4 w-32 bg-gray-700 rounded animate-pulse"></div>
                            </td>

                            <td className="px-3 py-2 whitespace-nowrap">
                                <div className="h-4 w-8 bg-gray-700 rounded animate-pulse mx-auto"></div>
                            </td>

                            <td className="px-3 py-2 whitespace-nowrap">
                                <div className="h-4 w-10 bg-gray-700 rounded animate-pulse mx-auto"></div>
                            </td>

                            <td className="px-3 py-2 whitespace-nowrap">
                                <div className="h-4 w-10 bg-gray-700 rounded animate-pulse mx-auto"></div>
                            </td>

                            <td className="px-3 py-2 whitespace-nowrap">
                                <div className="h-4 w-10 bg-gray-700 rounded animate-pulse mx-auto"></div>
                            </td>

                            <td className="px-3 py-2 whitespace-nowrap">
                                <div className="h-4 w-8 bg-gray-700 rounded animate-pulse mx-auto"></div>
                            </td>

                            <td className="px-3 py-2 whitespace-nowrap">
                                <div className="h-4 w-8 bg-gray-700 rounded animate-pulse mx-auto"></div>
                            </td>
                            <td className="px-3 py-2 whitespace-nowrap">
                                <div className="h-4 w-12 bg-gray-700 rounded animate-pulse mx-auto"></div>
                            </td>
                            <td className="px-3 py-2 whitespace-nowrap">
                                <div className="h-4 w-12 bg-gray-700 rounded animate-pulse mx-auto"></div>
                            </td>
                            <td className="px-3 py-2 whitespace-nowrap">
                                <div className="h-4 w-10 bg-gray-700 rounded animate-pulse mx-auto"></div>
                            </td>
                        </tr>
                    ))) : (players.map((player) => (
                        <tr
                            key={player.id}
                            className="*:first:sticky *:first:left-0 even:bg-gray-800 *:text-slate-100">
                            <td className="px-3 py-2 whitespace-nowrap">{player.rank}</td>
                            <td className="px-3 py-2 text-left whitespace-nowrap">{player.username}</td>
                            <td className="px-3 py-2 whitespace-nowrap">{player.games_played}</td>
                            <td className="px-3 py-2 whitespace-nowrap">{player.total_kills}</td>
                            <td className="px-3 py-2 whitespace-nowrap">{player.total_deaths}</td>
                            <td className="px-3 py-2 whitespace-nowrap">{player.total_assists}</td>
                            <td className="px-3 py-2 whitespace-nowrap">{player.mvp_count}</td>
                            <td className="px-3 py-2 whitespace-nowrap">{player.ace_count}</td>
                            <td className="px-3 py-2 whitespace-nowrap">{player.kd_ratio}</td>
                            <td className="px-3 py-2 whitespace-nowrap">{player.total_points}</td>
                            <td className="px-3 py-2 whitespace-nowrap">0</td>
                        </tr>
                    )))}
                </tbody>
            </table>
        </>
    );
}

export {LeaderboardTable};