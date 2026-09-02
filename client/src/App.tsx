import { Redirect, Route, Router, Switch } from "wouter";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

function App() {
  const routerBase =
    typeof window !== "undefined" && window.location.hostname.endsWith(".github.io")
      ? "/fountainhills-guide"
      : "";

  return (
    <Router base={routerBase}>
      <Switch>
        <Route path={"/"} component={Home} />
        <Route component={NotFound} />
      </Switch>
    </Router>
  );
}

export default App;
