import { main, CreateElement } from "./helperFunctions.js";

export function Init() {
    CreateElement("h1", main, { innerText: "Pseudo Elements" });

    const ul = CreateElement("ul", main);
    for (let i = 0; i < 5; i++) {
        CreateElement("li", ul, { innerText: "List Element" });
    }

    const section = CreateElement("section", main);
    for (let i = 1; i <= 3; i++) {
        CreateElement("div", section, { innerText: `${i}. div` });
    }

    CreateElement("button", main, { innerText: "button" });
}
