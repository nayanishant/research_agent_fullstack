import { auth } from "@/auth"


export default auth((req) => {
  const isLoggedIn = !!req.auth
  const isChatRoute = req.nextUrl.pathname.startsWith('/chat')
  const isLoginRoute = req.nextUrl.pathname.startsWith('/login')

  if (isChatRoute && !isLoggedIn) {
    return Response.redirect(new URL('/login', req.nextUrl))
  }

  if (isLoginRoute && isLoggedIn) {
    return Response.redirect(new URL('/chat', req.nextUrl))
  }
})

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
