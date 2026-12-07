import { HashRouter } from "react-router";

import { loadFromLocalStorage } from './store/pokedex';

import Router from "./Router"

loadFromLocalStorage();

function App() {
  return (
    <HashRouter>
    <Router />
    </HashRouter>
  )
}

export default App