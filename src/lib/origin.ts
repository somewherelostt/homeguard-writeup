import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

// Share images need an absolute URL; the site has no fixed domain, so read it per request.
export const getOrigin = createIsomorphicFn()
  .server(() => {
    const url = new URL(getRequest().url);
    const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    return `${local ? url.protocol : "https:"}//${url.host}`;
  })
  .client(() => window.location.origin);
