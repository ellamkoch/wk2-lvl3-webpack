# wk2-lvl3-webpack

This is the repo for assignments for Week 2 of Level 3 of CodeX.

## Week 2 – Day 1: Webpack Intro, Project Structure, and Components

Today we focused on understanding what a bundler is and why modern JavaScript projects use Webpack. The goal was to build the basic structure of a Webpack-powered project, set up modular JavaScript components, configure the initial Webpack file, and prepare the foundation for the rest of the week.

Goal for Day 1

Set up a working Webpack project that includes:

* a clean src folder structure
* modular JavaScript using components and utilities
* a Webpack configuration file that outputs to the dist folder
* HtmlWebpackPlugin handling script injection
* base config files for ESLint, Stylelint, and HTMLHint
* scripts for development, production builds, and linting
* the SCSS file created, but not wired through loaders yet (that comes on Day 2)

By the end of Day 1, the project should run successfully through npm run dev and display the header, footer, and example math output in the browser.

### What I Did

#### 1. Created the base project structure

I set up the folder layout inside `src/`, including:

* `index.html` with one root element:

  `<main id="root"></main>`
* `index.js` as the Webpack entry file
* `components/header.js` and `components/footer.js`
* `utils/math.js` for a simple `add()` function
* `styles.scss` for all base styles for the app

The components each return a DOM element, which mirrors the idea of small reusable pieces of UI. `index.js` imports and assembles everything.

#### 2. Implemented components and a utility module

I created `createHeader()` and `createFooter()` functions that return fully-formed HTML elements. This demonstrates how to build modular JavaScript code the same way that frameworks like React will expect later.

I also added `add(a, b)` in `math.js` and imported it in `index.js` to show how utility functions work with ES modules.

Example line:
resultParagraph.textContent = `Example: add(2, 8) = ${add(2, 8)}`;
ESLint reports this line as a “magic number” warning, but this is only a demo value and is not important to fix right now.

#### 3. Set up the Webpack configuration

I configured:

* `entry` set to `./src/index.js`
* `output` set to bundle into `dist/main.js` with `clean: true`
* `mode` defaulting to development
* `devServer` serving from `dist` on port 8080 and opening the browser
* HtmlWebpackPlugin pointing to `src/index.html`

This configuration allows Webpack to inject the correct script into the final HTML in `dist` without needing a manual `<script>` tag.

#### 4. Added linters and configuration files

I created and configured the following:

* `eslint.config.cjs` using the new ESLint 9 flat config format
* `stylelint.config.cjs` with the standard SCSS configuration
* `.htmlhintrc` for basic HTML linting rules
* `linters.yml` for GitHub Actions
* `checkEnv.js` and the corresponding `"check:node"` script

I also added all necessary scripts in `package.json` for running the dev server, building the project, running individual linters, running all linters together, and auto-fixing JS and SCSS issues.

All dev dependencies were installed, resulting in a complete `package-lock.json`.

#### 5. Created the base SCSS styles

In `styles.scss` I added:

* SCSS variables for colors
* body styling
* styles for `.app-root` (including width, margin, padding, background color, border radius, and shadow)
* nested header and footer styles

These styles are in place but are not processed by Webpack until loaders are configured on Day 2.

### Running the Linters (Day 1)

After the folder structure and configs were created, I tested each linter.

JavaScript: npm run lint:js
SCSS: npm run lint:scss
HTML: npm run lint:html
Combined linter: npm run lint

The only warning was the expected “magic number” warning in `index.js`, which is acceptable for this demonstration.

### Running the Development Server

After all Day 1 setup was completed, I ran:
npm run dev

Webpack successfully:

* bundled the project
* launched the dev server
* opened the browser to `http://localhost:8080`
* displayed the header, math example output, and footer

This confirmed that the modular JavaScript structure, Webpack configuration, and HtmlWebpackPlugin were all working correctly.

### What I Learned Today

* What Webpack does and why bundlers are important
* How to structure a small project into modular JavaScript files
* How entry and output settings control how the bundle is created
* How HtmlWebpackPlugin injects the script file automatically
* How to write SCSS and prepare it for loader processing
* How to set up scripts and linters for a real development workflow

