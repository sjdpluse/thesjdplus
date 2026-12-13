import { mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { pages } from "../src/pages.mjs";
const root=process.cwd(),out=path.join(root,"dist"),pub=path.join(root,"public");
const raw="https://raw.githubusercontent.com/sjdpluse/res-design/main/";
const projects=[["belal","for me/project thumnails/belal.png"],["fsa","for me/project thumnails/fsa.png"],["muslimy","for me/project thumnails/muslimy.png"],["pakat","for me/project thumnails/pakat.png"],["rava","for me/project thumnails/rava.png"],["saraf","for me/project thumnails/saraf.png"],["savor","for me/project thumnails/savor.png"],["sepedaar","for me/project thumnails/sepedaar foundation.png"],["vic","for me/project thumnails/vic.png"]];
const certificates=[["cs50-python","for me/certificate/harvard cs50 certifacte.png"],["gemini-faculty","for me/certificate/gemini faculty certifacate.png"],["school-graduation","for me/certificate/12th grade graduation certifacte.png"]];
const kb=n=>(n/1024).toFixed(1)+" KB";
async function download(relative){const url=raw+relative.split("/").map(encodeURIComponent).join("/");const res=await fetch(url,{redirect:"follow",headers:{"User-Agent":"SJDPlus-Portfolio-Build"}});if(!res.ok)throw new Error("Could not download source asset ("+res.status+"): "+relative);return Buffer.from(await res.arrayBuffer())}
async function optimize(buffer,output,label,{widths,qualities,maxBytes}){let best;for(const width of widths){for(const quality of qualities){best=await sharp(buffer).rotate().resize({width,withoutEnlargement:true}).webp({quality,effort:5,smartSubsample:true}).toBuffer();if(best.length<=maxBytes)break}if(best.length<=maxBytes)break}await mkdir(path.dirname(output),{recursive:true});await writeFile(output,best);console.log(label+" | "+kb(buffer.length)+" → "+kb(best.length)+" | -"+Math.max(0,100-best.length/buffer.length*100).toFixed(0)+"%")}
async function copyPublic(from,to){const {readdir,copyFile}=await import("node:fs/promises");await mkdir(to,{recursive:true});for(const item of await readdir(from,{withFileTypes:true})){const a=path.join(from,item.name),b=path.join(to,item.name);if(item.isDirectory())await copyPublic(a,b);else await copyFile(a,b)}}
async function main(){await mkdir(out,{recursive:true});await copyPublic(pub,out);const images=path.join(out,"assets/images");
const profile=await download("for me/profile/profile.png");await optimize(profile,path.join(images,"profile.webp"),"Profile",{widths:[1000,820,680],qualities:[84,80,76,72,68],maxBytes:320000});
for(const [slug,source] of projects){const data=await download(source);await optimize(data,path.join(images,"projects",slug+".webp"),slug,{widths:[1600,1400,1200,960,800],qualities:[84,80,76,72,68],maxBytes:500000})}
for(const [slug,source] of certificates){const data=await download(source);await optimize(data,path.join(images,"certificates",slug+".webp"),slug,{widths:[2200,1900,1600,1400],qualities:[90,88,85,82,78],maxBytes:900000})}
const video=await download("for me/vedio/sajad-studio.mp4"),videoPath=path.join(out,"assets/media/sajad-studio.mp4");await mkdir(path.dirname(videoPath),{recursive:true});await writeFile(videoPath,video);console.log("Original video copied without re-encoding: "+kb(video.length));for(const [file,render] of pages){const target=path.join(out,file);await mkdir(path.dirname(target),{recursive:true});await writeFile(target,render());console.log("Page: "+file)}
console.log("Portfolio build complete: dist/")}
main().catch(e=>{console.error(e);process.exitCode=1});