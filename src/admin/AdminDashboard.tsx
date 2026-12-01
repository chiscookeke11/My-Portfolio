import { BsNewspaper } from "react-icons/bs";



export default function AdminDashboard() {
    return (
        <div className=" h-fit py-8 px-5 flex flex-col items-start gap-8  ">
            <h1 className="text-(--accent-brown) text-2xl font-semibold " >Admin Dashboard</h1>


            {/* Summary  */}
            <div className="w-full grid grid-cols-2 xl:grid-cols-4 place-items-center justify-items-center justify-center gap-8 font-sans "  >

                {/* total posts  */}
                <div className="w-full h-full rounded-sm flex flex-col items-start gap-1 bg-slate-100 py-4 px-5 text-blue-700 " >


                    <BsNewspaper size={20} className="text-blue-500 mb-3 " />

                    <h4 className="text-(--accent-brown) font-semibold text-xl "  >Total Posts</h4>



                </div>
            </div>
        </div>
    )
}