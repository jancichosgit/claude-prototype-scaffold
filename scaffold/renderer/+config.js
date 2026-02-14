export default {
  passToClient: ['pageProps', 'routeParams'],
  meta: {
    onRenderClient: { env: { server: false, client: true } },
    onRenderHtml: { env: { server: true, client: false } }
  }
}
