import { NextResponse } from 'next/server';
export function middleware(request){const ok=request.cookies.get('mafhh_demo_auth')?.value==='demo-session';if(!ok)return NextResponse.redirect(new URL('/login',request.url));return NextResponse.next();}
export const config={matcher:['/']};
