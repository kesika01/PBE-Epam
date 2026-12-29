import type { createBrowserRouter, Location } from 'react-router-dom'
import type { IRouterContext, Link } from '@epam/uui-core'

type DataRouter = ReturnType<typeof createBrowserRouter>

const toSearch = (link: Link) => link.search ?? (link.query ? `?${new URLSearchParams(link.query)}` : '')
const toPath = (link: Link | string) => (typeof link === 'string' ? link : `${link.pathname}${toSearch(link)}${link.hash ?? ''}`)
const toLink = ({ pathname, search, hash, key, state }: Location): Link => ({ pathname, search, hash, key, state })

/** Lets UUI components (`link` prop on buttons, etc.) navigate through React Router. */
export function createUuiRouter(router: DataRouter): IRouterContext {
  return {
    getCurrentLink: () => toLink(router.state.location),
    redirect: (link) => {
      if (link) void router.navigate(toPath(link))
    },
    transfer: (link) => void router.navigate(toPath(link), { replace: true }),
    isActive: (link) => router.state.location.pathname === link.pathname,
    createHref: (link) => router.createHref({ pathname: link.pathname, search: toSearch(link), hash: link.hash ?? '', state: null, key: 'default' }),
    listen: (listener) => router.subscribe((state) => listener(toLink(state.location))),
    block: () => () => {},
  }
}
