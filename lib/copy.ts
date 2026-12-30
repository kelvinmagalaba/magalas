export async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const input = document.createElement("textarea");
    input.value = value;
    input.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    (document.querySelector("dialog[open]") || document.body).appendChild(
      input,
    );
    const previous = document.activeElement as HTMLElement | null;
    try {
      input.select();
      if (document.execCommand("copy")) return true;
    } catch {
    } finally {
      input.remove();
      previous?.focus({ preventScroll: true });
    }
    window.prompt(
      "Clipboard unavailable. Select and copy the text below.",
      value,
    );
    return false;
  }
}
