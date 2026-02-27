export function getlarguraScroll(): number {
    if (typeof window === "undefined") return 0;

    const div = document.createElement("div");
    div.style.visibility = "hidden";
    div.style.overflow = "scroll";
    div.style.width = "100px";
    div.style.height = "100px";

    document.body.appendChild(div);

    const div2 = document.createElement("div");
    div2.style.width = "100%";
    div2.style.height = "100%";
    div.appendChild(div2);

    const larguraScroll = div.offsetWidth - div2.offsetWidth;

    document.body.removeChild(div);

    return larguraScroll;
}
