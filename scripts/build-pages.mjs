import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {build} from 'vite';
import react from '@vitejs/plugin-react';
const root=path.resolve(import.meta.dirname,'..');
const output=path.join(root,'docs');
const origin='https://andrewmadume.github.io/pf-poultry-farm';
const define={__PF_PAGES__:'true'};
await build({root,configFile:false,publicDir:false,plugins:[react()],define,build:{ssr:'github-pages/render.tsx',outDir:'.sites-runtime/pages-ssr',emptyOutDir:true,rollupOptions:{output:{entryFileNames:'render.mjs'}}}});
const {render}=await import(pathToFileURL(path.join(root,'.sites-runtime/pages-ssr/render.mjs')).href);
await build({root:path.join(root,'github-pages'),configFile:false,plugins:[react()],define,base:'/pf-poultry-farm/',publicDir:path.join(root,'public'),build:{outDir:output,emptyOutDir:true}});
const template=await fs.readFile(path.join(output,'index.html'),'utf8');
const routes={'/':'Fresh Eggs & Poultry','/about':'About Us','/products':'Our Products','/farming':'Poultry Farming','/wholesale':'Wholesale Supply','/gallery':'Gallery','/quote':'Request a Quote','/contact':'Contact Us'};
for(const [route,name] of Object.entries(routes)){
 const dir=path.join(output,route.slice(1));await fs.mkdir(dir,{recursive:true});
 const canonical=origin+(route==='/'?'/':route+'/');
 const html=template.replace('<div id="root"></div>','<div id="root">'+render(route)+'</div>').replace(/<title>.*?<\/title>/,'<title>'+name+' | PF Poultry Farm, Nyanga</title>').replace('</head>','<link rel="canonical" href="'+canonical+'"/><meta property="og:url" content="'+canonical+'"/></head>');
 await fs.writeFile(path.join(dir,'index.html'),html);
}
const admin='https://pf-poultry-farm-nyanga.the-tasseoma-1204.chatgpt.site/admin';
await fs.mkdir(path.join(output,'admin'),{recursive:true});
await fs.writeFile(path.join(output,'admin/index.html'),'<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url='+admin+'"><title>Farm administration</title></head><body><p><a href="'+admin+'">Open secure farm administration</a></p></body></html>');
await fs.writeFile(path.join(output,'404.html'),'<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found | PF Poultry Farm</title></head><body style="font:18px Georgia;background:#fff5df;color:#3b281c;padding:10%"><h1>Let’s get you back to the farm.</h1><p>This page could not be found.</p><a href="/pf-poultry-farm/">Visit PF Poultry Farm</a></body></html>');
await fs.writeFile(path.join(output,'.nojekyll'),'');
await fs.writeFile(path.join(output,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /pf-poultry-farm/admin/\nSitemap: '+origin+'/sitemap.xml\n');
await fs.writeFile(path.join(output,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+Object.keys(routes).map(r=>'<url><loc>'+origin+(r==='/'?'/':r+'/')+'</loc></url>').join('')+'</urlset>');
console.log('GitHub Pages build ready: '+output);
