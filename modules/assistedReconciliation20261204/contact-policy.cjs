// Company-private contacts are people, not unique mailbox identities.
exports.isDuplicateContact = function isDuplicateContact(existing, incoming) {
  const text = value => String(value || '').trim().replace(/\s+/g, ' ').toLowerCase();
  if (existing.archivedAt || existing.id === incoming.id) return false;
  if (text(existing.name) !== text(incoming.name)) return false;
  const email = text(incoming.email);
  const phone = value => String(value || '').replace(/\D/g, '');
  return Boolean((email && text(existing.email) === email) ||
    (phone(incoming.phone) && phone(existing.phone) === phone(incoming.phone)));
};
