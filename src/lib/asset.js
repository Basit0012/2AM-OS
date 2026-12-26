/** The address of a file in `public/`, wherever the site is hosted: at the top of a domain or in a folder. */
export const asset = (path) => (/^https?:/.test(path) ? path : import.meta.env.BASE_URL + path.replace(/^\//, ''))
