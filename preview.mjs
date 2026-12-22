import fs from 'node:fs'
const assets=fs.readdirSync('dist/assets')
const read=ext=>fs.readFileSync('dist/assets/'+assets.find(a=>a.endsWith(ext)))
const css=read('.css').toString().replace(/\/assets\/[\w.-]+\.woff2/g,'data:font/woff2;base64,'+read('.woff2').toString('base64'))
const js=read('.js').toString().replace(/<\/script/gi,'<\\/script')
const pdf=fs.readFileSync('public/Certificate.pdf').toString('base64')
const embed='<a hidden id="embedded-pdf"></a><script>document.getElementById("embedded-pdf").href=URL.createObjectURL(new Blob([Uint8Array.from(atob("'+pdf+'"),c=>c.charCodeAt(0))],{type:"application/pdf"}))</script>'
fs.writeFileSync('Meet-Katlana.html',fs.readFileSync('index.html','utf8').replace('<body>','<body>'+embed).replace('</head>',()=>'<style>'+css+'</style></head>').replace('<script type="module" src="/src/main.tsx"></script>',()=>'<script type="module">'+js+'</script>'))
