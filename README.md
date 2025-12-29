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

## Week 2 – Day 2: SCSS Loader, Folder Structure Updates, and Tree Shaking

Day 2 focused on expanding the Webpack setup from Day 1. The main goals were to wire SCSS into the build process using loaders, introduce additional utility modules to demonstrate tree shaking, and confirm that both development and production builds behave as expected.

### Goal for Day 2

The objectives for today were:

* Install and configure the SCSS loader chain in Webpack
* Import the SCSS file so Webpack can process it
* Add a new strings.js utility file with multiple named exports
* Update index.js to import only one of those functions to demonstrate tree shaking
* Run both the dev server and production build to verify everything is working
* Run linters to ensure the project remains clean and consistent

### What I Did

#### 1. Installed SCSS loader packages

I installed the required loader stack for SCSS:

* `style-loader`
* `css-loader`
* `sass`
* `sass-loader`

These packages allow Webpack to take a `.scss` file, compile it into CSS, turn the CSS into a JavaScript module, and inject the resulting styles into the page.

#### 2. Updated `webpack.config.js` to process `.scss` files

Inside the `module.rules` array, I added a rule for `.scss` files that uses all three loaders in the correct order:

* `sass-loader` compiles SCSS to CSS
* `css-loader` resolves imports and turns CSS into a JavaScript module
* `style-loader` injects the final styles into the DOM

With this rule in place, Webpack can process my SCSS file during both development and production builds.

#### 3. Updated `index.js` to import the SCSS

At the top of `src/index.js`, I added:

import "./styles.scss";

This tells Webpack to run the SCSS file through the loader chain. After this change, the browser correctly displayed the background colors, layout, and component styling defined in `styles.scss`.

#### 4. Added `utils/strings.js` with multiple exports

I created a new file, `src/utils/strings.js`, with three named exports:

* `capitalize(text)`
* `reverse(text)`
* `toKebabCase(text)`

Each function is documented, and only one of them is intended to be used on Day 2.

#### 5. Updated `src/index.js` to import only `toKebabCase`

To demonstrate how tree shaking works, I imported only:

import { toKebabCase } from "./utils/strings.js";

This means Webpack should remove `capitalize` and `reverse` from the final production bundle because they are unused.

I then displayed the kebab-cased version of “Webpack Bundler Demo” to confirm the function was working inside the app.

#### 6. Verified styles and module behavior in the browser

After running `npm run dev`, the browser correctly displayed:

* Header
* Paragraph showing the result of `add(2, 8)`
* Paragraph showing the kebab-case output
* Footer
* All SCSS styles from Day 1

This confirmed that the loader chain and imports were working correctly.

#### 7. Ran the production build to check tree shaking

Running:
npm run build

generated the optimized `dist` folder. Webpack removed the unused exports from the `strings.js` file in the final bundle, which is exactly what tree shaking is supposed to do. Only the code required by the app is included.

#### 8. Ran all linters again

I ran:
npm run lint
All files passed except for the expected “magic number” warning in `index.js`. This warning is intentional and was also present in the instructor’s code, so it is acceptable to leave it as-is for this example.

### What I Learned Today

* How Webpack loaders allow bundling non-JavaScript files
* The order in which loaders must run for SCSS (`sass-loader` → `css-loader` → `style-loader`)
* How to import SCSS directly into JavaScript so Webpack can process it
* How to structure additional utility modules and export multiple functions
* What tree shaking is, and how Webpack removes unused exports during production builds
* How to confirm tree shaking by comparing dev and production output
* How to keep the development workflow clean by running linters regularly

## Week 2 – Day 3: Babel, Modern JavaScript Features, and Updated Webpack Configuration

Day 3 focused on expanding the Webpack setup to support modern JavaScript syntax while still producing browser-compatible output. We also extended our utility modules, updated the main entry file to demonstrate several ES2020+ features, added Babel to transpile modern code, and verified everything through the dev server, production build, and linting.

### Goal for Day 3

The objectives for today were:

* Install and configure Babel so Webpack can transpile modern JavaScript
* Add a Babel configuration file with target browsers
* Update `webpack.config.js` to include the Babel loader
* Expand the math utilities with more examples
* Update `index.js` to demonstrate optional chaining, nullish coalescing, rest parameters, and recursion
* Confirm that the development and production builds work correctly
* Run all linters and make small ESLint adjustments as needed for the growing codebase

### What I Did

#### 1. Installed Babel and set up the configuration file

I installed the required Babel packages:
npm install --save-dev @babel/core babel-loader @babel/preset-env

Then I created a `babel.config.json` file with the preset Ulises gave us. This tells Babel to convert modern JavaScript (optional chaining, nullish coalescing, arrow functions, etc.) into syntax supported by Chrome 80 and Firefox 78. This ensures compatibility without generating overly large bundles.

#### 2. Updated `webpack.config.js` to use Babel

Inside the `module.rules` array, I added a new rule for JavaScript files:
{
test: /\.js$/i,
exclude: /node_modules/,
use: {
loader: "babel-loader"
}
}

Because of this, Webpack now processes `.js` files through Babel before bundling. This allows me to write modern ES2020+ syntax without worrying about browser support.

I kept the SCSS loader chain from Day 2, so both SCSS and JS are now fully integrated into the Webpack build.

#### 3. Expanded `utils/math.js` with additional functions

I updated the math utilities to include more examples of named exports:

* `add(a, b)` – original from Day 1
* `addMany(...values)` – uses rest parameters and `reduce()`
* `safeDivide(numerator, denominator)` – safe fallback using `null`
* `factorial(n)` – recursive example

Each function now has clear comments describing its purpose and behavior.

#### 4. Updated `index.js` to demonstrate modern JavaScript features

I rewrote `src/index.js` to include and demonstrate:

* **Rest parameters** via `addMany(1, 2, 3, 4, 5)`
* **Optional chaining (`?.`)** for safely checking nested object properties
* **Nullish coalescing (`??`)** to provide fallback values only when needed
* **Template literals** for constructing output strings
* **Safe operations** such as `safeDivide(10, 0)`
* **Tree shaking behavior** by importing only `toKebabCase` from `strings.js`

This resulted in several new paragraphs being added to the DOM, all displaying processed utility output. I also included comments throughout the file to explain the new concepts clearly.

#### 5. Adjusted ESLint configuration to support the updated file

Because `index.js` naturally grew longer due to today’s demonstrations, I increased:
"max-statements": 50

This prevents ESLint from flagging the file size during this learning exercise. No other ESLint rules needed changes, as `ecmaVersion: "latest"` already supports all modern syntax used today.

#### 6. Verified both dev and production builds

I ran:
npm run dev

* SCSS loading still worked
* Babel transpilation worked
* The new paragraphs correctly displayed values from the math and string utilities
* No browser errors occurred

Then I ran:
npm run build

and Webpack successfully produced a production-ready bundle. Tree shaking kept only the functions actually used in `index.js`.

#### 7. Ran linters again to confirm a clean workspace

Running:
npm run lint

and confirmed that:

* JavaScript passed linting (with the expected “magic number” warning still present in the example math output)
* SCSS passed linting
* HTML passed linting

Everything matched the instructor’s output.

### What I Learned Today

* How Babel works alongside Webpack to transpile modern JavaScript
* How to configure `babel-loader` to read rules from `babel.config.json`
* How optional chaining (`?.`) prevents runtime errors in nested objects
* How nullish coalescing (`??`) provides safe fallback values
* How rest parameters and `reduce()` work in real code
* How recursion is written and used in utility modules
* How Webpack handles both CSS/SCSS and JavaScript through loader chains
* How small, modular JS files come together cleanly through imports and tree shaking
* How to maintain consistent linting rules as the codebase grows

