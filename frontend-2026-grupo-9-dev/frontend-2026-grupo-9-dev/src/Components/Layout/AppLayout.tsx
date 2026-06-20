import { Outlet } from 'react-router-dom';
import { NavBar } from '@Components/NavBar/NavBar'
import { useActivityFeed } from '@Hooks/useActivityFeed'

export const AppLayout = () => {
  useActivityFeed()
  return (
    <div>
      <NavBar />
      <Outlet />
    </div>
  )
}