import {createServerClient, type CookieOptions} from '@supabase/ssr';import {NextResponse,type NextRequest} from 'next/server';
export async function middleware(request:NextRequest){
 let response=NextResponse.next({request});const url=process.env.NEXT_PUBLIC_SUPABASE_URL;const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(!url||!key){/* No Supabase configured: /admin serves the browser-local demo workspace (see app/admin/layout.tsx). Auth is enforced as soon as Supabase is configured. */return response}
 const supabase=createServerClient(url,key,{cookies:{getAll:()=>request.cookies.getAll(),setAll(values: { name: string; value: string; options: CookieOptions }[]){values.forEach(({name,value})=>request.cookies.set(name,value));response=NextResponse.next({request});values.forEach(({name,value,options})=>response.cookies.set(name,value,options))}}});
 const{data:{user}}=await supabase.auth.getUser();
 if(request.nextUrl.pathname.startsWith('/admin')){
  if(!user){const target=new URL('/account/login',request.url);target.searchParams.set('next',request.nextUrl.pathname);return NextResponse.redirect(target)}
  const{data:profile}=await supabase.from('profiles').select('role').eq('id',user.id).maybeSingle();
  if(profile?.role!=='admin')return NextResponse.redirect(new URL('/',request.url));
 }
 return response;
}
export const config={matcher:['/admin/:path*']};
