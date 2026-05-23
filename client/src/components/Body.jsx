import Sidebar from "./Sidebar";
import Head from "./Head";
import { Outlet } from "react-router-dom";

const Body = () => {
  return (
    <div>
      <Head />
      <div className="flex overflow-hidden">
        <Sidebar />
        <div className="flex-1 min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Body;
