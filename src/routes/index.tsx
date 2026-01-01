import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "../layouts/Dashboard.layout";
import NotesPage from "../pages/notes.page";
import { RemindersPage } from "../pages/reminders.page";

const route = createBrowserRouter([{
    path: "/",
    Component: DashboardLayout,
    children: [{
        index: true,
        Component: NotesPage
    }, {
        path: "reminders",
        Component: RemindersPage
    }]
}])

export default route;