import Left_content from "./Left_content";
import Right_content from "./Right_content";


const Page_content = () => {
    return (
            <section className="flex-1">
                <div className="min-h-full py-6 px-4 sm:px-6 lg:px-16 gap-6 lg:gap-10 flex flex-col lg:flex-row items-stretch lg:items-center">
                    <Left_content/>
                    <Right_content/>
                </div>
            </section>
    );

}
export default Page_content