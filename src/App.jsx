import { BrowserRouter, Routes, Route, createBrowserRouter, RouterProvider,createRoutesFromElements } from 'react-router-dom';
import Temp from './Temp';
import DashboardLayout from './DashboardLayout';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import NewComponent from './NewComponent';
import LoginSignup from './components/LoginSignup/LoginSignup';
import ForgetPassword from './components/LoginSignup/ForgetPassword';
import { createContext } from 'react';
import { AuthProvider } from './components/Auth/AuthContext';
import CountriesCurrency from './components/masters/CountriesCurrency';
import Home from './Home';
import GetIncome from './components/Income/GetIncome';
import Expenses from './components/Expenses/Expenses';
import Profile from './components/User/Profile';
function App() {
 
  const route = createBrowserRouter([
  {
    path: "/login",
    element: <LoginSignup />,
  },
   {
    path: "/forgetpassword",
    element: <ForgetPassword />,
  },

  {
    path: "/",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: "profile", element: ( <Profile /> ) },
      {index: true, path: "home", element: <Home /> },
      { path: "income", element: ( <GetIncome /> ) },
      { path: "expense", element: ( <Expenses/> ) },
      { path: "temp", element: <Temp /> },
      { path: "newcomponent", element: <NewComponent /> },
      { path: "countriescurrency", element: <CountriesCurrency /> },
    ],
  },
]);
  
  return (
    <AuthProvider>
      <RouterProvider router={route} />
    </AuthProvider>
  )
}

export default App;