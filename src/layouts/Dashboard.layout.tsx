import { RiAddFill, RiCalendarTodoFill, RiFile2Fill, RiHome2Fill, RiUser3Fill } from 'react-icons/ri';
import { NavLink, Outlet } from 'react-router';

export const DashboardLayout = () => {
    return <div className="min-h-screen pt-10 relative">
        <div className="px-5">
            <Outlet />
        </div>
        <div className="fixed bottom-0 w-full bg-[#EEE9FF]">
            <div className="absolute left-[50%] -top-[50%] -translate-x-[50%] translate-y-[5%]">
                <button
                    className="bg-blue-600 p-5 rounded-[100%] relative"
                    onClick={() => { }}>
                    <RiAddFill className="font-extrabold text-white" />
                </button>
            </div>
            <ul className="flex flex-row justify-center items-center">
                <li className="flex-1 p-5 justify-items-center">
                    <NavLink to="/" className="block mx-[50%]">
                        <RiHome2Fill className="font-extrabold text-3xl text-blue-600" />
                    </NavLink>
                </li>
                <li className="flex-1 p-5 justify-items-center">
                    <NavLink to="/reminders" className="block mx-[50%]">
                        <RiCalendarTodoFill className="font-extrabold text-3xl text-blue-600" />
                    </NavLink>
                </li>
                <li className="flex-1 p-5 justify-items-center">
                    <NavLink to="/reminders" className="block mx-[50%]">
                        <RiFile2Fill className="font-extrabold text-3xl text-blue-600" />
                    </NavLink>
                </li>
                <li className="flex-1 p-5 justify-items-center">
                    <NavLink to="/reminders" className="block mx-[50%]">
                        <RiUser3Fill className="font-extrabold text-3xl text-blue-600" />
                    </NavLink>
                </li>
            </ul>
        </div>
    </div >;
}
