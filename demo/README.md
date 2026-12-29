# NamurUI playground

The profile links to two views of one static React app. The Group Chat replies are scripted in `playground.tsx` and stay in browser memory. Agent Graph uses the library's sample data.

## Update the demo

Use Node.js with npm and Git. From the profile repository root, run these commands to copy the three original NamurUI files into a temporary build folder and rebuild the JavaScript.

```sh
git clone https://github.com/imnatann/namurui.git demo/.build
git -C demo/.build checkout 5c56e3466ba734c89d380671e72fec1c201df391
cd demo
node build.mjs
```

For subsequent builds run `node build.mjs` from this directory. Edit the outer layout in `docs/index.html` and `docs/studio.css`. GitHub Pages serves `docs/` from the main branch. Open `docs/index.html#graph` and `docs/index.html#chat` to test the build locally before committing.

The Inter and Pixelify Sans fonts and React dependencies are bundled locally. Their license notices are in `docs/licenses.txt`.
