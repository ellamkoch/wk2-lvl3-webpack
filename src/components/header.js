// creates a simple header for the app
//@returns {HTMLElement} is the header element to be appended to the page

function createHeader() {
    // heres where the semantics come into place
    const header = document.createElement("header");
    header.className = "app-header";
    // ^ This class attaches SCSS/CSS styling once Webpack processes styles.

    const title = document.createElement("h1");
    title.textContent = "Webpack Bundler Demo";

    const subtitle = document.createElement("p");
    subtitle.textContent = "This small app is bundled with Webpack and uses multiple modules.";

    const subtitle2 = document.createElement("p");
    subtitle2.textContent = "New element created in development";

    // Appends everything into the <header>
    header.appendChild(title);
    header.appendChild(subtitle);
    header.appendChild(subtitle2);

    return header;  // Returns the entire <header> component so index.js can insert it

}
// Exports the function so Webpack can bundle it and index.js can import it.
export default createHeader;

