#!/usr/bin/env node
// Posting package for a finished story: titles, TikTok captions, hashtags, pinned comment, description, call to action.
//   node post.js stories/daniel        writes stories/daniel/POSTING.md (and prints it)
// The words come from the story's config.json "post" block, written per video; anything missing falls back to the
// hook line and the narration so every video still gets a usable package.
const fs=require("fs"),path=require("path");
const STORY=path.resolve(process.argv[2]||".");
const CFG=JSON.parse(fs.readFileSync(path.join(STORY,"config.json")));
const lines=fs.existsSync(path.join(STORY,"lines.json"))?JSON.parse(fs.readFileSync(path.join(STORY,"lines.json"))):[];
const tm=fs.existsSync(path.join(STORY,"tm.json"))?JSON.parse(fs.readFileSync(path.join(STORY,"tm.json"))):null;
const P=CFG.post||{},hook=(CFG.hook||"").replace(/<br>/g," ");
const title=CFG.title||CFG.output||path.basename(STORY);
const titles=P.titles||[hook||title,title,lines[0]||title];
const captions=P.captions||[lines[0]||hook,hook+" (watch to the end)",lines[lines.length-1]||title];
const tags=(P.hashtags||["#biblestory","#bibletok","#faith","#animation","#christiantiktok"]).slice(0,8);
const secs=tm?(CFG.lead??.35)+tm.total+(CFG.tail??1.6):null;
const md=`# Posting package: ${titles[0]}

Video: ${CFG.output||path.basename(STORY)}${secs?` (${secs.toFixed(1)} s, ${CFG.format||"vertical"})`:""}

## Titles
${titles.map((t,i)=>`${i+1}. ${t}`).join("\n")}

## TikTok captions
${captions.map((t,i)=>`${i+1}. ${t}`).join("\n")}

## Hashtags
${tags.join(" ")}

## Pinned comment
${P.pinned||"What part of this story speaks to you most? 👇"}

## Description
${P.description||lines.slice(0,2).join(" ")}

## Call to action
${P.cta||"Follow for more animated Bible stories."}

## Tracking tags (for analytics/videos.csv)
${Object.entries(P.meta||{}).map(([k,v])=>`- ${k}: ${v}`).join("\n")||"- (none)"}
`;
fs.writeFileSync(path.join(STORY,"POSTING.md"),md);console.log(md);
