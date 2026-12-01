import { supabase } from "../utils/supabase";
import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import { useMobile } from "../hooks/useMobile";
import { DashboardProvider } from "../context/DashboardContext";
import Spinner from "../components/ui/Spinner";


const linkBase = "block rounded-md px-3 py-2 text-base font-medium font-raleway ";

function AdminLayout() {
    const [loggingOut, setLoggingOut] = useState(false)
    const isMobile = useMobile()

    const logout = async () => {

        setLoggingOut(true)

        await supabase.auth.signOut();

        setLoggingOut(false)
        window.location.href = "/";
    }


    if (isMobile) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 font-raleway text-center">
                <div className="bg-white border border-slate-200 rounded-lg p-8 text-center max-w-md w-full space-y-3">
                    <h1 className="text-2xl font-bold text-red-600">Large Screen Required</h1>
                    <p className="text-slate-600">
                        The admin dashboard is only available on large screens. Please use a desktop or expand your browser window.
                    </p>
                    <NavLink
                        to="/"
                        className="inline-block px-4 py-2 rounded-md bg-(--accent-brown) text-white hover:brightness-90"
                    >
                        Go Home
                    </NavLink>
                </div>
            </div>
        );
    }


    return (
        <div className="h-screen bg-slate-50 text-slate-900">
            <div className="mx-auto grid  gap-6 px-4 py-6 md:grid-cols-[320px_1fr] h-full ">

                {/* The side bar  */}
                <aside className="rounded-lg border border-slate-200 bg-white p-4 h-fit space-y-7 ">
                    <NavLink to={"/"}
                        className="flex items-center gap-3">
                        <img
                            src="/meeting-illustration.svg"
                            alt="Meeting illustration"
                            className="w-10 h-10 object-contain"
                        />
                        <p className="text-base font-['Cormorant_Garamond'] tracking-[0.3px] text-gray-900">
                            The Small Wins Business Stories
                        </p>
                    </NavLink>



                    <nav className="space-y-4">
                        <NavLink
                            to="dashboard"
                            className={({ isActive }) =>
                                `${linkBase} ${isActive ? "bg-(--accent-brown) text-white" : "bg-slate-100 hover:bg-slate-200 text-(--accent-brown) "}`
                            }
                        >
                            Dashboard
                        </NavLink>


                        <NavLink
                            to="stories"
                            className={({ isActive }) =>
                                `${linkBase} ${isActive ? "bg-(--accent-brown) text-white" : "bg-slate-100 hover:bg-slate-200 text-(--accent-brown) "}`
                            }
                        >
                            Manage Articles
                        </NavLink>


                        <NavLink
                            to="createArticle"
                            className={({ isActive }) =>
                                `${linkBase} ${isActive ? "bg-(--accent-brown) text-white" : "bg-slate-100 hover:bg-slate-200 text-(--accent-brown) "}`
                            }
                        >
                            Create Article
                        </NavLink>

                    </nav>

                    <button
                        onClick={logout}
                        className=" w-full bg-red-600 text-white py-2 px-4 rounded-md font-raleway text-center font-semibold cursor-pointer hover:brightness-90 flex items-center justify-center "
                    >
                        {loggingOut ?
                            <Spinner color="white" />
                            :
                            "Log out"
                        }
                    </button>

                </aside>



                {/* The main content  */}
                <main className="rounded-lg border border-slate-200 bg-white  overflow-y-auto h-full  ">
                    <DashboardProvider>
                        <Outlet />
                    </DashboardProvider>
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;
