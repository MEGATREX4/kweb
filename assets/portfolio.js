function createPortfolioCard(item) {
    const card = document.createElement("figure");
    card.classList.add(
        item.layout,
        "portfolio-card",
        "border-[#2554bb]",
        "border-2",
        "border-dashed",
        "rounded"
    );

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.alt;
    image.loading = "lazy";

    const caption = document.createElement("figcaption");

    const title = document.createElement("h3");
    title.textContent = item.title;

    const description = document.createElement("p");
    description.textContent = item.description;

    caption.append(title, description);
    card.append(image, caption);

    return card;
}