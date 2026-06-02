import { createBrowserRouter } from 'react-router';
import Logout from '../layout/logout/Logout';
import Home from '../pages/Home/Home';
import Error404 from '../pages/Error404/Error404';


const Router = createBrowserRouter([
    {
        path:'/',
        element: <Logout></Logout>,
        children: [
            {
                path: '/',
                element: <Home></Home>,
            }
        ]
    },
    {
        path: '*',
        element: <Error404></Error404>,
    }
])


export default Router;