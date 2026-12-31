export default function Navbar() {
    return (
        <div className="flex items-center justify-between gap-3 py-4 px-4 sm:px-6 lg:px-16">

            <h4 className="bg-black text-white rounded-full py-2 px-3 sm:px-5 uppercase text-[10px] sm:text-xs whitespace-nowrap">
                Target Audience
            </h4>

            <button className="bg-gray-200 py-2 px-3 sm:px-5 rounded-full uppercase tracking-wide sm:tracking-widest text-[10px] sm:text-sm text-center">
                Digital Banking Platform
            </button>

        </div>
    );
}