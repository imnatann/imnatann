import { copyFileSync, mkdirSync } from "node:fs"
import { execFileSync } from "node:child_process"
import { fileURLToPath } from "node:url"
process.chdir(fileURLToPath(new URL(".", import.meta.url)))
const build = ".build/playground"
mkdirSync(build + "/demos", {recursive:true})
for (const file of ["group-chat.tsx","agent-graph.tsx","demos/agent-graph.tsx"]) {
  copyFileSync(".build/src/namurui/" + file,build + "/" + file)
}
copyFileSync("playground.tsx",build + "/playground.tsx")
const npm=process.platform==="win32"?"npm.cmd":"npm"
execFileSync(npm,["install","--no-audit","--no-fund","--ignore-scripts","--no-save","--prefix",build,"react@19.2.0","react-dom@19.2.0","esbuild@0.28.2"],{stdio:"inherit",shell:process.platform==="win32"})
execFileSync(process.execPath,[build+"/node_modules/esbuild/bin/esbuild",build+"/playground.tsx","--bundle","--jsx=automatic","--minify","--outfile=../docs/studio.js"],{stdio:"inherit"})
