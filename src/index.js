//webpack entry file for day 1
//-import js modules (components, utilities)
//-creates basic layout and appends it to the DOM.

// Responsibilities of this file:
// 1. Import components and utility modules
// 2. Create the main layout dynamically using JS
// 3. Append everything into the DOM at the #root element
// 4. Act as the "glue" that connects all your small modules together

//Note: we are not yet importing SCSS here. That file will be wired on day 2 when loaders are introduced.


// Import component modules
import createHeader from "./components/header";
import createFooter from "./components/footer";

// Imports utility functions
import { add } from "./utils/math";

// Main function that builds the UI and attaches it to the page
function main() {
    const root = document.getElementById("root");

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

    // Footer component
    const footer = createFooter();

    // Add all child elements to the app container
    appContainer.appendChild(header);
    appContainer.appendChild(resultParagraph);
    appContainer.appendChild(footer);

    // Appends the whole app into the root element
    root.appendChild(appContainer);
}

// Executes the main function
main();
