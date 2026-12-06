// Готовит zadachi/fonarik.html из _src/fonarik.html: формулы \( \) → разметка KaTeX.
// Папка _src не публикуется (GitHub Pages/Jekyll пропускает папки с «_»).
// Запуск из корня репозитория: npm i katex && node _src/build-fonarik.js
const fs=require('fs'),katex=require('katex');
let s=fs.readFileSync('_src/fonarik.html','utf8'),n=0;
const [head,body]=s.split('</head>');
const out=body.replace(/\\\(([\s\S]*?)\\\)/g,(_,t)=>{n++;return katex.renderToString(t,{throwOnError:true,output:'htmlAndMathml',strict:'ignore'})});
fs.writeFileSync('zadachi/fonarik.html',head+'</head>'+out);
console.log('Формул:',n);
