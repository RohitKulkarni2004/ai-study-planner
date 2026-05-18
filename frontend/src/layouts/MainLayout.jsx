import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -8 },
};

const MainLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--bg-base)" }}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          <div className="fixed inset-0 pointer-events-none" aria-hidden="true"
            style={{
              background: "radial-gradient(at 20% 20%, rgba(99,102,241,0.04) 0%, transparent 50%), " +
                          "radial-gradient(at 80% 80%, rgba(139,92,246,0.04) 0%, transparent 50%)",
              zIndex: 0,
            }} />
          <div className="relative z-10 p-4 md:p-6">
            <motion.div
              key={window.location.pathname}
              variants={pageVariants}
              initial="initial" animate="animate" exit="exit"
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            >
              <Outlet />
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
