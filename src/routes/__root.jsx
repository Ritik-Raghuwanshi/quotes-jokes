import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import "./rootLayout.css"
const RootLayout = () => (
  <>
    <div className="app-navbar">
      <Link to="/quotes" className="nav-link" activeProps={{ className: "nav-link active navbar-quotes-page "  }}>
        Quotes
      </Link>

      <Link to="/jokes" className="nav-link" activeProps={{ className: "nav-link active" }}>
        Jokes
      </Link>
    </div>

    <div className="app-divider"></div>
    <Outlet />
    <TanStackRouterDevtools />
  </>
)
export const Route = createRootRoute({ component: RootLayout })