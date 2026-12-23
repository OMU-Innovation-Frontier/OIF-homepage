type CardLayout = "paired" | "wide" | "text";

export function arrangeCards<T>(entries: T[], hasPhoto: (entry: T) => boolean) {
  const cards: { entry: T; layout: CardLayout }[] = [];
  for (const entry of entries) {
    const previous = cards.at(-1);
    if (!hasPhoto(entry)) {
      cards.push({ entry, layout: "text" });
    } else if (previous?.layout === "wide") {
      previous.layout = "paired";
      cards.push({ entry, layout: "paired" });
    } else {
      cards.push({ entry, layout: "wide" });
    }
  }
  return cards;
}
