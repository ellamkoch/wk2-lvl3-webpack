// basic webpack configuration for the demo project
//-Entry: src/index.js
//-Output: dist/main.js
//-Mode: development by default (overridden via scripts)
//-devServer: services files from dist and opens browser
//-HtmlWebpackPlugin: uses src/index.html as a template
// - Loaders:
//  *  - SCSS via sass-loader, css-loader and style-loader
//  */

// This file tells Webpack:
// - Where the app starts (entry)
// - Where to output the final bundle (output)
// - How to run the dev server
// - How to process HTML templates
// - How to use plugins/loaders (later)

const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

// @type {import('webpack').Configuration}
module.exports = { // Where Webpack starts bundling
    entry: "./src/index.js", // Main entry point of the application

    // Output config
    output: {
        filename: "main.js", // Final bundled JS file
        path: path.resolve(__dirname, "dist"), // Output directory
        clean: true // cleans the dist folder b4 each build
    },

    //default mode - can be overridden from npm scripts
    mode: "development",

    // dev server config, like live-server, but not as depreciated
    devServer: {
        static: {
            directory: path.resolve(__dirname, "dist")
        },
        compress: true, // Enables gzip compression
        port: 8080, // Local server runs on localhost:8080
        open: true // Automatically opens browser
    },
    // For Day 1 we do not configure loaders yet (only JS bundling).
    module: {
        rules: [
            {
                // Handle .scss files with sass-loader, css-loader, and style-loader
                test: /\.scss$/i,
                use: [
                    "style-loader", // 3. Injects styles into the DOM
                    "css-loader",   // 2. Turns CSS into CommonJS modules
                    "sass-loader"   // 1. Compiles SCSS to CSS
                ]
            },
            {
                // Transpile JS files using Babel (excluding node_modules)
                test: /\.js$/i,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader"
                // Babel options are read from babel.config.json
                }
            }
        ]
    },

    // plugins
    plugins: [
    // Generate an index.html in dist using src/index.html as a template and injects our bundled <script> tag.
        new HtmlWebpackPlugin({
            template: "./src/index.html",
            title: "Webpack Bundler Demo"
        })
    ]
};
