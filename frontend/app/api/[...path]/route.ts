import {NextRequest} from 'next/server';
export const dynamic='force-dynamic';
async function proxy(req:NextRequest,{params}:{params:Promise<{path:string[]}>}){
 const {path}=await params; const p=path.join('/');
 if(!/^(auth\/(request|verify|logout)|me|students(\/[^/]+)?)$/.test(p))return new Response(null,{status:404});
 if(req.method!=='GET' && req.headers.get('origin')!==req.nextUrl.origin)return new Response(null,{status:403});
 const base=process.env.BACKEND_URL, secret=process.env.PROXY_SECRET;
 if(!base||!secret)return Response.json({detail:'Service not configured'},{status:503});
 try{const upstream=await fetch(base.replace(/\/$/,'')+'/'+path.map(encodeURIComponent).join('/'),{method:req.method,headers:{'content-type':'application/json','cookie':req.headers.get('cookie')||'','x-proxy-secret':secret},body:req.method==='GET'?undefined:await req.text(),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(55000)});
 const headers=new Headers({'content-type':'application/json','cache-control':'no-store'}); const cookie=upstream.headers.get('set-cookie');if(cookie)headers.set('set-cookie',cookie);return new Response(await upstream.text(),{status:upstream.status,headers});}catch{return Response.json({detail:'Service temporarily unavailable. Please retry.'},{status:503});}
}
export {proxy as GET,proxy as POST,proxy as PATCH};
