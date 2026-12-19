// Magic Squares, the web copy: a symmetric word square and a 4×4 magic square from a word.
(function(){
  var root=document.querySelector('[data-squares]');if(!root)return;
  var form=root.querySelector('form'),field=root.querySelector('input'),
      lg=root.querySelector('.sq-letters'),ng=root.querySelector('.sq-numbers'),
      lcap=root.querySelector('.sq-lcap'),ncap=root.querySelector('.sq-ncap');
  var DURER=[[16,3,2,13],[5,10,11,8],[9,6,7,12],[4,15,14,1]];
  var lex=null,pre={},rank={},FILL={3:600,4:1600,5:2400};
  function load(){if(lex)return Promise.resolve();return fetch('words.json').then(function(r){return r.json()}).then(function(raw){lex=raw;Object.keys(raw).forEach(function(k){var n=+k,p={};raw[k].forEach(function(w,i){rank[w]=i});raw[k].slice(0,FILL[n]||raw[k].length).forEach(function(w){for(var l=0;l<=n;l++){var s=w.slice(0,l);(p[s]=p[s]||[]).push(w)}});pre[n]=p})})}
  function solve(seed){var n=seed.length,p=pre[n];if(!p||n<3)return null;var rows=[seed],budget=40000;
    function cands(x){var c=(p[x]||[]).slice();c.sort(function(a,b){return (rank[a]+Math.random()*400)-(rank[b]+Math.random()*400)});return c}
    function search(){if(--budget<0)return false;var k=rows.length;if(k===n)return true;var prefix=rows.map(function(r){return r[k]}).join('');
      var c=cands(prefix);for(var i=0;i<c.length;i++){var w=c[i];if(k&&rows.indexOf(w)>=0)continue;var ok=true;
        for(var j=k+1;j<n;j++){if(!p[rows.map(function(r){return r[j]}).join('')+w[j]]){ok=false;break}}
        if(!ok)continue;rows.push(w);if(search())return true;rows.pop()}return false}
    return search()?rows:null}
  function value(t){var s=0;t.toLowerCase().replace(/[^a-z]/g,'').split('').forEach(function(c){s+=c.charCodeAt(0)-96});return s}
  function magic(s){return [[s-20,1,12,7],[11,8,s-21,2],[5,10,3,s-18],[4,s-19,6,9]]}
  function draw(el,rows,n,hot){el.style.setProperty('--n',n);el.innerHTML='';rows.forEach(function(r,i){for(var j=0;j<n;j++){var c=document.createElement('span');c.textContent=r[j];c.style.setProperty('--d',(i+j)*70+'ms');if(hot&&hot(i,j))c.className='hot';el.appendChild(c)}});el.classList.remove('in');void el.offsetWidth;el.classList.add('in')}
  function show(word){word=(word||'').toLowerCase().replace(/[^a-z]/g,'');
    if(word.length<3||word.length>5){lcap.textContent='Three, four or five letters.';return}
    load().then(function(){var sq=solve(word),t=0;while(!sq&&t++<4)sq=solve(word);
      if(sq){draw(lg,sq.map(function(r){return r.toUpperCase()}),word.length,function(i,j){return i===j});lcap.textContent='Reads the same across as down.'}
      else{lcap.textContent='No square closes on '+word.toUpperCase()+'. Try another word.'}
      var v=value(word),s=v<34?v*2:v;draw(ng,magic(s),4);ncap.textContent=word.toUpperCase()+' = '+v+(v<34?', doubled to '+s:'')+'. Every line makes '+s+'.'})}
  draw(ng,DURER,4,function(i,j){return i===3&&(j===1||j===2)});
  form.addEventListener('submit',function(e){e.preventDefault();field.blur();show(field.value)});
  window.__squares={solve:solve,load:load,show:show};
})();
