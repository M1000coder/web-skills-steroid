const fs=require("fs"),path=require("path");const root=path.join(__dirname,"..");let fails=0;const ok=(c,m)=>{if(!c){console.error("FAIL",m);fails++}};
const skills=fs.readdirSync(path.join(root,"skills"));ok(skills.length===10,"10 skills");
for(const n of skills){ok(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(n)&&n.length<=64&&!n.includes("claude")&&!n.includes("anthropic"),"name "+n);
const t=fs.readFileSync(path.join(root,"skills",n,"SKILL.md"),"utf8");
ok(t.startsWith("---\nname: "+n+"\n"),"frontmatter name "+n);
const m=t.match(/description: "([^"]+)"/);ok(m&&m[1].length>=30&&m[1].length<=1024,"description "+n);
for(const h of ["## Inputs","## Procedure","## Output format","## Guardrails","## Example request"])ok(t.includes(h),h+" "+n);
ok((t.match(/^\d+\. /gm)||[]).length>=5,"steps "+n);ok(!/copyright \(c\)|MIT License/i.test(t),"no licence text in skill "+n);}
for(const f of ["README.md","LICENSE","index.html","install.sh",".claude-plugin/plugin.json","assets/hero.svg","social-preview.png"])ok(fs.existsSync(path.join(root,f)),f);
JSON.parse(fs.readFileSync(path.join(root,".claude-plugin/plugin.json"),"utf8"));
ok(!/copyright \(c\)/i.test(fs.readFileSync(path.join(root,"README.md"),"utf8")),"no copyright in README");
console.log(fails?fails+" failures":"all tests passed ("+skills.length+" skills)");process.exit(fails?1:0);
