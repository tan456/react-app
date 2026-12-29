
import { ArrowUpRight } from 'lucide-react';

const Left_content = () => {
    return (
        <div className="h-auto w-1/4 flex flex-col justify-between">
            <div className="text-black py-6 px-2">
                <h1 className='text-black font-bold text-4xl mb-7'>Prospective customer segmentation</h1>
                <p className='text-black text-lg'>Depending on customer satifaction and access to banking products, potential target audience can be divided into three groups</p>
            </div>
            <div className="p-2"><ArrowUpRight size={50} color="black" /> </div>
        </div>
    );

}
export default Left_content