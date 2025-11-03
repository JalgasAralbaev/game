const TournamentCardSkeleton = () => {
    return (
        <div className="relative block overflow-hidden">
            {/* Бейдж статуса */}
            <div className="absolute end-4 top-4 z-10">
                <div className="h-6 w-20 bg-gray-700 rounded-full animate-pulse"></div>
            </div>

            {/* Изображение */}
            <div className="h-auto w-full bg-gray-700 animate-pulse sm:h-72"></div>

            {/* Контент */}
            <div className="relative bg-slate-800 p-6">
                {/* Название турнира */}
                <div className="mt-1.5 mb-4">
                    <div className="h-7 w-3/4 bg-gray-700 rounded animate-pulse"></div>
                </div>

                {/* Блоки дат (старт и финиш) */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-slate-800 border border-slate-700 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-4 h-4 bg-gray-700 rounded animate-pulse"></div>
                            <div className="h-3 w-12 bg-gray-700 rounded animate-pulse"></div>
                        </div>
                        <div className="h-5 w-20 bg-gray-700 rounded animate-pulse mb-1"></div>
                        <div className="h-4 w-12 bg-gray-700 rounded animate-pulse"></div>
                    </div>
                    <div className="bg-slate-800 border border-slate-700 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-4 h-4 bg-gray-700 rounded animate-pulse"></div>
                            <div className="h-3 w-12 bg-gray-700 rounded animate-pulse"></div>
                        </div>
                        <div className="h-5 w-20 bg-gray-700 rounded animate-pulse mb-1"></div>
                        <div className="h-4 w-12 bg-gray-700 rounded animate-pulse"></div>
                    </div>
                </div>

                {/* Призовой фонд */}
                <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/5 border border-amber-500/20 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gray-700 animate-pulse"></div>
                            <div>
                                <div className="h-3 w-24 bg-gray-700 rounded animate-pulse mb-2"></div>
                                <div className="h-5 w-28 bg-gray-700 rounded animate-pulse"></div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="h-8 w-8 bg-gray-700 rounded animate-pulse mb-1 ml-auto"></div>
                            <div className="h-3 w-12 bg-gray-700 rounded animate-pulse"></div>
                        </div>
                    </div>
                </div>

                {/* Кнопка */}
                <div className="mt-4">
                    <div className="h-12 w-full bg-gray-700 rounded-sm animate-pulse"></div>
                </div>
            </div>
        </div>
    );
};

export { TournamentCardSkeleton };