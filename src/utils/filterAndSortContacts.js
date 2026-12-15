export function filterAndSortContacts(
  contacts,
  activeView,
  searchQuery,
  sortType,
) {
  const visibleContacts = contacts.filter((contact) => {
    if (activeView === "trash") return contact.isDeleted;
    if (contact.isDeleted) return false;
    if (activeView === "favorites") return contact.isFavorite;
    return true;
  });
  const query = searchQuery.toLowerCase().trim();

  return visibleContacts
    .filter((contact) => {
      if (!query) return true;
      const name = contact.fullName || contact.name || "";
      const phoneNumbers = [
        contact.phone,
        ...(Array.isArray(contact.additionalPhones)
          ? contact.additionalPhones.map((phone) => phone?.number)
          : []),
      ];
      return [name, ...phoneNumbers].some(
        (value) =>
          typeof value === "string" &&
          value.toLowerCase().includes(query),
      );
    })
    .sort((a, b) => {
      switch (sortType) {
        case "name-asc":
          return (a.fullName || a.name || "").localeCompare(
            b.fullName || b.name || "",
          );
        case "name-desc":
          return (b.fullName || b.name || "").localeCompare(
            a.fullName || a.name || "",
          );
        case "date-desc":
          return new Date(b.createdAt) - new Date(a.createdAt);
        case "date-asc":
          return new Date(a.createdAt) - new Date(b.createdAt);
        default:
          return 0;
      }
    });
}
