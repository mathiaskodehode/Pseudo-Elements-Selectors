import { main, CreateElement } from "./helperFunctions.js";

export function Init() {
    // En hovedoverskrift (h1) som beskriver emnet (f.eks. "Lær Pseudo-elementer").
    CreateElement("h1", main, { innerText: "Lær Pseudo-elementer" });

    const section = CreateElement("section", main);
    CreateElement("h2", section, { innerText: "Et seksjonselement (<section>) med tre underseksjoner (<div>)." });
    const subsections = [];
    for (let i = 1; i <= 3; i++) {
        subsections.push(CreateElement("div", section));
    }

    // list
    CreateElement("h3", subsections[0], { innerText: "En uordnet liste (ul) med minst 5 elementer." });
    const ul = CreateElement("ul", subsections[0]);
    for (let i = 1; i <= 11; i++) {
        CreateElement("li", ul, { innerText: `List element nr. ${i}` });
    }

    // button
    CreateElement("h3", subsections[1], { innerText: "En knapp med en interaktiv handling." });
    const button = CreateElement("button", subsections[1], { innerText: "button", onclick: _ => buttonAction(button) });

    // text and input field
    CreateElement("h3", subsections[2], {
        innerText: "Ekstra utfordring (valgfritt)",
    });
    CreateElement("p", subsections[2], {
        innerText: 'En dekorativ ::before og ::after som lager en "boks" rundt teksten.',
    });
    const form = CreateElement("form", subsections[2]);
    CreateElement("label", form, {
        for: "text",
        innerText: "Bruk :focus til å gi en spesialeffekt på et tekstfelt når det er i fokus.",
    });
    CreateElement("input", form, {
        type: "text",
        id: "text",
        name: "text",
    });
}

function buttonAction(button) {
    button.style.backgroundColor = `hsl(${Math.floor(Math.random() * 255) + 1},100%,50%)`;
}
