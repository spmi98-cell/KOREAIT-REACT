import { createBrowserRouter } from 'react-router'
import Main from '../page/Main'
import Board from '../page/Board'
import Member from '../page/Member'
import Login from '../page/Login'
import Join from '../page/Join'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Main />,
    children: [
      { path: 'board', element: <Board /> },
      { path: 'member', element: <Member /> },
    ],
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/join',
    element: <Join />,
  },
])

export default router
