import Sidebar from "./Sidebar";
import Header from "./Header";

function Layout({ children }) {

    return (

        <div className="flex min-h-screen bg-slate-100">

            {/* SIDEBAR */}
            <Sidebar />

            {/* MAIN AREA */}
            <div className="flex-1 flex flex-col">

                {/* HEADER */}
                <Header />

                {/* PAGE CONTENT */}
                <main className="flex-1 p-8 overflow-y-auto">

                    {children}

                </main>

            </div>

        </div>
    );
}

export default Layout;