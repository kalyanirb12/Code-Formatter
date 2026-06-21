chrome.runtime.onMessage.addListener(
  async (request) => {

    if (request.action !== "format") {
      return;
    }

    try {

      const formatted =
        js_beautify(
          request.code,
          {
            indent_size: 4,
            preserve_newlines: true,
            max_preserve_newlines: 2,
            wrap_line_length: 100
          }
        );

      await navigator.clipboard.writeText(
        formatted
      );

      showToast(
        "✓ Formatted and copied"
      );

    } catch (err) {

      showToast(
        "Formatting failed"
      );

    }

  }
);

function showToast(message) {

  const toast =
    document.createElement("div");

  toast.textContent = message;

  toast.style.position = "fixed";
  toast.style.top = "20px";
  toast.style.right = "20px";
  toast.style.zIndex = "999999";
  toast.style.padding = "12px";
  toast.style.background = "#333";
  toast.style.color = "#fff";
  toast.style.borderRadius = "5px";

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2500);
}