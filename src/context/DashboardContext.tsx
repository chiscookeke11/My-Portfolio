import React, { createContext, useContext } from "react";
import { DashboardContextvalue } from "../types/types";







const DashboardContext = createContext<DashboardContextvalue | undefined>(undefined)


export function DashboardProvider({ children }: { children: React.ReactNode }) {



    return (
        <DashboardContext.Provider value={""} >
            {children}

        </DashboardContext.Provider>
    )

}


export function UseDashboardContext() {
    const context = useContext(DashboardContext);

    if (!context) {
        throw new Error("UseDashboard must be used within DashboardProvider")
    }
}