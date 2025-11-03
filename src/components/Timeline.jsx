const Timeline = ({ steps }) => {
    return (
        <div className="container mx-auto p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Процесс регистрации</h2>

            <div className="relative">
                {steps.map((step, index) => (
                    <div key={index} className="relative pb-12 last:pb-0">
                        {/* Вертикальная линия */}
                        {index !== steps.length - 1 && (
                            <div className="absolute left-4 top-8 bottom-0 w-0.5 -ml-px">
                                <div className="h-full bg-gray-300">
                                    <div
                                        className={`h-full transition-all duration-500 ease-in-out ${
                                            step.completed ? 'bg-green-500' : 'bg-gray-300'
                                        }`}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Контент шага */}
                        <div className="relative flex items-start">
                            {/* Кружок с галочкой */}
                            <div
                                className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300 z-10 ${
                                    step.completed
                                        ? 'bg-green-500 border-green-500'
                                        : 'bg-white border-gray-300'
                                }`}
                            >
                                {step.completed ? (
                                    <svg
                                        className="w-5 h-5 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={3}
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                ) : (
                                    <div className="w-2 h-2 rounded-full bg-gray-300" />
                                )}
                            </div>

                            {/* Информация о шаге */}
                            <div className="ml-4 flex-1">
                                <div className={`flex items-center justify-between ${
                                    step.completed ? 'opacity-100' : 'opacity-60'
                                }`}>
                                    <h3 className={`text-lg font-semibold ${
                                        step.completed ? 'text-gray-900' : 'text-gray-500'
                                    }`}>
                                        {step.title}
                                    </h3>
                                    {step.date && (
                                        <span className="text-sm text-gray-500">{step.date}</span>
                                    )}
                                </div>
                                <p className={`mt-1 text-sm ${
                                    step.completed ? 'text-gray-600' : 'text-gray-400'
                                }`}>
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export { Timeline };