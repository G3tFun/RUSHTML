
(() => {
    "use strict";

    const VERSION = "2.1.0";
    const STYLE_ID = "rushtml-styles";

    const css = `
/* =========================================================
   RusHTML 2.1.0
========================================================= */

/* ПОДЧЁРКИВАНИЯ */
u {
    text-decoration-line: underline;
    text-decoration-color: currentColor;
    text-decoration-thickness: 1.5px;
    text-underline-offset: 3px;
}

u[type="double"] {
    text-decoration-style: double;
}

u[type="triple"] {
    text-decoration: none;
    background-image:
        linear-gradient(var(--rh-underline-color, currentColor), var(--rh-underline-color, currentColor)),
        linear-gradient(var(--rh-underline-color, currentColor), var(--rh-underline-color, currentColor)),
        linear-gradient(var(--rh-underline-color, currentColor), var(--rh-underline-color, currentColor));
    background-repeat: no-repeat;
    background-size: 100% 1px;
    background-position: left calc(100% - 0px), left calc(100% - 3px), left calc(100% - 6px);
    padding-bottom: 7px;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
}

u[type="wave"] { text-decoration-style: wavy; }
u[type="dotted"] { text-decoration-style: dotted; }
u[type="dashed"] { text-decoration-style: dashed; }
u[color] { text-decoration-color: var(--rh-underline-color, currentColor); }

/* ЦВЕТА */
red   { color: #c62828; }
blue  { color: #1565c0; }
green { color: #2e7d32; }

/* ТИПОГРАФИКА */
overline { text-decoration: overline; text-decoration-thickness: 1.5px; }
strike { text-decoration: line-through; text-decoration-thickness: 1.5px; }
caps { text-transform: uppercase; }
smallcaps { font-variant: small-caps; }

stress {
    text-decoration-line: underline;
    text-decoration-style: wavy;
    text-decoration-color: #c62828;
    text-underline-offset: 3px;
}

/* УЧЕБНЫЕ ЭЛЕМЕНТЫ */
answer {
    display: inline-block;
    padding: 2px 8px;
    color: #17643b;
    background: #e8f5ec;
    border: 1px solid #c7e7d1;
    border-radius: 6px;
    font-weight: 600;
}

correct { color: #197344; font-weight: 700; }

error {
    color: #b42318;
    text-decoration: underline wavy;
    text-underline-offset: 3px;
}

important {
    display: inline;
    padding: 1px 5px;
    color: #654b0b;
    background: #fff4cc;
    border-radius: 4px;
    font-weight: 650;
}

note {
    --rh-note-color: #3976c6;
    display: block;
    margin: 12px 0;
    padding: 12px 14px;
    color: #263449;
    background: #f1f6fd;
    border: 1px solid #d9e6f7;
    border-left: 4px solid var(--rh-note-color);
    border-radius: 8px;
    line-height: 1.5;
}

note[type="info"] {
    --rh-note-color: #3976c6;
    background: #f1f6fd;
    border-color: #d9e6f7;
    border-left-color: var(--rh-note-color);
}

note[type="success"] {
    --rh-note-color: #278454;
    background: #eff8f2;
    border-color: #d5ecdd;
    border-left-color: var(--rh-note-color);
}

note[type="warning"] {
    --rh-note-color: #b7791f;
    background: #fff8e9;
    border-color: #f1e2bd;
    border-left-color: var(--rh-note-color);
}

note[type="danger"] {
    --rh-note-color: #c44949;
    background: #fff2f1;
    border-color: #f1d7d5;
    border-left-color: var(--rh-note-color);
}

rule {
    display: block;
    height: 1px;
    margin: 16px 0;
    background: currentColor;
    opacity: .18;
}

insert {
    display: inline-block;
    min-width: 20px;
    padding: 0 3px 2px;
    color: inherit;
    border-bottom: 1.5px solid currentColor;
    text-align: center;
    font-weight: 650;
}

transcription {
    color: #687386;
    font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
}

/* МОРФЕМНЫЙ РАЗБОР */
morpheme {
    display: inline;
    position: relative;
    padding: 0 1px 2px;
    color: inherit;
    font-weight: 650;
}

morpheme[type="prefix"] {
    border-top: 2px solid #d65b57;
    background: linear-gradient(to bottom, #fff0ef 0%, transparent 75%);
    border-radius: 3px 3px 0 0;
}

morpheme[type="root"] {
    border-bottom: 2px solid #3478c8;
    background: linear-gradient(to top, #edf4ff 0%, transparent 78%);
}

morpheme[type="suffix"] {
    text-decoration-line: underline;
    text-decoration-style: wavy;
    text-decoration-color: #32946b;
    text-decoration-thickness: 1.5px;
    text-underline-offset: 3px;
    background: linear-gradient(to top, #edf8f1 0%, transparent 78%);
}

morpheme[type="ending"] {
    padding: 1px 3px 2px;
    border: 1.5px solid #bd8a2c;
    border-radius: 4px;
    background: #fff8e9;
}

morpheme[type="ending"][data-zero] {
    display: inline-block;
    min-width: 12px;
    min-height: 1em;
    padding: 0 2px;
    border-style: dashed;
    vertical-align: baseline;
}

morpheme[type="ending"][data-zero]:empty::after {
    content: "∅";
    color: #9a6b16;
    font-size: .78em;
    font-weight: 700;
}

morpheme[type="postfix"] {
    text-decoration-line: underline;
    text-decoration-style: double;
    text-decoration-color: #8655ae;
    text-decoration-thickness: 1.5px;
    text-underline-offset: 3px;
    background: linear-gradient(to top, #f5effb 0%, transparent 78%);
}

/* КОНТЕЙНЕР МОРФЕМНОГО РАЗБОРА */
.rh-morph-analysis {
    display: inline-block;
    max-width: 100%;
    padding: 14px 16px;
    color: #28313d;
    background: #fbfcfe;
    border: 1px solid #e3e8ef;
    border-radius: 10px;
}

.rh-morph-word {
    margin: 5px 0 12px;
    font-size: 0;
    line-height: 1.8;
    white-space: normal;
}

.rh-morph-word morpheme {
    font-size: 25px;
}

.rh-morph-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 7px 12px;
    font-size: 12px;
    line-height: 1.4;
}

.rh-morph-legend [data-type] {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: #596575;
}

.rh-morph-legend [data-type]::before {
    content: "";
    display: inline-block;
    width: 9px;
    height: 9px;
    border-radius: 3px;
    background: var(--rh-legend-color, #8993a2);
}

.rh-morph-legend [data-type="prefix"] { --rh-legend-color: #d65b57; }
.rh-morph-legend [data-type="root"] { --rh-legend-color: #3478c8; }
.rh-morph-legend [data-type="suffix"] { --rh-legend-color: #32946b; }
.rh-morph-legend [data-type="ending"] { --rh-legend-color: #bd8a2c; }
.rh-morph-legend [data-type="postfix"] { --rh-legend-color: #8655ae; }

/* ДОПОЛНИТЕЛЬНЫЕ УЧЕБНЫЕ ТЕГИ */
term {
    color: #245c9b;
    font-weight: 700;
}

definition {
    display: block;
    margin: 6px 0 12px;
    padding-left: 12px;
    border-left: 2px solid #b8c9dc;
    color: #4a5665;
    line-height: 1.5;
}

formula {
    display: inline-block;
    margin: 3px 0;
    padding: 7px 11px;
    color: #283b56;
    background: #f1f5fa;
    border: 1px solid #e0e7f0;
    border-radius: 7px;
    font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
    font-size: .96em;
}

step {
    display: block;
    margin: 9px 0;
    padding: 10px 12px;
    background: #f7f8fa;
    border: 1px solid #e7eaf0;
    border-radius: 7px;
    line-height: 1.5;
}

step::before {
    content: "Шаг";
    display: block;
    margin-bottom: 3px;
    color: #61728a;
    font-size: .76em;
    font-weight: 700;
    letter-spacing: .04em;
    text-transform: uppercase;
}

.rh-steps { counter-reset: rh-step; }

.rh-steps step::before {
    counter-increment: rh-step;
    content: "Шаг " counter(rh-step);
}

task {
    display: block;
    margin: 12px 0;
    padding: 13px 15px;
    background: #fbfbfd;
    border: 1px solid #e4e7ed;
    border-radius: 9px;
    line-height: 1.55;
}

/* ПОЛЬЗОВАТЕЛЬСКИЕ АТРИБУТЫ */
[rh-color] { color: var(--rh-color); }
[rh-bg] { background-color: var(--rh-bg); }
[rh-size] { font-size: var(--rh-size); }
[rh-weight="normal"] { font-weight: 400; }
[rh-weight="medium"] { font-weight: 500; }
[rh-weight="semibold"] { font-weight: 600; }
[rh-weight="bold"] { font-weight: 700; }
[rh-align="left"] { text-align: left; }
[rh-align="center"] { text-align: center; }
[rh-align="right"] { text-align: right; }
[rh-align="justify"] { text-align: justify; }
`;

    const VALUE_ATTRIBUTES = {
        "rh-color": {
            property: "--rh-color",
            cssProperty: "color"
        },
        "rh-bg": {
            property: "--rh-bg",
            cssProperty: "background-color"
        },
        "rh-size": {
            property: "--rh-size",
            cssProperty: "font-size"
        }
    };

    let observer = null;
    let initialized = false;

    function isValidCssValue(property, value) {
        if (!value || !value.trim()) return false;

        if (window.CSS && typeof window.CSS.supports === "function") {
            return window.CSS.supports(property, value);
        }

        return true;
    }

    function applyAttributes(element) {
        if (!element || element.nodeType !== 1) return;

        for (const [attribute, config] of Object.entries(VALUE_ATTRIBUTES)) {
            if (!element.hasAttribute(attribute)) {
                element.style.removeProperty(config.property);
                continue;
            }

            const value = element.getAttribute(attribute).trim();

            if (isValidCssValue(config.cssProperty, value)) {
                element.style.setProperty(config.property, value);
            } else {
                element.style.removeProperty(config.property);
            }
        }

        if (element.tagName.toLowerCase() === "u") {
            if (element.hasAttribute("color")) {
                const value = element.getAttribute("color").trim();

                if (isValidCssValue("color", value)) {
                    element.style.setProperty("--rh-underline-color", value);
                } else {
                    element.style.removeProperty("--rh-underline-color");
                }
            } else {
                element.style.removeProperty("--rh-underline-color");
            }
        }
    }

    function processTree(root) {
        if (!root) return;

        if (root.nodeType === 1) {
            applyAttributes(root);
        }

        if (typeof root.querySelectorAll !== "function") return;

        const selector = "[rh-color], [rh-bg], [rh-size], u[color]";
        root.querySelectorAll(selector).forEach(applyAttributes);
    }

    function ensureStyles() {
        if (document.getElementById(STYLE_ID)) return;

        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = css;

        (document.head || document.documentElement).appendChild(style);
    }

    function init() {
        if (initialized) return api;

        ensureStyles();
        processTree(document.documentElement);

        if (typeof MutationObserver !== "undefined" && document.documentElement) {
            observer = new MutationObserver((mutations) => {
                for (const mutation of mutations) {
                    if (mutation.type === "attributes") {
                        applyAttributes(mutation.target);
                    }

                    if (mutation.type === "childList") {
                        mutation.addedNodes.forEach((node) => {
                            if (node.nodeType === 1) processTree(node);
                        });
                    }
                }
            });

            observer.observe(document.documentElement, {
                subtree: true,
                childList: true,
                attributes: true,
                attributeFilter: ["rh-color", "rh-bg", "rh-size", "color"]
            });
        }

        initialized = true;
        return api;
    }

    function refresh() {
        if (!initialized) return init();

        processTree(document.documentElement);
        return api;
    }

    function destroy() {
        if (observer) {
            observer.disconnect();
            observer = null;
        }

        document.querySelectorAll("[rh-color], [rh-bg], [rh-size], u[color]").forEach((element) => {
            Object.values(VALUE_ATTRIBUTES).forEach((config) => {
                element.style.removeProperty(config.property);
            });

            element.style.removeProperty("--rh-underline-color");
        });

        const style = document.getElementById(STYLE_ID);
        if (style) style.remove();

        initialized = false;
        return api;
    }

    const api = Object.freeze({
        version: VERSION,
        init,
        refresh,
        destroy
    });

    window.RusHTML = api;

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }
})();
