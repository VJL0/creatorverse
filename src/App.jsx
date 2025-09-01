import { Link, useRoutes } from "react-router";
import ShowCreators from "./pages/ShowCreators";
import ViewCreator from "./pages/ViewCreator";
import AddCreator from "./pages/AddCreator";
import EditCreator from "./pages/EditCreator";

function Layout({ children }) {
  return (
    <div>
      <div className="bg-gray-300">
        <nav className="container">
          <ul>
            <li>
              <strong>Creatorverse</strong>
            </li>
          </ul>
          <ul>
            <li>
              <a href="/" data-link>
                Home
              </a>
            </li>
            <li>
              <a href="/creators/new" data-link>
                Add Creator
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container">{children}</div>
    </div>
  );
}

export default function App() {
  const element = useRoutes([
    {
      path: "/",
      element: (
        <Layout>
          <ShowCreators />
        </Layout>
      ),
    },
    {
      path: "/creators/new",
      element: (
        <Layout>
          <AddCreator />
        </Layout>
      ),
    },
    {
      path: "/creators/:id",
      element: (
        <Layout>
          <ViewCreator />
        </Layout>
      ),
    },
    {
      path: "/creators/:id/edit",
      element: (
        <Layout>
          <EditCreator />
        </Layout>
      ),
    },
    {
      path: "*",
      element: (
        <Layout>
          <div className="container">
            <h3>Not Found</h3>
            <Link to="/">Go Home</Link>
          </div>
        </Layout>
      ),
    },
  ]);
  return element;
}
