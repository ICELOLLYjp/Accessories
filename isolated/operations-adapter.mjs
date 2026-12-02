// Existing IDs and quantity fields only; no name/catalog edits or live imports.
export function createAccessoryOperations(client) {
  const submit = (action, sourceId, revision, lines) => client.submit({ action, sourceId, expected: { accessory: revision }, lines: lines.map(l => ({ ...l, stock: 'accessory' })) });
  return Object.freeze({
    manual: (sourceId, revision, sku, expectedQuantity, quantity) => submit('manual', sourceId, revision, [{ sku, expectedQuantity, quantity }]),
    count: (sourceId, revision, lines) => submit('count', sourceId, revision, lines),
    pending: client.pending, lookup: client.lookup, retry: client.retry
  });
}
