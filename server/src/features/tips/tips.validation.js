export function validateTipPayload(body = {}) {
  const title = String(body.title || '').trim();
  const category = String(body.category || 'General Health').trim();
  const summary = String(body.summary || '').trim();
  const content = String(body.content || '').trim();
  const isPublished = body.isPublished === undefined ? true : Boolean(body.isPublished);

  if (!title || !summary || !content) {
    const err = new Error('Title, summary, and content are required');
    err.status = 400;
    throw err;
  }

  return { title, category, summary, content, isPublished };
}
