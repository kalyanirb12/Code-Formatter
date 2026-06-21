const input = document.getElementById("input");
const output = document.getElementById("output");
const status = document.getElementById("status");

const formatBtn = document.getElementById("formatBtn");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");

formatBtn.addEventListener("click", formatCode);
copyBtn.addEventListener("click", copyOutput);
clearBtn.addEventListener("click", clearFields);

input.addEventListener("paste", () => {
    setTimeout(() => {
        formatCode();
    }, 100);
});

function formatAspect(code) {

    const lines = code.split("\n");

    let indent = 0;
    const result = [];

    for (let line of lines) {

        line = line.trimRight();

        if (!line.trim()) {
            result.push("");
            continue;
        }

        const cleanLine = line.trim();

        /*
         * Decrease indent before printing
         */
        if (cleanLine.startsWith("}")) {
            indent--;
        }

        result.push(
            "    ".repeat(Math.max(0, indent)) +
            cleanLine
        );

        /*
         * Increase indent after printing
         */
        if (
            cleanLine.endsWith("{") &&
            cleanLine !== "{"
        ) {
            indent++;
        }
    }

    return result
        .join("\n")
        .replace(/[ \t]+$/gm, "")
        .replace(/\n{3,}/g, "\n\n");
}

function formatCode() {

    const code = input.value;

    if (!code.trim()) {

        output.value = "";

        status.textContent =
            "Paste code below";

        return;
    }

    output.value = formatAspect(code);

    status.textContent =
        "✓ Code formatted";
}

async function copyOutput() {

    if (!output.value.trim()) {
        return;
    }

    try {

        await navigator.clipboard.writeText(
            output.value
        );

        status.textContent =
            "✓ Copied to clipboard";

        copyBtn.textContent =
            "Copied ✓";

        setTimeout(() => {

            copyBtn.textContent =
                "Copy";

        }, 1500);

    } catch (err) {

        status.textContent =
            "Copy failed";

        console.error(err);
    }
}

function clearFields() {

    input.value = "";
    output.value = "";

    status.textContent =
        "Paste code below";

    input.focus();
}