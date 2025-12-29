//webpack entry file for day 1
//-import js modules (components, utilities)
//-creates basic layout and appends it to the DOM.

// Responsibilities of this file:
// 1. Import components and utility modules
// 2. Import styles (after SCSS loader config is added)
// 3. Build the main layout dynamically using JavaScript
// 4. Append everything to the #root element
// 5. Demonstrate module usage for tree-shaking on Day 2 as well as more advanced JS concepts (Day 3)



// Import component modules
import createHeader from "./components/header";
import createFooter from "./components/footer";


// Imports utility functions
import { add, safeDivide, addMany } from "./utils/math";
import * as strings from "./utils/strings";
// import { toKebabCase } from "./utils/strings.js";

// Import the SCSS styles (Webpack will process this using loaders)
import "./styles.scss";

// Main function that builds the UI and attaches it to the page
function main() {
    const root = document.getElementById("root"); // Reference to the root element defined in index.html

    if (!root) {   // Guard clause to avoid errors if #root isn't found
        return;
    }

    // First, we need to call the individual functions that create our app components
    // Creates the main wrapper container for the application UI
    const appContainer = document.createElement("div");   // Creates the outer container for the entire app
    appContainer.className = "root";

    // Calls the component functions to generate usable DOM nodes
    const header = createHeader(); // Create header component

    // Example area showing how the add() utility works
    const resultParagraph = document.createElement("p");
    resultParagraph.textContent = `Example: add(2, 3) = ${add(2, 8)}`;

    // Day 3 features:
    // addMany, optional chaining, nullish coalescing, safeDivide
    // Demonstration: using addMany with spread and reduce
    // Example: using addMany with rest parameters and reduce
    const sumExample = addMany(1, 2, 3, 4, 5);

    // Example: optional chaining and nullish coalescing
    // - optional chaining (?.)
    // - nullish coalescing (??)
    const config = {
        title: "Webpack Bundler Demo",
        theme: {
            accentColor: "#38bdf8"
        }
    };

    // Optional chaining avoids errors if theme or accentColor is missing.
    // Nullish coalescing provides a fallback if the value is null or undefined.
    // Tells the code that if this theme exists, to use the accentColor. If not, just return an undefined
    const accentColor = config.theme?.accentColor ?? "#f97316";

    // Builds a summary paragraph showing:
    // - Result of addMany()
    // - Accent color pulled safely from config using optional chaining (?.)
    // - A fallback accent color using nullish coalescing (??)
    const summaryParagraph = document.createElement("p");
    summaryParagraph.textContent = `addMany(1, 2, 3, 4, 5) = ${sumExample}. Accent color is ${accentColor}.`;

    // Demonstration: safe division utility
    // safeDivide returns null if dividing by zero, so we handle it gracefully
    const divideResult = safeDivide(10, 0);
    const divideParagraph = document.createElement("p");
    divideParagraph.textContent = `safeDivide(10, 0) => ${
      divideResult ?? "null (cannot divide by zero)"
  }`;

    // Demonstration of using the string utility for tree-shaking (toKebabCase)
    // This is intentionally used alone so Webpack tree-shaking can remove the other unused string utilities (capitalize, reverse) in production mode.
    const kebabParagraph = document.createElement("p");
    kebabParagraph.textContent = `Kebab case of "Webpack Bundler Demo" is: "${strings.toKebabCase(
    "Webpack Bundler Demo"
  )}"`;


    // Footer component
    const footer = createFooter();

    // Add all child elements to the app container
    appContainer.appendChild(header);
    appContainer.appendChild(summaryParagraph);
    appContainer.appendChild(divideParagraph);
    appContainer.appendChild(resultParagraph);
    appContainer.appendChild(kebabParagraph);
    appContainer.appendChild(footer);

    // Appends the whole app into the root element
    root.appendChild(appContainer);
}

// Executes the main function
main();
// add to this file from repo
