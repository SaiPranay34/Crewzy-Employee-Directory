import RouterLayout from "./RouterLayout";
import Dashboard from "./components/dashboard/Dashboard";
import Addnewemployee from "./components/addemployee/Addnewemployee";
import SignIn from "./components/login/SignIn";
import { AuthProvider } from "./context/AuthContext";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

function App() {

  let router = createBrowserRouter([
    {
      path : '',
      element :<RouterLayout />,
      children : [
      {
        path : '/login',
        element : <SignIn />
      },
      {
        path: '/dashboard',
        element : <Dashboard />,
        children :[
          {
            path : 'addemployee',                      
            element : <Addnewemployee />
          }
        ]
      }
    ]
  }
  ])

  return (
    <AuthProvider>                                      
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;