// (1): Import the "library" React:
import { StrictMode } from "react";

// (2): React’s library to talk to web browsers (React DOM)
import { createRoot } from "react-dom/client";

// (3): Import the CSS with the styles:
import "./styles.css";

// (4): Import the one and only component:
import App from "./App";

// (5): Get the HTML DOM element with id="root":
const html_element_root = document.getElementById("root")

// (6): Use the React function to inject React into the DOM:
const root = createRoot(html_element_root);

// (7): Render stuff, I guess (with strict mode):
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);