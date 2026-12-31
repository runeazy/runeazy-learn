// While a release has two versions answering, a page from one can ask the other for its files and get
// none, and opens without styles or scripts. Then it loads itself again, once: a page that is already
// a reload is left alone. Nothing is kept in the browser to know that. A part that goes missing later,
// in an open page, is left alone too. A file, not inline, so that a
// Content-Security-Policy needs no hash for it.
{
  const files = new URL('assets/', document.currentScript.src).href
  addEventListener(
    'error',
    ({ target }) => {
      const file = target?.src || target?.href
      if (document.readyState === 'complete') return
      if (typeof file !== 'string' || !file.startsWith(files)) return
      if (performance.getEntriesByType('navigation')[0]?.type === 'reload') return
      setTimeout(() => location.reload(), 2000)
    },
    true, // A file's error doesn't bubble.
  )
}
