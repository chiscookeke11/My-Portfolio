import React, { createContext, useContext, useEffect, useState } from "react";
import { DashboardContextvalue } from "../types/types";
import { User } from "@supabase/supabase-js";
import { supabase } from "../utils/supabase";







const DashboardContext = createContext<DashboardContextvalue | undefined>(undefined)


export function DashboardProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);




    // this function fetches the current user
    useEffect(() => {
        supabase.auth.getUser()
            .then(({ data }) => {
                setUser(data.user)
            })

        const { data: listener } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                setUser(session?.user ?? null)
            }
        )

        return () => {
            listener.subscription.unsubscribe()
        }
    }, [])


    return (
        <DashboardContext.Provider value={{
            user
        }} >
            {children}
        </DashboardContext.Provider>
    )

}


export function UseDashboardContext() {
    const context = useContext(DashboardContext);

    if (!context) {
        throw new Error("UseDashboard must be used within DashboardProvider")
    }


    return context;
}