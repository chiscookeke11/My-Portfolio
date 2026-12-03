import { supabase } from "../utils/supabase";
import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import { useMobile } from "../hooks/useMobile";
import { UseDashboardContext } from "../context/DashboardContext";
import Spinner from "../components/ui/Spinner";


const linkBase = "block rounded-md px-3 py-2 text-base font-medium font-raleway ";

function AdminLayout() {
    const [loggingOut, setLoggingOut] = useState(false)
    const isMobile = useMobile()
    const { user } = UseDashboardContext()



    // log out function
    const logout = async () => {

        setLoggingOut(true)

        await supabase.auth.signOut();

        setLoggingOut(false)
        window.location.href = "/";
    }



    // AUTHENTICATION WTH GOOGLE SOCIAL LOGIN
    const signInWithGoogle = async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/admin`,
            }
        });

        if (error) {
            console.error("Login error:", error.message);
        }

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

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
                <div className="bg-white border border-slate-200 rounded-lg p-8 text-center max-w-md w-full space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900">
                        Authentication Required
                    </h2>

                    <p className="text-gray-600">
                        You need to be logged in to access the admin dashboard.
                        Please sign in to continue.
                    </p>

                    <button
                        onClick={signInWithGoogle}
                        className="w-fit ml-auto px-4 py-3 bg-black text-white
                    text-sm font-semibold tracking-wide rounded-md cursor-pointer ">
                        Google Signin
                    </button>
                </div>
            </div>
        )
    }


    return (
        <div className="h-screen bg-slate-50 text-slate-900 font-open-sans ">
            <div className="mx-auto grid  gap-6 px-4 py-6 md:grid-cols-[320px_1fr] h-full ">

                {/* The side bar  */}
                <aside className="rounded-lg border border-slate-200 bg-white p-4 h-fit space-y-7 ">
                    <NavLink to={"/"}
                        className="flex items-center gap-3">
                        <p className="text-base  tracking-[0.3px] text-gray-900">
                            {user.user_metadata.name}'s  Portfolio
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
                            to="/admin/createArticle"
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
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;
