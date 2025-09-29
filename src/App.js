/* eslint-disable no-undef */
import './App.css';
import LoginPage from './Components/LoginPage/LoginPage';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Anomalies from "./Components/Admin/Anomalies/Anomalies"
import DataInsight from "./Components/Admin/DataInsight/DataInsight"
import ChoroplethMap from "./Components/Admin/DataInsight/MapComponent"
import TrendsChart from "./Components/Admin/Trends/Trends"
import Interactivity from "./Components/Admin/Interactivity/Interactivity"
import Emission from "./Components/Admin/Sustainabilty/Emission"
import Main from "./Components/Admin/Interactivity/Main"
import Dashboards from "./Components/Admin/Dashboard/Dashboard"
import MainPage from "./Components/Home/MainPage"
import HomeMainNew from "./Components/HomeMain/HomeMainNew"
import Desktop12 from "./Components/Home/Desktop12"
import SplineScene from "./Components/SplineScene"
import Interactive3DModelDemo from "./Components/Interactive3DModel/Interactive3DModelDemo"
import DuckModel from "./Components/Interactive3DModel/DuckModel"
import AboutUsMain from "./Components/AboutUs/AboutUsMain"
import ContactUsMain from "./Components/ContactUs/ContactUsMain"
import FAQMain from "./Components/FAQ/FAQMain"
import CLAIMFORMPage from "./Components/ClaimForm/CLAIMFORMPage"
import PrivacyPolicy from "./Components/Legal/PrivacyPolicy"
import TermsAndConditions from "./Components/Legal/TermsAndConditions"
import DummyMain from "./Components/Dummy/DummyMain"
import "leaflet/dist/leaflet.css";
// import PdfPage from '../../../PdfPage';

import React from "react";
import ScrollToTop from "./Components/ScrollToTop";
import RootLayout from "./Components/Home/RootLayout";

function App() {
  const router = createBrowserRouter([
    {
      element: <RootLayout />,
      children: [
        { path: '/motor-vehicle-accident-claims', element: <MainPage /> },
        { path: '/', element: <HomeMainNew /> },
        { path: '/duck', element: <DuckModel /> },
        { path: '/about', element: <AboutUsMain /> },
        { path: '/contact', element: <ContactUsMain /> },
        { path: '/FAQ', element: <FAQMain /> },
        { path: '/claim-form', element: <CLAIMFORMPage /> },
        { path: '/privacy-policy', element: <PrivacyPolicy /> },
        { path: '/disclaimer', element: <TermsAndConditions /> },
        { path: '/Lander', element: <DummyMain /> },
        { path: '*', element: <h1>404 - Page Not Found</h1> },
      ]
    }
  ]);

  return (
    <RouterProvider router={router} />
  );
}

export default App;
