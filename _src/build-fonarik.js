// Готовит zadachi/fonarik.html из _src/fonarik.html: формулы \( \) → MathML.
// Папка _src не публикуется (GitHub Pages/Jekyll пропускает папки с «_»).
// Запуск из корня: npm i katex && node _src/build-fonarik.js
const fs=require('fs'),katex=require('katex');
const escapeText=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function linearMath(t) {
  // The expressions on this page use only these TeX commands. Fail rather than
  // silently representing a newly added unsupported expression incorrectly.
  const text=t.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g,'($1)/($2)')
    .replace(/\^\\circ/g,'°').replace(/\^2/g,'²').replace(/_\{\\min\}/g,'ₘᵢₙ')
    .replace(/\\alpha\b/g,'α').replace(/\\cdot\b/g,'·').replace(/\\quad\b/g,' ')
    .replace(/\\(sin|cos)\b/g,'$1 ');
  if(/[\\{}_^]/.test(text)) throw new Error('Unsupported MathML fallback: '+t);
  return escapeText(text);
}
const s=fs.readFileSync('_src/fonarik.html','utf8');
let n=0;
const [head,body]=s.split('</head>');
const out=body.replace(/\\\(([\s\S]*?)\\\)/g,(_,t)=>{
  n++;
  const math=katex.renderToString(t,{throwOnError:true,output:'mathml',strict:'ignore'});
  return '<span class="native-formula">'+math+'<span class="formula-fallback">'+linearMath(t)+'</span></span>';
});
fs.writeFileSync('zadachi/fonarik.html',head+'</head>'+out);
console.log('Формул:',n);
