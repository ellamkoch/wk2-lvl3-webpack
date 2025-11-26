//webpack entry file for day 1
//-import js modules (components, utilities)
//-creates basic layout and appends it to the DOM.

// Responsibilities of this file:
// 1. Import components and utility modules
// 2. Import styles (after SCSS loader config is added)
// 3. Build the main layout dynamically using JavaScript
// 4. Append everything to the #root element
// 5. Demonstrate module usage for tree-shaking on Day 2



// Import component modules
import createHeader from "./components/header";
import createFooter from "./components/footer";


// Imports utility functions
import { add } from "./utils/math";
import { toKebabCase } from "./utils/strings.js";

// Import the SCSS styles (Webpack will process this using loaders)
import "./styles.scss";

// Main function that builds the UI and attaches it to the page
function main() {
    const root = document.getElementById("root"); // Reference to the root element defined in index.html

    if (!root) {   // Guard clause to avoid errors if #root isn't found
        return;
    }

    // First, we need to call the individual functions that create our app components

    const appContainer = document.createElement("div");   // Creates the outer container for the entire app
    appContainer.className = "root";

    // Calls the component functions to generate usable DOM nodes
    const header = createHeader();

    // Example area showing how the add() utility works
    const resultParagraph = document.createElement("p");
    resultParagraph.textContent = `Example: add(2, 3) = ${add(2, 8)}`;

    // Demonstration of using the string utility (toKebabCase)
    // This is intentionally used alone so Webpack tree-shaking can remove
    // the other unused string utilities (capitalize, reverse) in production mode.
    const kebabParagraph = document.createElement("p");
    kebabParagraph.textContent = `Kebab case of "Webpack Bundler Demo" is: "${toKebabCase(
    "Webpack Bundler Demo"
  )}"`;


    // Footer component
    const footer = createFooter();

    // Add all child elements to the app container
    appContainer.appendChild(header);
    appContainer.appendChild(resultParagraph);
    appContainer.appendChild(kebabParagraph);
    appContainer.appendChild(footer);

    // Appends the whole app into the root element
    root.appendChild(appContainer);
}

// Executes the main function
main();
