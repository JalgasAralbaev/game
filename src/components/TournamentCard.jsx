import {Link} from "react-router-dom";

const TournamentCard = ({tournament}) => {
    const formatDateTime = (dateString) => {
        const date = new Date(dateString);

        const formattedDate = date.toLocaleString('ru-RU', {
            timeZone: 'Asia/Tashkent',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });

        const formattedTime = date.toLocaleString('ru-RU', {
            timeZone: 'Asia/Tashkent',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });

        return {date: formattedDate, time: formattedTime};
    };

    const startData = formatDateTime(tournament.start_date);
    const startDate = startData.date;
    const startTime = startData.time;

    // Получаем данные для конца турнира
    const endData = formatDateTime(tournament.end_date);
    const endDate = endData.date;
    const endTime = endData.time;
    return (
        <div className="relative block overflow-hidden">
            <div className="absolute end-4 top-4 z-10 rounded-full transition hover:text-gray-900/75">
                {
                    tournament.is_active ? (
                        <div
                            className="inline-flex gap-2 items-center justify-center rounded-full px-2.5 py-0.5 bg-emerald-700 text-emerald-100">
                            <span className="pulse-dot"></span>
                            <p className="text-xs whitespace-nowrap">Активно</p>
                        </div>
                    ) : (
                        <div
                            className="inline-flex items-center justify-center rounded-full bg-red-100 px-2.5 py-0.5 text-red-700 dark:bg-red-700 dark:text-red-100">
                            <p className="text-sm whitespace-nowrap">Завершен</p>
                        </div>
                    )
                }

            </div>
            <img
                src="../../public/img/cs2.webp"
                alt="counter strike 2"
                className="h-auto w-full object-cover transition duration-500 group-hover:scale-105 sm:h-72"
            />
            <div className="relative bg-slate-800 p-6">
                {/*<p className="text-slate-500 text-sm">*/}
                {/*    {`${formatDate(tournament.start_date)} — ${formatDate(tournament.end_date)}`}*/}
                {/*</p>*/}

                <h3 className="mt-1.5 text-xl font-medium mb-4 text-slate-100">
                    {tournament.tournament_name}
                </h3>

                {/*<p className="mt-1.5 line-clamp-3 text-slate-400">*/}
                {/*    {tournament.description}*/}
                {/*</p>*/}
                <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-slate-800 border border-slate-700 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-1">
                            <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd"
                                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                                      clipRule="evenodd"/>
                            </svg>
                            <p className="text-xs text-slate-400 uppercase tracking-wide">Старт</p>
                        </div>
                        <p className="text-white font-semibold">{startDate}</p>
                        <p className="text-emerald-400 text-sm font-medium">{startTime}</p>
                    </div>
                    <div className="bg-slate-800 border border-slate-700 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-1">
                            <svg className="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd"
                                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                                      clipRule="evenodd"/>
                            </svg>
                            <p className="text-xs text-slate-400 uppercase tracking-wide">Финиш</p>
                        </div>
                        <p className="text-white font-semibold">{endDate}</p>
                        <p className="text-slate-400 text-sm font-medium">{endTime}</p>
                    </div>
                </div>
                <div
                    className="bg-gradient-to-r from-amber-500/10 to-amber-600/5 border border-amber-500/20 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                                <svg className="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path
                                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs text-amber-400/70 uppercase tracking-wide">Призовой фонд</p>
                                <p className="text-amber-400 font-bold text-lg">870 монет</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-2xl font-bold text-amber-400">10</p>
                            <p className="text-xs text-amber-400/70">мест</p>
                        </div>
                    </div>
                </div>

                <div className="mt-4 flex gap-3">
                    <Link to={`/tournaments/${tournament.id}`}
                          className="block w-full text-center rounded-sm bg-gray-300 px-4 py-3 text-md font-medium text-gray-900 transition hover:scale-105">
                        Таблица лидеров
                    </Link>
                    {/*<button type="button"*/}
                    {/*        className="block w-full rounded-sm bg-emerald-700 px-4 py-3 text-sm font-medium text-white transition hover:scale-105"*/}
                    {/*>*/}
                    {/*    Участвовать*/}
                    {/*</button>*/}

                </div>
            </div>
        </div>
    );
}

export {TournamentCard};