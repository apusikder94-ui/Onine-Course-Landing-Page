import { AlarmClock, BadgeDollarSign, BookOpen, UserRound } from "lucide-react"

const Course = () => {
    const courseCard = [
        {
            id: 1,
            name: "Get to know the alphabet more closely",
            title: "You can study anytime that suits your schedule",
            icons: AlarmClock 
        },
        {
            id: 2,
            name: "Get to know the alphabet more closely",
            title: "You can study anytime that suits your schedule",
            icons: BookOpen 
        },
        {
            id: 3,
            name: "Get to know the alphabet more closely",
            title: "You can study anytime that suits your schedule",
            icons: BadgeDollarSign 
        },
        {
            id: 4,
            name: "Get to know the alphabet more closely",
            title: "You can study anytime that suits your schedule",
            icons: UserRound
        },
    ]

    return (
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-24">
            <div className="flex flex-col items-center justify-center max-w-xl mx-auto mb-16 space-y-">
                <h3 className="text-center text-3xl md:text-4xl font-bold text-violet-500">
                    Why Choose Our Course
                </h3>
                <p className="text-center text-sm font-medium text-gray-600">
                    Learn faster with flexible schedules, expert teachers, and practical lessons.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                {courseCard.map((cour) => (
                    <div key={cour.id} className="rounded-2xl overflow-hidden p-6 shadow flex flex-col items-center gap-3">
                        <cour.icons className="text-violet-500 w-14 h-14 flex items-center justify-center" />
                        <p className="pt-4 font-semibold text-center">{cour.name}</p>
                        <p className="text-sm text-gray-500 text-center">{cour.title}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Course