import { mkdir, writeFile, stat, unlink } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { pages } from "../src/pages.mjs";
const root=process.cwd(),out=path.join(root,"dist"),pub=path.join(root,"public");
const raw="https://raw.githubusercontent.com/sjdpluse/res-design/main/";
const projects=[["belal","for me/project thumnails/belal.png"],["fsa","for me/project thumnails/fsa.png"],["muslimy","for me/project thumnails/muslimy.png"],["pakat","for me/project thumnails/pakat.png"],["rava","for me/project thumnails/rava.png"],["saraf","for me/project thumnails/saraf.png"],["savor","for me/project thumnails/savor.png"],["sepedaar","for me/project thumnails/sepedaar foundation.png"],["vic","for me/project thumnails/vic.png"]];
const certificates=[["cs50-python","for me/certificate/harvard cs50 certifacte.png"],["gemini-faculty","for me/certificate/gemini faculty certifacate.png"],["school-graduation","for me/certificate/12th grade graduation certifacte.png"]];
const deviceFrameSource="for me/project thumnails/device-mbp-16-lower-nonotch.png";
const kb=n=>(n/1024).toFixed(1)+" KB";
async function download(relative){const url=raw+relative.split("/").map(encodeURIComponent).join("/");const res=await fetch(url,{redirect:"follow",headers:{"User-Agent":"SJDPlus-Portfolio-Build"}});if(!res.ok)throw new Error("Could not download source asset ("+res.status+"): "+relative);return Buffer.from(await res.arrayBuffer())}
async function optimize(buffer,output,label,{widths,qualities,maxBytes}){let best;for(const width of widths){for(const quality of qualities){best=await sharp(buffer).rotate().resize({width,withoutEnlargement:true}).webp({quality,effort:5,smartSubsample:true}).toBuffer();if(best.length<=maxBytes)break}if(best.length<=maxBytes)break}await mkdir(path.dirname(output),{recursive:true});await writeFile(output,best);console.log(label+" | "+kb(buffer.length)+" → "+kb(best.length)+" | -"+Math.max(0,100-best.length/buffer.length*100).toFixed(0)+"%")}
async function copyPublic(from,to){const {readdir,copyFile}=await import("node:fs/promises");await mkdir(to,{recursive:true});for(const item of await readdir(from,{withFileTypes:true})){const a=path.join(from,item.name),b=path.join(to,item.name);if(item.isDirectory())await copyPublic(a,b);else await copyFile(a,b)}}

async function makeIcons(source,outDir){
  const write=async(name,buf)=>{await writeFile(path.join(outDir,name),buf);console.log("Icon: "+name+" ("+kb(buf.length)+")")};
  const base=(size)=>sharp(source).rotate().resize(size,size,{fit:"cover",position:sharp.strategy.attention});
  const round=async(size)=>base(size).composite([{input:Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${size/2}"/></svg>`),blend:"dest-in"}]).png({compressionLevel:9}).toBuffer();
  const p32=await round(32);
  await write("favicon-32.png",p32);
  await write("favicon-48.png",await round(48));
  await write("icon-192.png",await round(192));
  await write("icon-512.png",await round(512));
  await write("apple-touch-icon.png",await base(180).png({compressionLevel:9}).toBuffer());
  // favicon.ico = single 32x32 PNG image wrapped in an ICO container (for crawlers / legacy requests)
  const head=Buffer.alloc(22);head.writeUInt16LE(0,0);head.writeUInt16LE(1,2);head.writeUInt16LE(1,4);head[6]=32;head[7]=32;head.writeUInt16LE(1,10);head.writeUInt16LE(32,12);head.writeUInt32LE(p32.length,14);head.writeUInt32LE(22,18);
  await write("favicon.ico",Buffer.concat([head,p32]));
}
async function main(){await mkdir(out,{recursive:true});await copyPublic(pub,out);const images=path.join(out,"assets/images");
const cvPath=path.join(out,"assets/documents/SJDplus-CV.pdf"),cv=await download("for me/SJDplus-CV.pdf");await mkdir(path.dirname(cvPath),{recursive:true});await writeFile(cvPath,cv);console.log("CV | "+kb(cv.length)+" | latest source copy");
const cvPreview=await download("for me/pv.jpg");await optimize(cvPreview,path.join(images,"cv-preview.webp"),"CV preview",{widths:[1100,1000,900],qualities:[86,82,78,74],maxBytes:260000});
const cvPreviewSource=path.join(images,"cv-preview.jpg");await unlink(cvPreviewSource);
const deviceFrame=await download(deviceFrameSource),deviceFramePath=path.join(images,"device-mbp-16-lower-nonotch.png");await mkdir(path.dirname(deviceFramePath),{recursive:true});await writeFile(deviceFramePath,await sharp(deviceFrame).png({compressionLevel:9}).toBuffer());console.log("MacBook device frame copied: "+kb(deviceFrame.length));
const profile=await download("for me/profile/profile.png");await optimize(profile,path.join(images,"profile.webp"),"Profile",{widths:[1000,820,680],qualities:[84,80,76,72,68],maxBytes:320000});await makeIcons(profile,out);
for(const [slug,source] of projects){const data=await download(source);await optimize(data,path.join(images,"projects",slug+".webp"),slug,{widths:[1600,1400,1200,960,800],qualities:[84,80,76,72,68],maxBytes:500000})}
for(const [slug,source] of certificates){const data=await download(source);await optimize(data,path.join(images,"certificates",slug+".webp"),slug,{widths:[2200,1900,1600,1400],qualities:[90,88,85,82,78],maxBytes:900000})}
const video=await download("for me/vedio/sajad-studio.mp4"),videoPath=path.join(out,"assets/media/sajad-studio.mp4");await mkdir(path.dirname(videoPath),{recursive:true});await writeFile(videoPath,video);console.log("Original video copied without re-encoding: "+kb(video.length));for(const [file,render] of pages){const target=path.join(out,file);await mkdir(path.dirname(target),{recursive:true});await writeFile(target,render());console.log("Page: "+file)}
const urls=pages.map(([f])=>f).filter(f=>!f.startsWith("404")&&!f.includes("success")).map(f=>"https://sjdplus.pages.dev/"+f.replace(/index\.html$/,""));
await writeFile(path.join(out,"sitemap.xml"),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>"<url><loc>"+u+"</loc></url>").join("\n")+"\n</urlset>\n");
console.log("Portfolio build complete: dist/")}
main().catch(e=>{console.error(e);process.exitCode=1});