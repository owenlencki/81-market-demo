import { renderToString } from "react-dom/server";
import HomePage from "./pages/HomePage";
import ReviewsPage from "./pages/ReviewsPage";
import { routeFromPath } from "./seo";

export function renderRoute(pathname: string) {
  const route = routeFromPath(pathname);
  return renderToString(route === "reviews" ? <ReviewsPage /> : <HomePage />);
}
