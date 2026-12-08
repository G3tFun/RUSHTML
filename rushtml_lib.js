
(() => {
    "use strict";

    const VERSION = "2.0.0";
    const STYLE_ID = "rushtml-styles";

    const CSS = `
        /* =========================================
           RusHTML 2.0 — Base
        ========================================= */

        :root {
            --rh-accent: #5267d8;
            --rh-accent-soft: #eef0ff;
            --rh-text: #252a35;
            --rh-muted: #737b8c;
            --rh-border: #e3e6ed;
            --rh-success: #218653;
            --rh-success-bg: #eaf7ef;
            --rh-danger: #c44747;
            --rh-danger-bg: #fff0ef;
            --rh-warning: #9a6a13;
            --rh-warning-bg: #fff7e5;
        }

        /* =========================================
           Underline
        ========================================= */

        u {
            text-decoration-line: underline;
            text-decoration-color: currentColor;
            text-underline-offset: 3px;
            text-decoration-thickness: 1.5px;
        }

        u[type="double"] {
            text-decoration-style: double;
        }

        u[type="triple"] {
            text-decoration-style: double;
            text-decoration-thickness: 2px;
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
            text-decoration-color: currentColor;
        }

        /* =========================================
           Text colors
        ========================================= */

        red {
            color: #d34b4b;
        }

        blue {
            color: #3974c6;
        }

        green {
            color: #258653;
        }

        /* =========================================
           Typography
        ========================================= */

        overline {
            text-decoration: overline;
            text-decoration-thickness: 1.5px;
        }

        strike {
            text-decoration: line-through;
            text-decoration-color: #d34b4b;
        }

        caps {
            text-transform: uppercase;
            letter-spacing: .035em;
        }

        smallcaps {
            font-variant: small-caps;
            letter-spacing: .025em;
        }

        stress {
            text-decoration: underline wavy;
            text-decoration-color: #d34b4b;
            text-underline-offset: 3px;
        }

        /* =========================================
           Answers and corrections
        ========================================= */

        answer {
            display: inline;
            padding: 2px 7px;
            border-radius: 5px;
            background: var(--rh-success-bg);
            color: var(--rh-success);
            font-weight: 600;
            box-decoration-break: clone;
            -webkit-box-decoration-break: clone;
        }

        correct {
            color: var(--rh-success);
            font-weight: 650;
        }

        error {
            color: var(--rh-danger);
            text-decoration: underline wavy;
            text-decoration-color: currentColor;
            text-underline-offset: 3px;
        }

        important {
            padding: 1px 5px;
            border-radius: 4px;
            background: var(--rh-warning-bg);
            color: var(--rh-warning);
            font-weight: 600;
            box-decoration-break: clone;
            -webkit-box-decoration-break: clone;
        }

        insert {
            display: inline-block;
            min-width: 24px;
            padding: 0 3px;
            border-bottom: 1.5px solid currentColor;
            text-align: center;
            font-weight: 600;
        }

        /* =========================================
           Educational blocks
        ========================================= */

        note {
            display: block;
            margin: 14px 0;
            padding: 12px 15px;
            border: 1px solid var(--rh-border);
            border-left: 3px solid var(--rh-accent);
            border-radius: 7px;
            background: #f7f8fc;
            color: var(--rh-text);
            line-height: 1.55;
        }

        note[type="info"] {
            border-left-color: #5285d8;
            background: #f2f6ff;
        }

        note[type="success"] {
            border-left-color: #258653;
            background: #f0faf4;
        }

        note[type="warning"] {
            border-left-color: #d49a32;
            background: #fff9ec;
        }

        note[type="danger"] {
            border-left-color: #d34b4b;
            background: #fff4f3;
        }

        rule {
            display: block;
            height: 1px;
            margin: 18px 0;
            border: 0;
            background: var(--rh-border);
        }

        transcription {
            color: var(--rh-muted);
            font-family: "Consolas", "Courier New", monospace;
            font-size: .94em;
        }

        /* =========================================
           Morphemes
        ========================================= */

        morpheme {
            display: inline;
            padding: 0 1px;
        }

        morpheme[type="prefix"] {
            text-decoration: overline;
            text-decoration-color: #d65b5b;
            text-decoration-thickness: 2px;
            text-underline-offset: 3px;
        }

        morpheme[type="root"] {
            text-decoration: underline;
            text-decoration-color: #3974c6;
            text-decoration-thickness: 2px;
            text-underline-offset: 3px;
        }

        morpheme[type="suffix"] {
            text-decoration: underline wavy;
            text-decoration-color: #258653;
            text-decoration-thickness: 1.5px;
            text-underline-offset: 3px;
        }

        morpheme[type="ending"] {
            border: 1px solid #d49a32;
            border-radius: 3px;
            background: #fff8e9;
        }

        morpheme[type="postfix"] {
            text-decoration: underline double;
            text-decoration-color: #9060bd;
            text-underline-offset: 3px;
        }

        /* =========================================
           Additional educational elements
        ========================================= */

        term {
            color: var(--rh-accent);
            font-weight: 650;
        }

        definition {
            display: block;
            margin: 5px 0 12px;
            color: var(--rh-muted);
            line-height: 1.55;
        }

        formula {
            display: inline-block;
            margin: 3px 0;
            padding: 5px 10px;
            border: 1px solid var(--rh-border);
            border-radius: 6px;
            background: #f7f8fb;
            color: var(--rh-text);
            font-family: "Cambria Math", "Times New Roman", serif;
            font-size: 1.08em;
        }

        step {
            display: block;
            margin: 8px 0;
            padding: 9px 12px;
            border: 1px solid var(--rh-border);
            border-radius: 6px;
            background: #fafbfc;
            line-height: 1.5;
        }

        step::before {
            content: "Шаг";
            display: inline-block;
            margin-right: 8px;
            color: var(--rh-accent);
            font-size: .78em;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: .05em;
        }

        task {
            display: block;
            margin: 12px 0;
            padding: 12px 14px;
            border: 1px solid var(--rh-border);
            border-radius: 8px;
            background: #fff;
            line-height: 1.55;
        }

        task::before {
            content: "Задание";
            display: block;
            margin-bottom: 5px;
            color: var(--rh-accent);
            font-size: .76em;
            font-weight: 700;
            letter-spacing: .06em;
            text-transform: uppercase;
        }

        /* =========================================
           Custom attributes
        ========================================= */

        [rh-color] {
            color: var(--rh-color);
        }

        [rh-bg] {
            background-color: var(--rh-bg);
        }

        [rh-size] {
            font-size: var(--rh-size);
        }

        [rh-weight="bold"] {
            font-weight: 700;
        }

        [rh-weight="normal"] {
            font-weight: 400;
        }

        [rh-weight="medium"] {
            font-weight: 500;
        }

        [rh-weight="semibold"] {
            font-weight: 600;
        }

        [rh-align="left"] {
            text-align: left;
        }

        [rh-align="center"] {
            text-align: center;
        }

        [rh-align="right"] {
            text-align: right;
        }

        [rh-align="justify"] {
            text-align: justify;
        }
    `;

    /* =============================================
       Attribute processing
    ============================================= */

    const SAFE_VALUES = {
        "rh-color": "color",
        "rh-bg": "background-color",
        "rh-size": "font-size"
    };

    function applyAttributes(element) {
        if (!(element instanceof Element)) return;

        for (const [attribute, property] of Object.entries(SAFE_VALUES)) {
            if (!element.hasAttribute(attribute)) {
                element.style.removeProperty(`--${attribute}`);
                continue;
            }

            const value = element.getAttribute(attribute).trim();

            if (value && CSS.supports(property, value)) {
                element.style.setProperty(`--${attribute}`, value);
            }
        }
    }

    function processTree(root) {
        if (!(root instanceof Element)) return;

        applyAttributes(root);

        root.querySelectorAll(
            "[rh-color], [rh-bg], [rh-size]"
        ).forEach(applyAttributes);
    }

    /* =============================================
       Initialization
    ============================================= */

    function init() {
        if (!document.getElementById(STYLE_ID)) {
            const style = document.createElement("style");

            style.id = STYLE_ID;
            style.textContent = CSS;

            document.head.appendChild(style);
        }

        processTree(document.documentElement);

        if (!observer) {
            observer = new MutationObserver(records => {
                for (const record of records) {
                    if (record.type === "attributes") {
                        applyAttributes(record.target);
                    }

                    if (record.type === "childList") {
                        record.addedNodes.forEach(node => {
                            if (node instanceof Element) {
                                processTree(node);
                            }
                        });
                    }
                }
            });

            observer.observe(document.documentElement, {
                subtree: true,
                childList: true,
                attributes: true,
                attributeFilter: [
                    "rh-color",
                    "rh-bg",
                    "rh-size"
                ]
            });
        }

        return RusHTML;
    }

    let observer = null;

    /* =============================================
       Public API
    ============================================= */

    const RusHTML = {
        version: VERSION,

        init,

        refresh() {
            processTree(document.documentElement);
            return this;
        },

        destroy() {
            if (observer) {
                observer.disconnect();
                observer = null;
            }

            document.getElementById(STYLE_ID)?.remove();

            return this;
        }
    };

    window.RusHTML = RusHTML;

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, {
            once: true
        });
    } else {
        init();
    }
})();
