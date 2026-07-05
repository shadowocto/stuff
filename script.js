const IMAGES = ["stars1", "stars2", "stars3", "stars4"];
const stars = document.getElementById("logo").querySelectorAll("img")[1];
let starIndex = 0;

function createLinkElement(link) {
    const expand = !!link.sublinks;

    const linkElement = document.createElement(
        expand ? "div" : "a"
    );

    const icon = document.createElement("img");
    icon.src = `./img/icons/${link.icon}.png`;
    linkElement.appendChild(icon);
    linkElement.appendChild(document.createTextNode(link.name));

    if (expand) {
        linkElement.classList.add("expand-link");

        const expand = document.createElement("div");
        expand.classList.add("expand");

        for (const sublink of link.sublinks)
            expand.appendChild(createLinkElement(sublink));

        linkElement.appendChild(expand);
    }
    else {
        linkElement.href = link.link;
        linkElement.target = "#";

        if (!!link.comment) {
            const comment = document.createElement("p");
            comment.innerText = link.comment;
            linkElement.appendChild(comment);
        }
    }

    return linkElement;
}

async function loadLinks() {
    const center = document.querySelector(".center");

    const req = await fetch(`./links.json`);
    const data = await req.json();

    for (const sectionName in data) {
        const section = data[sectionName];

        const sectionElement = document.createElement("div");
        sectionElement.classList.add("section");
        const titleElement = document.createElement("b");
        titleElement.innerText = sectionName;
        sectionElement.appendChild(titleElement);

        for (const link of section)
            sectionElement.appendChild(createLinkElement(link));

       center.appendChild(sectionElement);
    }

    const credit = document.createElement("p");
    credit.innerText = "shadowocto.dev";
    center.appendChild(credit);
}

function updateStars() {
    stars.src = `./img/logo/${IMAGES[starIndex++ >= IMAGES.length - 1 ? starIndex = 0 : starIndex]}.png`;
}

setInterval(updateStars, 180);
_ = loadLinks();