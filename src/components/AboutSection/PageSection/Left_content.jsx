import { ArrowUpRight } from 'lucide-react';

const Left_content = () => {

    const btnLeftClicked = () => {
        alert("Left Btn Double Clicked");
    };

    return (
        <div className="w-full lg:w-1/4 flex flex-col justify-between">

            <div className="text-black py-4 px-2">
                <h1 className="text-black font-bold text-3xl sm:text-4xl mb-5 lg:mb-7">
                    Prospective customer segmentation
                </h1>

                <p className="text-black text-base sm:text-lg">
                    Depending on customer satisfaction and access to banking products, potential target audience can be divided into three groups
                </p>
            </div>

            <button
                className="p-2 self-start"
                onDoubleClick={btnLeftClicked}
            >
                <ArrowUpRight size={40} color="black" />
            </button>

        </div>
    );
};

export default Left_content;