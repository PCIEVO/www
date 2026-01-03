import { createBrowserRouter } from "react-router-dom";
import { ROUTES } from "./Routes";
import { AppLayout } from "@app/layout/AppLayout";
import { ErrorPage } from "@app/error/ErrorPage";
import { LandingPage } from "@pages/landing/LandingPage";
import { WarrantyReturnRefundPage } from "@pages/about-us/WarrantyReturnRefundPage";
import { AboutUsPage } from "@pages/about-us/AboutUsPage";
import { FAQPage } from "@pages/about-us/FAQPage";

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <LandingPage />
      }
    ]
  },
  {
    path: ROUTES.RETURNS,
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <WarrantyReturnRefundPage />
      }
    ]
  },
  {
    path: ROUTES.ABOUT,
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <AboutUsPage />
      }
    ]
  },
  {
    path: ROUTES.FAQ,
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <FAQPage />
      }
    ]
  }
]);
