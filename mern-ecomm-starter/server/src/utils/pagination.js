export function paginate(query, { page = 1, limit = 12 } = {}) {
  const p = Math.max(parseInt(page) || 1, 1);
  const l = Math.min(Math.max(parseInt(limit) || 12, 1), 100);
  const skip = (p - 1) * l;
  return { p, l, skip };
}
