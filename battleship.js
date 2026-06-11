/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css"
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
(module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* /* body {
    width: 1920px;
    height: 920px;
    background-color: cornsilk;
    margin: 0;
}

.content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    height: 920px;
    width: 1920px;
}

.grid1 {
    display: flex;
    grid-column: 1/2;
   /*  border: 3px solid firebrick; */
   /* gap: 30px;
}

.grid2 {
    grid-column: 2/3;
    /* border: 3px solid black; 
}
.grid3 {
    grid-column: 2/3;
    
    /* border: 3px solid black; 
}
.grid4 {
    grid-column: 1/2;
    /* border: 3px solid firebrick; 
}

.hidden {
    display: none;
}

#start {
   
    margin-top: 140px; 
    height: 60px;
    width: 150px;
    font-size: 25px;
}

#rotate {
      margin-top: 300px;
    
    height: 60px;
    width: 150px;
    font-size: 25px;
}

.buttons {
    display: flex;
    height: 700px ;
    flex-direction: column;
}

.box1 {
    display: flex;
    flex-wrap: wrap;
    height: 700px;
    width: 700px;
    border: 1px solid blue;
    margin-top: 120px;
    margin-left: 100px;
}


.box2 {
     
    display: flex;
    flex-wrap: wrap;
    height: 700px;
    width: 700px;
    border: 1px solid purple;
    margin-top: 120px;
    margin-left: 100px;
}

.box4 {
    display: flex;
    flex-wrap: wrap;
    height: 700px;
    width: 700px;
    border: 1px solid blue;
    margin-top: 120px;
    margin-left: 100px;
}

.square_collection1 {
    display: flex;
    box-sizing: border-box;
    margin: 0;
    padding: 0;
   
    align-items: center;
    justify-content: center;
    font-weight: bolder;
    font-size: 30px;

}

.square_collection2 {
    display: flex;
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    align-items: center;
    justify-content: center;
    font-weight: bolder;
    font-size: 30px;

}

.ship_holder {
    display: flex;
    flex-direction: column;
    gap: 50px;
    height: 870px;
    width: 700px;
    margin-top: 20px;
    margin-left: 50px; 
    border: 2px solid black;
}

.ship1 {
    display: flex;
    flex-direction: row;
    width: 240px;
    height: 60px;
    border: 1px solid blue;
    margin-left: 30px;
    margin-top: 30px;
}

.ship1 > div {
    /* height: 87.5px;
    width: 87.5px; 
    flex: 1;
    border: 1px solid black;
}

.ship2 {
    display: flex;
    width: 180px;
    height: 60px;
    border: 1px solid blue;
    margin-left: 30px;
   /* margin-top: 30px; 
}

.ship2 > div {
    flex: 1;
    border: 1px solid black;
}

.ship3 {
    display: flex;
    
    width: 120px;
    height: 60px;
    border: 1px solid blue;
    margin-left: 30px;
    /* margin-top: 30px; 
}

.ship3 > div {
    flex: 1;
    border: 1px solid black;
}

/* --- 1. COLOR PALETTE (Change these to tweak the whole game!) --- */
:root {
    --bg-deep-water: #0f172a;
    --bg-panel: #1e293b;
    --grid-line: #334155;
    --ship-color: #64748b;
    --button-main: #3b82f6;
    --button-hover: #60a5fa;
    --text-light: #f8fafc;
}

/* --- 2. MAIN LAYOUT (Dimensions untouched) --- */
body {
    width: 1920px;
    height: 920px;
    background-color: var(--bg-deep-water); /* Swapped cornsilk for deep blue */
    color: var(--text-light);
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    margin: 0;
}

.content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    height: 920px;
    width: 1920px;
}

.grid1 {
    display: flex;
    grid-column: 1/2;
    gap: 30px;
}

.grid2, .grid3 {
    grid-column: 2/3;
}

.grid4 {
    grid-column: 1/2;
}

.hidden {
    display: none;
}

/* --- 3. MODERN BUTTONS --- */
.buttons {
    display: flex;
    height: 700px;
    flex-direction: column;
}

#start, #rotate {
    height: 60px;
    width: 150px;
    font-size: 20px; /* Scaled down slightly to fit the bold font */
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: white;
    background-color: var(--button-main);
    border: none;
    border-radius: 8px; /* Rounded corners */
    box-shadow: 0 6px 0 #2563eb, 0 10px 15px rgba(0,0,0,0.3); /* 3D pop effect */
    cursor: pointer;
    transition: all 0.1s ease;
}

#start {
    margin-top: 140px; 
}

#rotate {
    margin-top: 300px;
}

#start:hover, #rotate:hover {
    background-color: var(--button-hover);
}

/* Press animation */
#start:active, #rotate:active {
    transform: translateY(6px);
    box-shadow: 0 0 0 #2563eb, 0 4px 6px rgba(0,0,0,0.3);
}

/* --- 4. RADAR BOARDS --- */
.box1, .box2, .box4 {
    display: flex;
    flex-wrap: wrap;
    height: 700px;
    width: 700px;
    background-color: var(--bg-panel); /* Dark panel background */
    border: 3px solid var(--grid-line);
    border-radius: 6px;
    box-shadow: 0 15px 25px rgba(0,0,0,0.5); /* Drops a heavy shadow behind the boards */
    margin-top: 120px;
    margin-left: 100px;
    overflow: hidden; /* Keeps the squares from poking outside the rounded corners */
}

/* Turn the enemy board into a target area */
.box2 {
    cursor: crosshair;
}

/* --- 5. GRID SQUARES --- */
.square_collection1, .square_collection2 {
    display: flex;
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    align-items: center;
    justify-content: center;
    font-weight: bolder;
    font-size: 30px;
    border: 1px solid var(--grid-line); /* Soft grid lines */
    transition: background-color 0.2s ease, transform 0.1s ease;
}

/* Add a hover effect ONLY to the enemy board squares so it feels interactive */
.square_collection2:hover {
    background-color: rgba(255, 255, 255, 0.1);
}

.square_collection2:active {
    transform: scale(0.95); /* Tiny click indent */
}

/* --- 6. THE FLEET --- */
.ship_holder {
    display: flex;
    flex-direction: column;
    gap: 50px;
    height: 870px;
    width: 700px;
    margin-top: 20px;
    margin-left: 50px; 
    /* Removed the black border for a cleaner look */
}

/* Grouped ship base styles */
.ship1, .ship2, .ship3 {
    display: flex;
    background-color: var(--ship-color);
    border-radius: 30px; /* Turns them into rounded pill-shapes */
    box-shadow: inset 0 -4px 6px rgba(0,0,0,0.3), 0 5px 10px rgba(0,0,0,0.4); /* 3D lighting */
    cursor: grab;
    transition: transform 0.2s ease;
    /* Borders removed to rely on shadows instead */
}

.ship1 { width: 240px; height: 60px; margin-left: 30px; margin-top: 30px; }
.ship2 { width: 180px; height: 60px; margin-left: 30px; }
.ship3 { width: 120px; height: 60px; margin-left: 30px; }

/* The individual blocks inside the ships */
.ship1 > div, .ship2 > div, .ship3 > div {
    flex: 1;
    border-right: 2px solid rgba(0,0,0,0.2); /* Subtle divider between ship sections */
}

/* Removes the divider on the very last block of each ship */
.ship1 > div:last-child, .ship2 > div:last-child, .ship3 > div:last-child {
    border-right: none; 
}

.ship1:active, .ship2:active, .ship3:active {
    cursor: grabbing;
}

.victory-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(15, 23, 42, 0.85); /* Matches your dark sea theme */
  backdrop-filter: blur(4px); /* Blurs the game board behind it */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000; /* Ensures it sits on top of absolutely everything */
  animation: fadeIn 0.5s ease-out;
}

/* The actual pop-up box */
.victory-modal {
  background-color: var(--bg-panel);
  border: 3px solid var(--button-main);
  border-radius: 12px;
  padding: 60px 100px;
  text-align: center;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5), 0 0 40px rgba(59, 130, 246, 0.3); /* Creates a glowing effect */
  animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); /* A bouncy pop-in effect */
}

.victory-modal h1 {
  font-size: 3rem;
  color: #fbbf24; /* A victory gold color */
  margin: 0 0 10px 0;
  text-transform: uppercase;
  letter-spacing: 4px;
  text-shadow: 0 4px 10px rgba(251, 191, 36, 0.3);
}

.victory-modal h2 {
  font-size: 2rem;
  color: var(--text-light);
  margin: 0 0 40px 0;
  font-weight: 400;
}

.restart-btn {
  /* Inherits from your other buttons, but made a bit larger */
  font-size: 1.5rem;
  padding: 15px 40px;
  background-color: var(--button-main);
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 6px 0 #2563eb;
  transition: all 0.1s ease;
}

.restart-btn:hover {
  background-color: var(--button-hover);
}

.restart-btn:active {
  transform: translateY(6px);
  box-shadow: 0 0 0 #2563eb;
}
  `, "",{"version":3,"sources":["webpack://./src/style.css"],"names":[],"mappings":"AAAA;;;;;;;;;;;;;;;;;qCAiBqC;GAClC;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;qEA6JkE;AACrE;IACI,wBAAwB;IACxB,mBAAmB;IACnB,oBAAoB;IACpB,qBAAqB;IACrB,sBAAsB;IACtB,uBAAuB;IACvB,qBAAqB;AACzB;;AAEA,kDAAkD;AAClD;IACI,aAAa;IACb,aAAa;IACb,sCAAsC,EAAE,mCAAmC;IAC3E,wBAAwB;IACxB,4DAA4D;IAC5D,SAAS;AACb;;AAEA;IACI,aAAa;IACb,8BAA8B;IAC9B,aAAa;IACb,aAAa;AACjB;;AAEA;IACI,aAAa;IACb,gBAAgB;IAChB,SAAS;AACb;;AAEA;IACI,gBAAgB;AACpB;;AAEA;IACI,gBAAgB;AACpB;;AAEA;IACI,aAAa;AACjB;;AAEA,8BAA8B;AAC9B;IACI,aAAa;IACb,aAAa;IACb,sBAAsB;AAC1B;;AAEA;IACI,YAAY;IACZ,YAAY;IACZ,eAAe,EAAE,8CAA8C;IAC/D,iBAAiB;IACjB,yBAAyB;IACzB,mBAAmB;IACnB,YAAY;IACZ,oCAAoC;IACpC,YAAY;IACZ,kBAAkB,EAAE,oBAAoB;IACxC,wDAAwD,EAAE,kBAAkB;IAC5E,eAAe;IACf,yBAAyB;AAC7B;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,qCAAqC;AACzC;;AAEA,oBAAoB;AACpB;IACI,0BAA0B;IAC1B,oDAAoD;AACxD;;AAEA,4BAA4B;AAC5B;IACI,aAAa;IACb,eAAe;IACf,aAAa;IACb,YAAY;IACZ,iCAAiC,EAAE,0BAA0B;IAC7D,kCAAkC;IAClC,kBAAkB;IAClB,uCAAuC,EAAE,2CAA2C;IACpF,iBAAiB;IACjB,kBAAkB;IAClB,gBAAgB,EAAE,8DAA8D;AACpF;;AAEA,4CAA4C;AAC5C;IACI,iBAAiB;AACrB;;AAEA,4BAA4B;AAC5B;IACI,aAAa;IACb,sBAAsB;IACtB,SAAS;IACT,UAAU;IACV,mBAAmB;IACnB,uBAAuB;IACvB,mBAAmB;IACnB,eAAe;IACf,kCAAkC,EAAE,oBAAoB;IACxD,2DAA2D;AAC/D;;AAEA,+EAA+E;AAC/E;IACI,0CAA0C;AAC9C;;AAEA;IACI,sBAAsB,EAAE,sBAAsB;AAClD;;AAEA,yBAAyB;AACzB;IACI,aAAa;IACb,sBAAsB;IACtB,SAAS;IACT,aAAa;IACb,YAAY;IACZ,gBAAgB;IAChB,iBAAiB;IACjB,gDAAgD;AACpD;;AAEA,6BAA6B;AAC7B;IACI,aAAa;IACb,mCAAmC;IACnC,mBAAmB,EAAE,wCAAwC;IAC7D,wEAAwE,EAAE,gBAAgB;IAC1F,YAAY;IACZ,+BAA+B;IAC/B,+CAA+C;AACnD;;AAEA,SAAS,YAAY,EAAE,YAAY,EAAE,iBAAiB,EAAE,gBAAgB,EAAE;AAC1E,SAAS,YAAY,EAAE,YAAY,EAAE,iBAAiB,EAAE;AACxD,SAAS,YAAY,EAAE,YAAY,EAAE,iBAAiB,EAAE;;AAExD,2CAA2C;AAC3C;IACI,OAAO;IACP,uCAAuC,EAAE,yCAAyC;AACtF;;AAEA,4DAA4D;AAC5D;IACI,kBAAkB;AACtB;;AAEA;IACI,gBAAgB;AACpB;;AAEA;EACE,eAAe;EACf,MAAM;EACN,OAAO;EACP,YAAY;EACZ,aAAa;EACb,wCAAwC,EAAE,gCAAgC;EAC1E,0BAA0B,EAAE,mCAAmC;EAC/D,aAAa;EACb,uBAAuB;EACvB,mBAAmB;EACnB,aAAa,EAAE,oDAAoD;EACnE,+BAA+B;AACjC;;AAEA,0BAA0B;AAC1B;EACE,iCAAiC;EACjC,oCAAoC;EACpC,mBAAmB;EACnB,mBAAmB;EACnB,kBAAkB;EAClB,4EAA4E,EAAE,6BAA6B;EAC3G,6DAA6D,EAAE,2BAA2B;AAC5F;;AAEA;EACE,eAAe;EACf,cAAc,EAAE,yBAAyB;EACzC,kBAAkB;EAClB,yBAAyB;EACzB,mBAAmB;EACnB,+CAA+C;AACjD;;AAEA;EACE,eAAe;EACf,wBAAwB;EACxB,kBAAkB;EAClB,gBAAgB;AAClB;;AAEA;EACE,4DAA4D;EAC5D,iBAAiB;EACjB,kBAAkB;EAClB,oCAAoC;EACpC,YAAY;EACZ,YAAY;EACZ,kBAAkB;EAClB,iBAAiB;EACjB,eAAe;EACf,2BAA2B;EAC3B,yBAAyB;AAC3B;;AAEA;EACE,qCAAqC;AACvC;;AAEA;EACE,0BAA0B;EAC1B,yBAAyB;AAC3B","sourcesContent":["/* /* body {\n    width: 1920px;\n    height: 920px;\n    background-color: cornsilk;\n    margin: 0;\n}\n\n.content {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    height: 920px;\n    width: 1920px;\n}\n\n.grid1 {\n    display: flex;\n    grid-column: 1/2;\n   /*  border: 3px solid firebrick; */\n   /* gap: 30px;\n}\n\n.grid2 {\n    grid-column: 2/3;\n    /* border: 3px solid black; \n}\n.grid3 {\n    grid-column: 2/3;\n    \n    /* border: 3px solid black; \n}\n.grid4 {\n    grid-column: 1/2;\n    /* border: 3px solid firebrick; \n}\n\n.hidden {\n    display: none;\n}\n\n#start {\n   \n    margin-top: 140px; \n    height: 60px;\n    width: 150px;\n    font-size: 25px;\n}\n\n#rotate {\n      margin-top: 300px;\n    \n    height: 60px;\n    width: 150px;\n    font-size: 25px;\n}\n\n.buttons {\n    display: flex;\n    height: 700px ;\n    flex-direction: column;\n}\n\n.box1 {\n    display: flex;\n    flex-wrap: wrap;\n    height: 700px;\n    width: 700px;\n    border: 1px solid blue;\n    margin-top: 120px;\n    margin-left: 100px;\n}\n\n\n.box2 {\n     \n    display: flex;\n    flex-wrap: wrap;\n    height: 700px;\n    width: 700px;\n    border: 1px solid purple;\n    margin-top: 120px;\n    margin-left: 100px;\n}\n\n.box4 {\n    display: flex;\n    flex-wrap: wrap;\n    height: 700px;\n    width: 700px;\n    border: 1px solid blue;\n    margin-top: 120px;\n    margin-left: 100px;\n}\n\n.square_collection1 {\n    display: flex;\n    box-sizing: border-box;\n    margin: 0;\n    padding: 0;\n   \n    align-items: center;\n    justify-content: center;\n    font-weight: bolder;\n    font-size: 30px;\n\n}\n\n.square_collection2 {\n    display: flex;\n    box-sizing: border-box;\n    margin: 0;\n    padding: 0;\n    align-items: center;\n    justify-content: center;\n    font-weight: bolder;\n    font-size: 30px;\n\n}\n\n.ship_holder {\n    display: flex;\n    flex-direction: column;\n    gap: 50px;\n    height: 870px;\n    width: 700px;\n    margin-top: 20px;\n    margin-left: 50px; \n    border: 2px solid black;\n}\n\n.ship1 {\n    display: flex;\n    flex-direction: row;\n    width: 240px;\n    height: 60px;\n    border: 1px solid blue;\n    margin-left: 30px;\n    margin-top: 30px;\n}\n\n.ship1 > div {\n    /* height: 87.5px;\n    width: 87.5px; \n    flex: 1;\n    border: 1px solid black;\n}\n\n.ship2 {\n    display: flex;\n    width: 180px;\n    height: 60px;\n    border: 1px solid blue;\n    margin-left: 30px;\n   /* margin-top: 30px; \n}\n\n.ship2 > div {\n    flex: 1;\n    border: 1px solid black;\n}\n\n.ship3 {\n    display: flex;\n    \n    width: 120px;\n    height: 60px;\n    border: 1px solid blue;\n    margin-left: 30px;\n    /* margin-top: 30px; \n}\n\n.ship3 > div {\n    flex: 1;\n    border: 1px solid black;\n}\n\n/* --- 1. COLOR PALETTE (Change these to tweak the whole game!) --- */\n:root {\n    --bg-deep-water: #0f172a;\n    --bg-panel: #1e293b;\n    --grid-line: #334155;\n    --ship-color: #64748b;\n    --button-main: #3b82f6;\n    --button-hover: #60a5fa;\n    --text-light: #f8fafc;\n}\n\n/* --- 2. MAIN LAYOUT (Dimensions untouched) --- */\nbody {\n    width: 1920px;\n    height: 920px;\n    background-color: var(--bg-deep-water); /* Swapped cornsilk for deep blue */\n    color: var(--text-light);\n    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n    margin: 0;\n}\n\n.content {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    height: 920px;\n    width: 1920px;\n}\n\n.grid1 {\n    display: flex;\n    grid-column: 1/2;\n    gap: 30px;\n}\n\n.grid2, .grid3 {\n    grid-column: 2/3;\n}\n\n.grid4 {\n    grid-column: 1/2;\n}\n\n.hidden {\n    display: none;\n}\n\n/* --- 3. MODERN BUTTONS --- */\n.buttons {\n    display: flex;\n    height: 700px;\n    flex-direction: column;\n}\n\n#start, #rotate {\n    height: 60px;\n    width: 150px;\n    font-size: 20px; /* Scaled down slightly to fit the bold font */\n    font-weight: bold;\n    text-transform: uppercase;\n    letter-spacing: 1px;\n    color: white;\n    background-color: var(--button-main);\n    border: none;\n    border-radius: 8px; /* Rounded corners */\n    box-shadow: 0 6px 0 #2563eb, 0 10px 15px rgba(0,0,0,0.3); /* 3D pop effect */\n    cursor: pointer;\n    transition: all 0.1s ease;\n}\n\n#start {\n    margin-top: 140px; \n}\n\n#rotate {\n    margin-top: 300px;\n}\n\n#start:hover, #rotate:hover {\n    background-color: var(--button-hover);\n}\n\n/* Press animation */\n#start:active, #rotate:active {\n    transform: translateY(6px);\n    box-shadow: 0 0 0 #2563eb, 0 4px 6px rgba(0,0,0,0.3);\n}\n\n/* --- 4. RADAR BOARDS --- */\n.box1, .box2, .box4 {\n    display: flex;\n    flex-wrap: wrap;\n    height: 700px;\n    width: 700px;\n    background-color: var(--bg-panel); /* Dark panel background */\n    border: 3px solid var(--grid-line);\n    border-radius: 6px;\n    box-shadow: 0 15px 25px rgba(0,0,0,0.5); /* Drops a heavy shadow behind the boards */\n    margin-top: 120px;\n    margin-left: 100px;\n    overflow: hidden; /* Keeps the squares from poking outside the rounded corners */\n}\n\n/* Turn the enemy board into a target area */\n.box2 {\n    cursor: crosshair;\n}\n\n/* --- 5. GRID SQUARES --- */\n.square_collection1, .square_collection2 {\n    display: flex;\n    box-sizing: border-box;\n    margin: 0;\n    padding: 0;\n    align-items: center;\n    justify-content: center;\n    font-weight: bolder;\n    font-size: 30px;\n    border: 1px solid var(--grid-line); /* Soft grid lines */\n    transition: background-color 0.2s ease, transform 0.1s ease;\n}\n\n/* Add a hover effect ONLY to the enemy board squares so it feels interactive */\n.square_collection2:hover {\n    background-color: rgba(255, 255, 255, 0.1);\n}\n\n.square_collection2:active {\n    transform: scale(0.95); /* Tiny click indent */\n}\n\n/* --- 6. THE FLEET --- */\n.ship_holder {\n    display: flex;\n    flex-direction: column;\n    gap: 50px;\n    height: 870px;\n    width: 700px;\n    margin-top: 20px;\n    margin-left: 50px; \n    /* Removed the black border for a cleaner look */\n}\n\n/* Grouped ship base styles */\n.ship1, .ship2, .ship3 {\n    display: flex;\n    background-color: var(--ship-color);\n    border-radius: 30px; /* Turns them into rounded pill-shapes */\n    box-shadow: inset 0 -4px 6px rgba(0,0,0,0.3), 0 5px 10px rgba(0,0,0,0.4); /* 3D lighting */\n    cursor: grab;\n    transition: transform 0.2s ease;\n    /* Borders removed to rely on shadows instead */\n}\n\n.ship1 { width: 240px; height: 60px; margin-left: 30px; margin-top: 30px; }\n.ship2 { width: 180px; height: 60px; margin-left: 30px; }\n.ship3 { width: 120px; height: 60px; margin-left: 30px; }\n\n/* The individual blocks inside the ships */\n.ship1 > div, .ship2 > div, .ship3 > div {\n    flex: 1;\n    border-right: 2px solid rgba(0,0,0,0.2); /* Subtle divider between ship sections */\n}\n\n/* Removes the divider on the very last block of each ship */\n.ship1 > div:last-child, .ship2 > div:last-child, .ship3 > div:last-child {\n    border-right: none; \n}\n\n.ship1:active, .ship2:active, .ship3:active {\n    cursor: grabbing;\n}\n\n.victory-overlay {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background-color: rgba(15, 23, 42, 0.85); /* Matches your dark sea theme */\n  backdrop-filter: blur(4px); /* Blurs the game board behind it */\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  z-index: 1000; /* Ensures it sits on top of absolutely everything */\n  animation: fadeIn 0.5s ease-out;\n}\n\n/* The actual pop-up box */\n.victory-modal {\n  background-color: var(--bg-panel);\n  border: 3px solid var(--button-main);\n  border-radius: 12px;\n  padding: 60px 100px;\n  text-align: center;\n  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5), 0 0 40px rgba(59, 130, 246, 0.3); /* Creates a glowing effect */\n  animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); /* A bouncy pop-in effect */\n}\n\n.victory-modal h1 {\n  font-size: 3rem;\n  color: #fbbf24; /* A victory gold color */\n  margin: 0 0 10px 0;\n  text-transform: uppercase;\n  letter-spacing: 4px;\n  text-shadow: 0 4px 10px rgba(251, 191, 36, 0.3);\n}\n\n.victory-modal h2 {\n  font-size: 2rem;\n  color: var(--text-light);\n  margin: 0 0 40px 0;\n  font-weight: 400;\n}\n\n.restart-btn {\n  /* Inherits from your other buttons, but made a bit larger */\n  font-size: 1.5rem;\n  padding: 15px 40px;\n  background-color: var(--button-main);\n  color: white;\n  border: none;\n  border-radius: 8px;\n  font-weight: bold;\n  cursor: pointer;\n  box-shadow: 0 6px 0 #2563eb;\n  transition: all 0.1s ease;\n}\n\n.restart-btn:hover {\n  background-color: var(--button-hover);\n}\n\n.restart-btn:active {\n  transform: translateY(6px);\n  box-shadow: 0 0 0 #2563eb;\n}\n  "],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {



/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/sourceMaps.js"
/*!************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/sourceMaps.js ***!
  \************************************************************/
(module) {



module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\n");
  }
  return [content].join("\n");
};

/***/ },

/***/ "./src/style.css"
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ "./node_modules/css-loader/dist/cjs.js!./src/style.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {



var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {



var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {



/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {



/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {



/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {



/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ },

/***/ "./src/main.js"
/*!*********************!*\
  !*** ./src/main.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Gameboard: () => (/* binding */ Gameboard),
/* harmony export */   Ship: () => (/* binding */ Ship)
/* harmony export */ });
class Ship {
  constructor(length_ship, num_hit, if_sunk /*uuid1*/) {
    this.length_ship = length_ship;
    this.num_hit = num_hit;
    this.num_hit = 0;
    this.if_sunk = if_sunk;
    this.if_sunk = false;
    //this.uuid1 = uuid1;
  }

  hit(/*id*/) {
    /*  for (let i = 0; i < Ship.ships.length; i++) {
            if (Ship.ships[i].uuid1 = id) {
                Ship.ships[i].num_hit +=1;
            }
        } */
    this.num_hit += 1;
  }
  is_sunk(/*id*/) {
    /*  for (let i = 0; i < Ship.ships.leng for (let i = 0; i < Ship.ships.length;i++) {
            if (Ship.ships[i].uuid1 = id) {
                if (Ship.ships[i].num_hit == Ship.ships[i].length_ship) {
                    Ship.ships[i].if_sunk = true;
                }
            }
        }th;i++) {
            if (Ship.ships[i].uuid1 = id) {
                if (Ship.ships[i].num_hit == Ship.ships[i].length_ship) {
                    Ship.ships[i].if_sunk = true;
                }
            }
        } */
    if (this.num_hit == this.length_ship) {
      this.if_sunk = true;
    } else {
      this.if_sunk = false;
    }
  }
}

class Gameboard {
  constructor(size) {
    this.size = size;
    let board1 = [];
    for (let i = 0; i < size; i++) {
      board1[i] = [];
      for (let j = 0; j < size; j++) {
        board1[i][j] = "";
      }
    }
    this.grid = board1;
    this.all_sink = 0;
    this.ships = [];
  }
  //static ships = [];
  /*  static new_ship = {
    which_ship: [],
    xcor: 0,
    ycor: 0,
    way: "",
    occupied_positions: [],
  }; */
  place(length, xpos, ypos, direction) {
    //  console.log(this.grid);

    /* 
    Gameboard.ships.push({
      ship,
      xpos,
      ypos,
      direction,
    });
    console.log(Gameboard.ships); */

    this.tempgrid = JSON.parse(JSON.stringify(this.grid));
    // this.tempgrid = structuredClone(this.grid);
    //this.tempgrid[xpos][ypos] = "X";
    //this.tempgrid = _.cloneDeep(this.grid);

    if (direction == "left") {
      let new_ypos = ypos;
      let state = false;
      for (let i = 0; i < length; i++) {
        if (new_ypos >= 0) {
          if (this.tempgrid[xpos][new_ypos] != "H") {
            this.tempgrid[xpos][new_ypos] = "H";
            state = true;
            new_ypos = new_ypos - 1;
          } else {
            state = false;
            break;
          }
        } else {
          state = false;
          break;
        }
      }
      if (state === true) {
        const occupied = [];
        let new_ypos = ypos;
        this.grid = this.tempgrid;
        for (let k = 0; k < length; k++) {
          occupied.push([xpos, new_ypos]);
          new_ypos -= 1;
        }
        const ship = new Ship(length, 0, 0);

        let blank = {
          which_ship: ship,
          xcor: xpos,
          ycor: ypos,
          way: direction,
          occupied_positions: occupied,
        };
        //Object.assign(Gameboard.new_ship, blank);
        this.ships.push(blank);
        return true;
        // console.log(Gameboard.ships[0].which_ship);
      }
    }
    if (direction == "right") {
      //let new_ypos = ypos + 1;
      let new_ypos = ypos;
      /*  console.log(ypos);
      console.log(new_ypos);
      console.log(length);
      console.log(this.tempgrid); */
      let state = false;
      for (let i = 0; i < length; i++) {
        if (new_ypos <= this.size - 1) {
          /* console.log(xpos);
          console.log(new_ypos);
          console.log(this.tempgrid[xpos][new_ypos]); */
          if (this.tempgrid[xpos][new_ypos] != "H") {
            this.tempgrid[xpos][new_ypos] = "H";
            state = true;
            new_ypos += 1;
          } else {
            state = false;
            break;
          }
        } else {
          state = false;
          break;
        }
      }
      if (state === true) {
        this.grid = this.tempgrid;
        const occupied = [];
        let new_ypos = ypos;

        for (let k = 0; k < length; k++) {
          occupied.push([xpos, new_ypos]);
          new_ypos += 1;
          //console.log(occupied);
        }
        const ship = new Ship(length, 0, 0);
        let blank = {
          which_ship: ship,
          xcor: xpos,
          ycor: ypos,
          way: direction,
          occupied_positions: occupied,
        };
        //Object.assign(Gameboard.new_ship, blank);
        this.ships.push(blank);
        return true;
      }
    }
    if (direction == "up") {
      let new_xpos = xpos;
      let state = false;
      for (let i = 0; i < length; i++) {
        if (new_xpos >= 0) {
          if (this.tempgrid[new_xpos][ypos] != "H") {
            this.tempgrid[new_xpos][ypos] = "H";
            state = true;
            new_xpos -= 1;
          } else {
            state = false;
            break;
          }
        } else {
          state = false;
          break;
        }
      }
      if (state == true) {
        this.grid = this.tempgrid;
        const occupied = [];
        let new_xpos = xpos;

        for (let k = 0; k < length; k++) {
          occupied.push([new_xpos, ypos]);
          new_xpos -= 1;
        }
        const ship = new Ship(length, 0, 0);
        let blank = {
          which_ship: ship,
          xcor: xpos,
          ycor: ypos,
          way: direction,
          occupied_positions: occupied,
        };
        //Object.assign(Gameboard.new_ship, blank);
        this.ships.push(blank);
        return true;
      }
    }
    if (direction == "down") {
      let new_xpos = xpos;
      let state = false;
      for (let i = 0; i < length; i++) {
        if (new_xpos <= this.size - 1) {
          if (this.tempgrid[new_xpos][ypos] != "H") {
            this.tempgrid[new_xpos][ypos] = "H";
            state = true;
            new_xpos += 1;
          } else {
            state = false;
            break;
          }
        } else {
          state = false;
          break;
        }
      }
      if (state == true) {
        this.grid = this.tempgrid;
        const occupied = [];
        let new_xpos = xpos;

        for (let k = 0; k < length; k++) {
          occupied.push([new_xpos, ypos]);
          new_xpos += 1;
        }
        const ship = new Ship(length, 0, 0);
        let blank = {
          which_ship: ship,
          xcor: xpos,
          ycor: ypos,
          way: direction,
          occupied_positions: occupied,
        };
        //Object.assign(Gameboard.new_ship, blank);
        this.ships.push(blank);
        return true;
      }
    }
    //console.log(this.grid);
  }
  temp_place(length, xpos, ypos, direction) {
   

    this.another_tempgrid = JSON.parse(JSON.stringify(this.grid));
    

    if (direction == "left") {
      let new_ypos = ypos;
      let state = false;
      for (let i = 0; i < length; i++) {
        if (new_ypos >= 0) {
          if (this.another_tempgrid[xpos][new_ypos] != "H") {
            this.another_tempgrid[xpos][new_ypos] = "H";
            state = true;
            new_ypos = new_ypos - 1;
          } else {
            state = false;
            break;
          }
        } else {
          state = false;
          break;
        }
      }
      if (state === true) {
        const occupied = [];
        let new_ypos = ypos;
        this.grid = this.another_tempgrid;
        for (let k = 0; k < length; k++) {
          occupied.push([xpos, new_ypos]);
          new_ypos -= 1;
        }
        const ship = new Ship(length, 0, 0);

        let blank = {
          which_ship: ship,
          xcor: xpos,
          ycor: ypos,
          way: direction,
          occupied_positions: occupied,
        };
        
        this.ships.push(blank);
        
      }
    }
    if (direction == "right") {
      
      let new_ypos = ypos;
      
      let state = false;
      for (let i = 0; i < length; i++) {
        if (new_ypos <= this.size - 1) {
        
          if (this.tempgrid[xpos][new_ypos] != "H") {
            this.tempgrid[xpos][new_ypos] = "H";
            state = true;
            new_ypos += 1;
          } else {
            state = false;
            break;
          }
        } else {
          state = false;
          break;
        }
      }
      if (state === true) {
        this.grid = this.tempgrid;
        const occupied = [];
        let new_ypos = ypos;

        for (let k = 0; k < length; k++) {
          occupied.push([xpos, new_ypos]);
          new_ypos += 1;

        }
        const ship = new Ship(length, 0, 0);
        let blank = {
          which_ship: ship,
          xcor: xpos,
          ycor: ypos,
          way: direction,
          occupied_positions: occupied,
        };
      
        this.ships.push(blank);
      }
    }
    if (direction == "up") {
      let new_xpos = xpos;
      let state = false;
      for (let i = 0; i < length; i++) {
        if (new_xpos >= 0) {
          if (this.tempgrid[new_xpos][ypos] != "H") {
            this.tempgrid[new_xpos][ypos] = "H";
            state = true;
            new_xpos -= 1;
          } else {
            state = false;
            break;
          }
        } else {
          state = false;
          break;
        }
      }
      if (state == true) {
        this.grid = this.tempgrid;
        const occupied = [];
        let new_xpos = xpos;

        for (let k = 0; k < length; k++) {
          occupied.push([new_xpos, ypos]);
          new_xpos -= 1;
        }
        const ship = new Ship(length, 0, 0);
        let blank = {
          which_ship: ship,
          xcor: xpos,
          ycor: ypos,
          way: direction,
          occupied_positions: occupied,
        };
        
        this.ships.push(blank);
      }
    }
    if (direction == "down") {
      let new_xpos = xpos;
      let state = false;
      for (let i = 0; i < length; i++) {
        if (new_xpos <= this.size - 1) {
          if (this.tempgrid[new_xpos][ypos] != "H") {
            this.tempgrid[new_xpos][ypos] = "H";
            state = true;
            new_xpos += 1;
          } else {
            state = false;
            break;
          }
        } else {
          state = false;
          break;
        }
      }
      if (state == true) {
        this.grid = this.tempgrid;
        const occupied = [];
        let new_xpos = xpos;

        for (let k = 0; k < length; k++) {
          occupied.push([new_xpos, ypos]);
          new_xpos += 1;
        }
        const ship = new Ship(length, 0, 0);
        let blank = {
          which_ship: ship,
          xcor: xpos,
          ycor: ypos,
          way: direction,
          occupied_positions: occupied,
        };
        
        this.ships.push(blank);
      }
    }
   
  }

  received_attack(xpos, ypos) {
    if (this.grid[xpos][ypos] == "H") {
      for (let i = 0; i < this.ships.length; i++) {
        for (let j = 0; j < this.ships[i].occupied_positions.length; j++) {
          if (
            this.ships[i].occupied_positions[j][0] == xpos &&
            this.ships[i].occupied_positions[j][1] == ypos
          ) {
             console.log("It is hit!!!");
            this.ships[i].which_ship.hit();
            this.ships[i].which_ship.is_sunk();
            if (this.ships[i].which_ship.if_sunk == true) {
              console.log(
                 `Ship of length ${this.ships[i].which_ship.length_ship} is down`,
               );
              this.all_sink += 1;
              console.log(this.all_sink);
              console.log(this.ships.length);
              
              if (this.all_sink == this.ships.length) {
                return "all_down";
              }
              return true;
              
            }
            

          }
        }
      }
    } else {
      this.grid[xpos][ypos] = "X";
      return false;
    }
    /* if (this.all_sink == Gameboard.ships.length) {
      // console.log("All ships are down!!!");
      return "all_down";
    } */
    return true;
  }
}

/* let blah = new Gameboard(8);
blah.place(3, 5, 2, "right");
blah.place(4, 2, 3, "down");
blah.received_attack(6, 6);
blah.received_attack(6, 5);
blah.received_attack(5, 2);
blah.received_attack(3, 0);
blah.received_attack(3, 1);
blah.received_attack(3, 2);
console.log(blah.ships); 

console.table(blah.tempgrid);
console.table(blah.grid); */


/***/ },

/***/ "./src/player.js"
/*!***********************!*\
  !*** ./src/player.js ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Player: () => (/* binding */ Player)
/* harmony export */ });
/* harmony import */ var _main__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./main */ "./src/main.js");



class Player {
  constructor() {
    const field1 = new _main__WEBPACK_IMPORTED_MODULE_0__.Gameboard(8);
    const field2 = new _main__WEBPACK_IMPORTED_MODULE_0__.Gameboard(8);
    const player1 = {
      p1_name: "Player1",
      field: field1,
      type: "real",
    };
    const player2 = {
      p2_name: "Player2",
      field: field2,
      type: "bot",
    };
    this.player1 = player1;
    this.player2 = player2;
  }
}


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!*******************************!*\
  !*** ./src/user_interface.js ***!
  \*******************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ "./src/style.css");
/* harmony import */ var _player__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./player */ "./src/player.js");
/* harmony import */ var _main__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./main */ "./src/main.js");




const box1 = document.querySelector(".box1");
const box2 = document.querySelector(".box2");
const start_button = document.querySelector("#start");
const rotate_button = document.querySelector("#rotate");
//const box4 = document.querySelector(".box4");

const box1_width = box1.clientWidth;
//const box4_width = box4.clientWidth;
const users = new _player__WEBPACK_IMPORTED_MODULE_1__.Player();

function render_board() {
  box1.innerHTML = "";
  box2.innerHTML = "";

  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const square = document.createElement("div");
      const square_size = box1_width / 8;
      square.style.height = square_size + "px";
      square.style.width = square_size + "px";
      square.style.border = "1px solid black";
      square.classList.add("square_collection1");
      square.id = `p1-${i}${j}`;

      // console.log(square.id);

      square.textContent = users.player1.field.grid[i][j];
      if (square.textContent == "H") {
        square.textContent = "";
        square.style.backgroundColor = "yellow";
      }
      box1.appendChild(square);
    }
  }

  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const square = document.createElement("div");
      const square_size = box1_width / 8;
      square.style.height = square_size + "px";
      square.style.width = square_size + "px";
      square.style.border = "1px solid black";
      square.classList.add("square_collection2");
      square.id = `p2-${i}${j}`;
      //console.log(square.id);
      square.textContent = users.player2.field.grid[i][j];
      if (square.textContent == "H") {
        square.textContent = "";
        square.style.backgroundColor = "yellow";
      }
      
      box2.appendChild(square);
    }
  }
}
function box1_receive(event) {
  visited_p2.push(event.target.id);
  him = users.player1.field.received_attack(
    parseInt(event.target.id[3]),
    parseInt(event.target.id[4]),
  );

  if (him == true) {
    event.target.textContent = "";
    event.target.style.backgroundColor = "red";
    event.target.style.pointerEvents = "none";
  } else if (him == false) {
    event.target.textContent = "";
    event.target.style.backgroundColor = "grey";
    event.target.style.pointerEvents = "none";
  } else {
    event.target.textContent = "";
    event.target.style.backgroundColor = "red";
    event.target.style.pointerEvents = "none";
    setTimeout(() => {
      end_game(users.player2.p2_name);
    }, 200);
  }
  Game_controller(users.player1.p1_name);
}

function start_game() {
  rotate_button.classList.add("hidden");
  const grid2 = document.querySelector(".grid2");
  const grid3 = document.querySelector(".grid3");
  grid3.classList.add("hidden");
  grid2.classList.remove("hidden");
  box1.removeEventListener("click", box_place);
  let current_player = users.player1.p1_name;
  ai_place();
  /*   let ai_ships_placed = 0;
//  Math.floor(Math.random() * 8)
let e = [2,3,3,4];
let f = 3;
   while (ai_ships_placed <4) {

    let b = Math.floor(Math.random() * 8);
    let dir_list = ["up","down","left","right"];
    let c = Math.floor(Math.random()*8)
    let d = Math.floor(Math.random() *4);
    let g = 0;
    
    if (e <= 3) {

    let check_ai = users.player2.field.place(e[g],b,c,dir_list[d]);
    console.log(check_ai);
    

    if (check_ai == true) {
      ai_ships_placed +=1;
      g+=1
    }
  }
    if(ai_ships_placed ==4) {
      break;
    }

  }  */
  /*   users.player2.field.place(3, 5, 2, "right");

  users.player2.field.place(4, 7, 2, "right");

  users.player2.field.place(2, 2, 7, "down");

  users.player2.field.place(3, 3, 1, "right"); */
  console.log(users.player2.field.grid);
  console.log(current_player);
  box1.addEventListener("click", box1_receive);

  Game_controller(current_player);
}

function ai_place() {
     let ai_ships_placed = 0;
//  Math.floor(Math.random() * 8)
let e = [2,3,3,4];
let f = 3;
let dir_list = ["up","down","left","right"];
let g = 0;
   while (ai_ships_placed < 4) {

    let b = Math.floor(Math.random() * 8);
    //let dir_list = ["up","down","left","right"];
    let c = Math.floor(Math.random()*8)
    let d = Math.floor(Math.random() *4);
    //let g = 0;
    
    
    let check_ai = users.player2.field.place(e[g],b,c,dir_list[d]);
    console.log(check_ai);
    

    if (check_ai == true) {
      ai_ships_placed +=1;
      g+=1
    }
  
    if(ai_ships_placed ==4) {
      break;
    }

  }
}

function temp_board_place() {
  // use temp_place... Maybe create a new method called temp place in gameboard? after final place is done then place() can be called.
}

function end_game(name) {
  console.log("end");
  /* box1.innerHTML = "";
  box2.innerHTML = ""; */
/*   const content = document.querySelector(".content");
  content.innerHTML = "";
  const message = document.createElement("div");
  message.textContent = `${name} has won!!!!`;
  message.style.fontSize = "60px";
  message.style.display = "flex";
  message.style.justifyContent = "center";
  message.style.alignItems = "center";
  content.appendChild(message); */
  const overlay = document.createElement("div");
  overlay.classList.add("victory-overlay");

  // Create the modal box
  const modal = document.createElement("div");
  modal.classList.add("victory-modal");

  // The winning text
  const title = document.createElement("h1");
  title.textContent = "MISSION ACCOMPLISHED";
  
  const subtitle = document.createElement("h2");
  subtitle.textContent = `${name} is victorious!`;

  // Play Again Button
  const restartBtn = document.createElement("button");
  restartBtn.textContent = "PLAY AGAIN";
  restartBtn.classList.add("restart-btn");
  
  // Easiest way to reset a vanilla JS game: reload the page!
  restartBtn.addEventListener("click", () => {
    window.location.reload(); 
  });

  // Assemble the modal and add it to the body
  modal.appendChild(title);
  modal.appendChild(subtitle);
  modal.appendChild(restartBtn);
  overlay.appendChild(modal);
  
  document.body.appendChild(overlay);
}
for (let i = 0; i < 8; i++) {
  for (let j = 0; j < 8; j++) {
    // box1.style.display = "none";
    const square = document.createElement("div");
    const square_size = box1_width / 8;
    square.style.height = square_size + "px";
    square.style.width = square_size + "px";
    square.style.border = "1px solid black";
    square.classList.add("square_collection1");
    square.id = `p1-${i}${j}`;

    // console.log(square.id);

    square.textContent = users.player1.field.grid[i][j];
    box1.appendChild(square);
    //box4.appendChild(square);
  }
}

/* for (let i = 0; i < 8; i++) {
  for (let j = 0; j < 8; j++) {
    const square = document.createElement("div");
    const square_size = box1_width / 8;
    square.style.height = square_size + "px";
    square.style.width = square_size + "px";
    square.style.border = "1px solid black";
    square.classList.add("square_collection2");
    square.id = `${i}${j}`;
    //console.log(square.id);
    square.textContent = users.player2.field.grid[i][j];
    box2.appendChild(square);
  }
} */

const comp_spaces = document.querySelectorAll(".square_collection2");
//console.log(comp_spaces);
const your_spaces = document.querySelectorAll(".square_collection1");

let him;
let visited_p1 = [];
let visited_p2 = [];

/* comp_spaces.forEach((space1) => {
  space1.addEventListener("click", () => {
    console.log(space1.id);
    visited_p1.push(space1.id);
    him = users.player2.field.received_attack(
      parseInt(space1.id[0]),
      parseInt(space1.id[1]),
    );

    if (him == true) {
      space1.textContent = "";
      space1.style.backgroundColor = "red";
      space1.style.pointerEvents = "none";
    } else if (him == false) {
      space1.textContent = "";
      space1.style.backgroundColor = "grey";
      space1.style.pointerEvents = "none";
    } else {
      space1.textContent = "";
      space1.style.backgroundColor = "red";
      space1.style.pointerEvents = "none";
      setTimeout(() => {
        end_game(users.player1.p1_name);
      }, 200);
    }
    Game_controller(users.player2.p2_name);
  });
}); */

/*your_spaces.forEach((your_space) => {
  your_space.addEventListener("click", () => {
    visited_p2.push(your_space.id);
    him = users.player1.field.received_attack(
      parseInt(your_space.id[0]),
      parseInt(your_space.id[1]),
    );

    if (him == true) {
      your_space.textContent = "";
      your_space.style.backgroundColor = "red";
      your_space.style.pointerEvents = "none";
    } else if (him == false) {
      your_space.textContent = "";
      your_space.style.backgroundColor = "grey";
      your_space.style.pointerEvents = "none";
    } else {
      setTimeout(() => {
        your_space.textContent = "";
        your_space.style.backgroundColor = "red";
        your_space.style.pointerEvents = "none";
        end_game(users.player2.p2_name);
      }, 200);
    }
    Game_controller(users.player1.p1_name);
  });
}); */

const ship1 = document.querySelector(".ship1");
const ship2 = document.getElementById("3a");
const ship3 = document.getElementById("3b");
const ship4 = document.querySelector(".ship3");

let current_direction = "row";
let ship1_measure = ship1.clientHeight;
let ship2_measure = ship2.clientHeight;
let ship3_measure = ship3.clientHeight;
let ship4_measure = ship4.clientHeight;
rotate_button.addEventListener("click",() => {
  console.log(ship1.style.flexDirection);
  if (current_direction == "row") {
    ship1.style.flexDirection = "column";
   // ship1.style.height = ship1.clientWidth;
    
    //ship1.style.width = ship1_measure;
   // ship1.clientWidth = ship1.clientHeight;
   ship1.style.setProperty("height", "240px" );
   ship1.style.setProperty("width","60px");
    
    console.log(ship1.clientHeight);
    console.log(ship1.clientWidth);

    ship2.style.flexDirection = "column";
   ship2.style.setProperty("height", "180px" );
   ship2.style.setProperty("width","60px");
    ship3.style.flexDirection = "column";
    ship3.style.setProperty("height", "180px" );
   ship3.style.setProperty("width","60px");
    ship4.style.flexDirection = "column";
    ship4.style.setProperty("height", "120px" );
   ship4.style.setProperty("width","60px");
    current_direction = "column";
  }
  else {
    ship1.style.flexDirection = "row";
    ship2.style.flexDirection = "row";
    ship3.style.flexDirection = "row";
    ship4.style.flexDirection = "row";
      ship1.style.setProperty("height", "60px" );
   ship1.style.setProperty("width","240px");
    
   

    //ship2.style.flexDirection = "column";
   ship2.style.setProperty("height", "60px" );
   ship2.style.setProperty("width","180px");
   // ship3.style.flexDirection = "column";
    ship3.style.setProperty("height", "60px" );
   ship3.style.setProperty("width","180px");
   // ship4.style.flexDirection = "column";
    ship4.style.setProperty("height", "60px" );
   ship4.style.setProperty("width","180px");
    current_direction = "row";

  }
});

let ship_id;

ship1.addEventListener("click", () => {
  ship1.style.border = "1px solid green";
  ship_id = ship1.id;
});

ship2.addEventListener("click", () => {
  ship2.style.border = "1px solid green";
  ship_id = ship2.id;
});
ship3.addEventListener("click", () => {
  ship3.style.border = "1px solid green";
  ship_id = ship3.id;
});
ship4.addEventListener("click", () => {
  ship4.style.border = "1px solid green";
  ship_id = ship4.id;
});
let no_of_ships = 0;


function box_place(event) {
  let direction_p1 = "right";
  if (current_direction == "row") {
    direction_p1 = "right";
  }
  else {
    direction_p1 = "down";
  }
  console.log(event.target.id[3], event.target.id[4]);
  let a = users.player1.field.place(
    parseInt(ship_id[0]),
    parseInt(event.target.id[3]),
    parseInt(event.target.id[4]),
    direction_p1,
  );
  if (a == true) {
    no_of_ships += 1;

    const who_ship = document.getElementById(ship_id);
    who_ship.style.pointerEvents = "none";
    who_ship.style.backgroundColor = "grey";
  }
  if (no_of_ships == 4) {
    box1.style.pointerEvents = "none";
    start_button.style.pointerEvents = "auto";
    start_button.style.opacity = "1"
  }

  render_board();
}
box1.addEventListener("click", box_place);
if (no_of_ships < 4) {
  start_button.style.pointerEvents = "none";
  start_button.style.opacity = "0.35";
} 

/* box1.addEventListener("click",(event) => {
  console.log(event.target.id);
  let a = users.player1.field.place(
      parseInt(ship_id[0]),
      parseInt(event.target.id[0]),
      parseInt(event.target.id[1]),
      "right",
    );
    if (a == true) {
      no_of_ships +=1;
     
      const who_ship = document.getElementById(ship_id);
      who_ship.style.pointerEvents = "none";
      who_ship.style.backgroundColor = "grey";
    }
    if (no_of_ships == 4) {
      box1.style.pointerEvents = "none";
    }
   
    
    
    render_board();

}); */

box2.addEventListener("click", (event) => {
  console.log(event.target.id);
  //console.log(visited_p1);
  if (event.target.classList == "square_collection2") {
    if (!visited_p1.includes(event.target.id)) {
      visited_p1.push(event.target.id);
      //console.log(event.target.id[0], event.target.id[1]);
      him = users.player2.field.received_attack(
        parseInt(event.target.id[3]),
        parseInt(event.target.id[4]),
      );

      if (him == true) {
        event.target.textContent = "";
        event.target.style.backgroundColor = "red";
        event.target.style.pointerEvents = "none";
        console.log(event.target.style.pointerEvents);
      } else if (him == false) {
        event.target.textContent = "";
        event.target.style.backgroundColor = "grey";
        event.target.style.pointerEvents = "none";
      } else {
        event.target.textContent = "";
        event.target.style.backgroundColor = "red";
        event.target.style.pointerEvents = "none";
        setTimeout(() => {
          end_game(users.player1.p1_name);
        }, 200);
      }
      Game_controller(users.player2.p2_name);
    } else {
      return;
    }
  }
});

start_button.addEventListener("click", () => {
  start_button.classList.add("hidden");

  start_game();
});

let ai_first;
let ai_second;
let ai_coor;

function ai_move() {
  ai_first = Math.floor(Math.random() * 8);
  //console.log(ai_first);
  ai_first = String(ai_first);
  ai_second = Math.floor(Math.random() * 8);
  //console.log(ai_second);
  ai_second = String(ai_second);
  ai_coor = ai_first.concat(ai_second);
  return ai_coor;
}
/* box1.removeEventListener("click",(event) => {
  console.log(event.target.id);
  let a = users.player1.field.place(
      parseInt(ship_id[0]),
      parseInt(event.target.id[0]),
      parseInt(event.target.id[1]),
      "right",
    );
    if (a == true) {
      no_of_ships +=1;
     
      const who_ship = document.getElementById(ship_id);
      who_ship.style.pointerEvents = "none";
      who_ship.style.backgroundColor = "grey";
    }
    if (no_of_ships == 4) {
      box1.style.pointerEvents = "none";
    }
   
    
    
    render_board();

}); */

function box_receive_ai(event) {
  visited_p2.push(event.target.id);

  him = users.player2.field.received_attack(
    parseInt(event.target.id[3]),
    parseInt(event.target.id[4]),
  );

  if (him == true) {
    event.target.textContent = "";
    event.target.style.backgroundColor = "red";
    event.target.style.pointerEvents = "none";
  } else if (him == false) {
    event.target.textContent = "";
    event.target.style.backgroundColor = "grey";
    event.target.style.pointerEvents = "none";
  } else {
    event.target.textContent = "";
    event.target.style.backgroundColor = "red";
    event.target.style.pointerEvents = "none";
    setTimeout(() => {
      end_game(users.player1.p1_name);
    }, 200);
  }
  Game_controller(users.player2.p2_name);
}

/* 

box1.addEventListener("click",(event) => {
  //onsole.log(space1.id);
    visited_p1.push(event.target.id);
    him = users.player2.field.received_attack(
      parseInt(event.target.id[0]),
      parseInt(event.target.id[1]),
    );

    if (him == true) {
      event.target.textContent = "";
      event.target.style.backgroundColor = "red";
      event.target.style.pointerEvents = "none";
    } else if (him == false) {
      event.target.textContent = "";
      event.target.style.backgroundColor = "grey";
      event.target.style.pointerEvents = "none";
    } else {
      event.target.textContent = "";
      event.target.style.backgroundColor = "red";
      event.target.style.pointerEvents = "none";
      setTimeout(() => {
        end_game(users.player1.p1_name);
      }, 200);
    }
    Game_controller(users.player2.p2_name);
}); */

/* function ai_attack(ai_cooor) {
  console.log(ai_cooor);
  visited_p2.push(ai_cooor);
  him = users.player1.field.received_attack(
    parseInt(ai_cooor[0]),
    parseInt(ai_cooor[1]),
  );
  console.log(your_spaces);
  console.log(him);
   your_spaces.forEach((your_space) => {
    if (your_space.id == ai_cooor) {
      if (him == true) {
        your_space.textContent = "";
        your_space.style.backgroundColor = "red";
        your_space.style.pointerEvents = "none";
      } else if (him == false) {
        your_space.textContent = "";
        your_space.style.backgroundColor = "grey";
        your_space.style.pointerEvents = "none";
      } else {
        setTimeout(() => {
          your_space.textContent = "";
          your_space.style.backgroundColor = "red";
          your_space.style.pointerEvents = "none";
          end_game(users.player2.p2_name);
        }, 200);
      }
      Game_controller(users.player1.p1_name);
    }
  });  */
/*   if (him == true) {
    your_spaces.forEach((your_space) => {
      if (your_space.id == ai_cooor) {
        your_space.textContent = "";
        your_space.style.backgroundColor = "red";
        your_space.style.pointerEvents = "none";
      }
    })
  }
 /*  else if (him == false) {
    your_spaces.forEach((your_space) => {
      if (your_space.id == ai_cooor) {
        your_space.textContent = "";
        your_space.style.backgroundColor = "grey";
        your_space.style.pointerEvents = "none";
      }
    })
  }
  else {
    your_spaces.forEach((your_space) => {
      setTimeout(() => {
          your_space.textContent = "";
          your_space.style.backgroundColor = "red";
          your_space.style.pointerEvents = "none";
          end_game(users.player2.p2_name);
        }, 200);
    });
  }
  Game_controller(users.player1.p1_name); */

//}

function Game_controller(which_player) {
  const comp_spaces = document.querySelectorAll(".square_collection2");
  const your_spaces = document.querySelectorAll(".square_collection1");
  let ai_ships_placed = 0;
  //  Math.floor(Math.random() * 8)
  let e = [2, 3, 3, 4];
  let f = 3;
  
  if (which_player == users.player1.p1_name) {
    //console.log(comp_spaces);
    document.body.style.backgroundColor = "lightblue";
    your_spaces.forEach((your_space) => {
      your_space.style.pointerEvents = "none";
    });
    //console.log(visited_p1);
    comp_spaces.forEach((space) => {
      if (!visited_p1.includes(space.id)) {
        space.style.pointerEvents = "auto";
        // console.log("true");
      } else {
        space.style.pointerEvents = "none";
      }
    });
    //Game_controller(users.player2.p2_name);
  } else {
    //box1.addEventListener("click",box_receive_ai);
    // console.log("blah");
    //console.log(your_spaces);
    document.body.style.backgroundColor = "lightgreen";
    /*  comp_spaces.forEach((space1) => {
      space1.style.pointerEvents = "none";
    });
    /*  ai_first = Math.floor(Math.random() * 8);
    //console.log(ai_first);
    ai_first = String(ai_first);
    ai_second = Math.floor(Math.random() * 8);
    //console.log(ai_second);
    ai_second = String(ai_second); */
    //ai_coor = ai_move();
    // console.log(ai_coor);

    /* your_spaces.forEach((your_space) => {
      if (!visited_p2.includes(your_space.id)) {
        your_space.style.pointerEvents = "auto";
      }
    }); */
    let ai_state = false;
    while (ai_state == false) {
      //let final = document.getElementById(ai_coor);
      //console.log(final.id);
      ai_coor = ai_move();
      let final = document.getElementById(`p1-${ai_coor}`);
      //console.log(final.id);
      console.log(visited_p2);
      if (!visited_p2.includes(final.id)) {
        ai_state = true;
        /* setTimeout(() => {
        your_space.textContent = "";
        your_space.style.backgroundColor = "red";
        your_space.style.pointerEvents = "none";
        end_game(users.player2.p2_name);
      }, 200); */
        setTimeout(() => {
          final.click();
          //ai_attack(final.id);
        }, 200);
      }
    }
  }
}

})();

/******/ })()
;
//# sourceMappingURL=battleship.js.map