// Old links and bookmarks ending in .html still open; this drops the ending from the address bar.
if (location.protocol !== "file:" && location.pathname.endsWith(".html"))
  history.replaceState(null, "", location.pathname.replace(/(index)?\.html$/, "") + location.search + location.hash);
