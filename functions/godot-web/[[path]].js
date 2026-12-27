/* Godot redesign preview lives on its own separate address for now.
   It must not be combined with the main game domain. */
export async function onRequest() {
  return new Response('Not found', {
    status: 404,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
  });
}
