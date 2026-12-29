import Left_content from "./Left_content";
import Right_content from "./Right_content";


const Page_content = () => {
    return (
            <section className="">
                <div className="pb-16 pt-6 px-16 h-[90vh] gap-10 flex items-center">
                    <Left_content/>
                    <Right_content/>
                </div>
            </section>
    );

}
export default Page_content