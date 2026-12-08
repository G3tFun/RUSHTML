
(() => {
    "use strict";

    const css = `
        /* === UNDERLINE === */

        u {
            text-decoration: underline;
            text-decoration-color: currentColor;
        }

        u[type="double"] {
            text-decoration-style: double;
        }

        u[type="triple"] {
            text-decoration: underline double;
            text-decoration-thickness: 3px;
        }

        u[type="wave"] {
            text-decoration-style: wavy;
        }

        u[type="dotted"] {
            text-decoration-style: dotted;
        }

        u[type="dashed"] {
            text-decoration-style: dashed;
        }

        u[color] {
            text-decoration-color: attr(color);
        }

        /* === COLORS === */

        red { color: #e53935; }
        blue { color: #1e88e5; }
        green { color: #43a047; }

        /* === TEXT === */

        overline {
            text-decoration: overline;
        }

        strike {
            text-decoration: line-through;
        }

        caps {
            text-transform: uppercase;
        }

        smallcaps {
            font-variant: small-caps;
        }

        stress {
            text-decoration: underline;
            text-decoration-color: #e53935;
            text-decoration-style: wavy;
        }

        /* === EDUCATION === */

        answer {
            display: inline-block;
            padding: 2px 7px;
            border-radius: 5px;
            background: #dff5e3;
            color: #207a35;
        }

        error {
            color: #d32f2f;
            text-decoration: underline wavy;
        }

        correct {
            color: #218838;
            font-weight: bold;
        }

        important {
            font-weight: bold;
            background: #fff0b3;
            padding: 2px 4px;
            border-radius: 3px;
        }

        note {
            display: block;
            padding: 10px;
            margin: 8px 0;
            border-left: 3px solid #6495ed;
            background: #6495ed15;
        }

        rule {
            display: block;
            height: 1px;
            background: currentColor;
            opacity: .3;
            margin: 12px 0;
        }

        insert {
            display: inline-block;
            min-width: 16px;
            text-align: center;
            border-bottom: 1px solid currentColor;
            font-weight: bold;
        }

        transcription {
            font-family: monospace;
            color: #777;
        }

        /* === MORPHEMES === */

        morpheme {
            display: inline;
        }

        morpheme[type="prefix"] {
            text-decoration: overline;
            text-decoration-color: #e53935;
        }

        morpheme[type="root"] {
            text-decoration: underline;
            text-decoration-color: #2196f3;
        }

        morpheme[type="suffix"] {
            text-decoration: underline;
            text-decoration-style: wave;
            text-decoration-color: #43a047;
        }

        morpheme[type="ending"] {
            border: 1px solid #ff9800;
            border-radius: 3px;
        }

        morpheme[type="postfix"] {
            text-decoration: underline double;
            text-decoration-color: #9c27b0;
        }

        /* === CUSTOM ATTRIBUTES === */

        [rh-color] {
            color: var(--rh-color);
        }

        [rh-bg] {
            background: var(--rh-bg);
        }

        [rh-size] {
            font-size: var(--rh-size);
        }

        [rh-weight="bold"] {
            font-weight: bold;
        }

        [rh-weight="normal"] {
            font-weight: normal;
        }
    `;

    function init() {
        if (document.getElementById("rushtml-styles")) return;

        const style = document.createElement("style");
        style.id = "rushtml-styles";
        style.textContent = css;

        document.head.appendChild(style);

        // Обработка атрибутов RusHTML
        document.querySelectorAll("[rh-color]").forEach(el => {
            el.style.setProperty("--rh-color", el.getAttribute("rh-color"));
        });

        document.querySelectorAll("[rh-bg]").forEach(el => {
            el.style.setProperty("--rh-bg", el.getAttribute("rh-bg"));
        });

        document.querySelectorAll("[rh-size]").forEach(el => {
            el.style.setProperty("--rh-size", el.getAttribute("rh-size"));
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

    window.RusHTML = {
        version: "1.0.0",
        init
    };
})();
