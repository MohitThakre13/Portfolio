import { Outlet } from "react-router"
import Header from "./Header"

function Layout() {
    return (
        <div className="mx-auto max-w-[1200px] px-5 md:px-10">
            <Header/>
            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default Layout