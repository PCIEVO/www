import { createBrowserRouter } from "react-router-dom";
import { ROUTES } from "./Routes";
import { AppLayout } from "@app/layout/AppLayout";
import { ErrorPage } from "@app/error/ErrorPage";
import { LandingPage } from "@pages/landing/LandingPage";

export const router = createBrowserRouter([
    {
        path: ROUTES.HOME,
        element: <AppLayout />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <LandingPage />,
            },
        ],
    }
]);