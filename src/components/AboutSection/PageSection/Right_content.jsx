import { ArrowRight } from "lucide-react";
import { useState } from "react";
import "./Right_content_css.css"

const Right_content = () => {

    const cards = [
        {
            id: 1,
            image: "https://plus.unsplash.com/premium_photo-1684445034763-013f0525c40c?w=800&auto=format&fit=crop&q=60",
            description: "Depending on customer satisfaction and access to banking products, potential target audience can be divided into three groups",
            title: "Satisfied",
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1710609942195-b9dab8f48fc6?w=800&auto=format&fit=crop&q=60",
            description: "Depending on customer satisfaction and access to banking products",
            title: "Underserved",
        },
        {
            id: 3,
            image: "https://plus.unsplash.com/premium_photo-1677094766815-e0fe790e364a?w=800&auto=format&fit=crop&q=60",
            description: "Potential target audience can be divided into three groups",
            title: "Underbanked",
        },
    ];

    function btnClicked(title) {
        alert(title + " Button Clicked");
    }

    const [showMsg, setMsg] = useState("");

    return (
        <>
            {showMsg && (
                <div className="fixed top-4 left-1/2 -translate-x-1/2 max-w-[calc(100%-2rem)] bg-white shadow-lg border rounded-lg px-5 py-3 z-50 text-center">
                    {showMsg}
                </div>
            )}

            <div className="w-full lg:flex-1 lg:min-w-0 h-95 sm:h-115 lg:h-[min(70vh,650px)] flex overflow-x-auto flex-nowrap gap-2 custom-scrollbar">

                {cards.map((card) => (

                    <div
                        key={card.id}
                        onMouseEnter={() => setMsg(card.title)}
                        onMouseLeave={() => setMsg("")}
                        className="w-[85%] sm:w-[48%] lg:w-auto lg:flex-1 shrink-0 overflow-hidden bg-gray-500 relative rounded-4xl"
                    >

                        <img
                            className="h-full w-full object-cover brightness-90"
                            src={card.image}
                            alt={card.title}
                        />

                        <div className="absolute h-full w-full top-0 left-0 flex flex-col justify-between p-3 sm:p-4 bg-linear-to-t from-black/80 via-black/20 to-transparent">

                            <h3 className="rounded-full bg-white/80 backdrop-blur-sm h-8 w-8 flex justify-center items-center text-black font-semibold">
                                {card.id}
                            </h3>

                            <div className="py-4 px-2">

                                <p className="text-white sm:text-balance mb-5 text-shadow-2xs">
                                    {card.description}
                                </p>

                                <button
                                    type="button"
                                    className="mt-4 flex items-center justify-center"
                                    onClick={() => btnClicked(card.title)}
                                >
                                    <span className="text-black font-semibold bg-white rounded-full px-3 p-1">
                                        {card.title}
                                    </span>

                                    <ArrowRight
                                        className="text-black bg-white rounded-full px-2 p-1 -ml-1"
                                        size={32}
                                    />
                                </button>

                            </div>
                        </div>

                    </div>
                ))}

            </div>
        </>
    );
};

export default Right_content;