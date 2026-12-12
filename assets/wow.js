/* Interactive extras: star sky, class finder, Tajweed lesson, letter tracing, Hifz planner */
(function(){
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,el){return (el||document).querySelector(s);}
function $$(s,el){return Array.prototype.slice.call((el||document).querySelectorAll(s));}
function head(eyebrow,title,lead){return '<div class="tc"><div class="eyebrow eyebrow-light">'+eyebrow+'</div><h2 class="h2 h2-dk">'+title+'</h2><p class="lead lead-dk tc">'+lead+'</p></div>';}

/* Reading progress line */
var bar=document.createElement('div');bar.className='wow-progress';document.body.appendChild(bar);
addEventListener('scroll',function(){var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?scrollY/h:0)+')';},{passive:true});

/* Star sky in the hero. Stars join up around your finger. */
(function(){
  var hero=$('.hero'); if(!hero) return;
  var c=document.createElement('canvas');c.className='wow-sky';c.setAttribute('aria-hidden','true');hero.insertBefore(c,hero.firstChild);
  var x=c.getContext('2d'),w,h,stars=[],p={x:-999,y:-999},seen=true;
  function size(){
    w=hero.offsetWidth;h=hero.offsetHeight;var d=Math.min(devicePixelRatio||1,2);
    c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);
    stars=[];for(var i=0,n=Math.min(120,w*h/8000);i<n;i++)stars.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.18,vy:(Math.random()-.5)*.18,r:Math.random()*2.2+1});
  }
  function star(s){x.beginPath();for(var i=0;i<16;i++){var a=i*Math.PI/8,r=i%2?s.r*.8:s.r*2;x.lineTo(s.x+Math.cos(a)*r,s.y+Math.sin(a)*r);}x.fill();}
  function draw(){
    x.clearRect(0,0,w,h);
    stars.forEach(function(s,i){
      if(!calm){s.x=(s.x+s.vx+w)%w;s.y=(s.y+s.vy+h)%h;}
      var near=Math.hypot(s.x-p.x,s.y-p.y)<140;
      x.fillStyle=near?'#F0CA7A':'rgba(240,202,122,.45)';star(s);
      if(near){x.strokeStyle='rgba(240,202,122,.5)';
        for(var j=0;j<stars.length;j++){var t=stars[j];if(j!==i&&Math.hypot(t.x-p.x,t.y-p.y)<140){x.beginPath();x.moveTo(s.x,s.y);x.lineTo(t.x,t.y);x.globalAlpha=.35;x.stroke();x.globalAlpha=1;}}
      }
    });
  }
  function loop(){if(seen)draw();requestAnimationFrame(loop);}
  function move(e){var r=hero.getBoundingClientRect();p.x=e.clientX-r.left;p.y=e.clientY-r.top;if(calm)draw();}
  hero.addEventListener('pointermove',move);hero.addEventListener('pointerdown',move);
  addEventListener('resize',function(){size();draw();});
  if('IntersectionObserver' in window) new IntersectionObserver(function(e){seen=e[0].isIntersecting;}).observe(hero);
  size(); if(calm)draw(); else loop();
})();

/* Class finder */
$$('[data-wow="finder"]').forEach(function(box){
  var Q=[
    {q:'Who is the class for?',a:[['My child, under 7','young'],['My child, 7 to 17','child'],['Me, I am an adult','adult']]},
    {q:'What matters most right now?',a:[['Reading the Qur\'an well','quran-tajweed'],['Memorising the Qur\'an','hifz'],['Understanding Arabic','arabic'],['Learning about Islam','islamic-studies'],['Maths','maths'],['English','english']]},
    {q:'How many classes a week?',a:[['One','0'],['Two','1'],['Three','2']]}
  ];
  var NAMES={'quran-tajweed':'Quran Recitation & Tajweed','hifz':'Quran Memorisation (Hifz)','arabic':'Arabic Language','islamic-studies':'Islamic Studies (Foundations)','maths':'Mathematics','english':'English'};
  var PLANS=[['Starter','4 classes a month, 30 minutes',[40,55,75,75]],['Regular','8 classes a month, 45 minutes',[60,80,115,115]],['Intensive','12 classes a month, 45 to 60 minutes',[100,130,190,190]]];
  var ans=[];
  box.innerHTML=head('Three taps','Which class <span class="accent">fits you?</span>','Answer three quick questions and see a suggested class and price.')+'<div class="wow-card" aria-live="polite"></div>';
  var card=$('.wow-card',box);
  function price(v){
    var cur=null;try{cur=localStorage.getItem('ia_cur');}catch(e){}
    var codes=['GBP','USD','CAD','AUD'];if(codes.indexOf(cur)<0)cur=(window.IA_CUR&&IA_CUR[iaCountry(IA_TZ)])||'GBP';
    return ['£','$','CA$','A$'][codes.indexOf(cur)]+v[codes.indexOf(cur)];
  }
  function show(){
    var i=ans.length;
    if(i<Q.length){
      card.innerHTML='<div class="wow-step">Question '+(i+1)+' of 3</div><h3>'+Q[i].q+'</h3><div class="wow-opts">'+Q[i].a.map(function(a){return '<button type="button" class="wow-opt" data-v="'+a[1]+'">'+a[0]+'</button>';}).join('')+'</div>';
    }else{
      var plan=PLANS[+ans[2]];
      card.innerHTML='<div class="wow-step">Our suggestion</div><h3 class="wow-big">'+NAMES[ans[1]]+'</h3><p>'+plan[0]+' plan: '+plan[1]+', <strong>'+price(plan[2])+' a month</strong>.'+(ans[0]==='young'?' A parent should be at home and nearby during class, and you can sit in.':'')+'</p><a class="btn-wa" href="apply.html?program='+ans[1]+'">Try this class free</a><button type="button" class="wow-again">Start again</button>';
    }
  }
  card.addEventListener('click',function(e){
    if(e.target.closest('.wow-again')){ans=[];show();return;}
    var b=e.target.closest('.wow-opt');if(b){ans.push(b.getAttribute('data-v'));show();}
  });
  show();
});

/* Tajweed lesson on Surah Al-Ikhlas */
$$('[data-wow="tajweed"]').forEach(function(box){
  var R={q:['Qalqalah','A small bounce on the letter Daal when it has a sukoon, or when you stop on it.'],
         l:['Heavy Laam','The Laam in the name of Allah is read full and heavy here.'],
         i:['Idgham','The Noon merges into the Laam that follows, with no nasal sound.']};
  var V=[[['قُلْ'],['هُوَ'],['ٱللَّهُ','l'],['أَحَدٌ','q']],[['ٱللَّهُ','l'],['ٱلصَّمَدُ','q']],[['لَمْ'],['يَلِدْ','q'],['وَلَمْ'],['يُولَدْ','q']],[['وَلَمْ'],['يَكُن لَّهُۥ','i'],['كُفُوًا'],['أَحَدٌ','q']]];
  box.innerHTML=head('Try a mini lesson','Can you spot the <span class="accent">Tajweed?</span>','Tap a glowing word in Surah Al-Ikhlas to see the rule inside it.')+
    '<div class="wow-card"><div class="wow-ayat" dir="rtl" lang="ar">'+V.map(function(v,n){var words=v.map(function(w){return w[1]?'<button type="button" class="tj tj-'+w[1]+'" data-r="'+w[1]+'">'+w[0]+'</button>':'<span>'+w[0]+'</span>';});var end=words.pop();return words.join(' ')+' <span class="nw">'+end+'&nbsp;<span class="ayah-no">﴿'+'١٢٣٤'[n]+'﴾</span></span>';}).join(' ')+'</div>'+
    '<div class="wow-rule" aria-live="polite">Tap any coloured word.</div></div>';
  var out=$('.wow-rule',box);
  box.addEventListener('click',function(e){var b=e.target.closest('.tj');if(!b)return;var k=b.getAttribute('data-r');
    $$('.tj',box).forEach(function(t){t.classList.toggle('on',t.getAttribute('data-r')===k);});
    out.innerHTML='<strong class="tj-'+k+'">'+R[k][0]+'</strong> '+R[k][1]+' Your teacher will show you how it sounds.';});
});

/* Letter tracing */
$$('[data-wow="trace"]').forEach(function(box){
  var L=[['ا','Alif'],['ب','Ba'],['ت','Ta'],['ج','Jeem'],['د','Dal'],['س','Seen'],['م','Meem']],S=320,cur=0;
  box.innerHTML=head('For little ones','Trace your first <span class="accent">Arabic letter</span>','Hand the phone to your child. Trace the letter with a finger and watch what happens.')+
    '<div class="wow-card"><div class="wow-letters">'+L.map(function(l,i){return '<button type="button" data-i="'+i+'" aria-label="'+l[1]+'">'+l[0]+'</button>';}).join('')+'</div><canvas class="wow-pad" width="320" height="320" aria-label="Letter tracing pad"></canvas><div class="wow-rule" aria-live="polite"></div><button type="button" class="wow-again">Clear</button></div>';
  var c=$('canvas',box),x=c.getContext('2d'),msg=$('.wow-rule',box),ink=document.createElement('canvas'),ix=ink.getContext('2d'),mask,total,hit,on,off,done,down=false,last;
  ink.width=ink.height=S;
  function glyph(g,colour){g.fillStyle=colour;g.font='700 210px Amiri, serif';g.textAlign='center';g.textBaseline='alphabetic';
    var m=g.measureText(L[cur][0]);g.fillText(L[cur][0],S/2,S/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);}
  function reset(){
    ix.clearRect(0,0,S,S);glyph(ix,'#000');var d=ix.getImageData(0,0,S,S).data;mask=[];total=0;hit={};on=0;off=0;done=false;
    for(var y=0;y<S;y+=4)for(var k=0;k<S;k+=4)if(d[(y*S+k)*4+3]>128){mask.push([k,y]);total++;}
    x.clearRect(0,0,S,S);glyph(x,'rgba(240,202,122,.28)');
    msg.textContent='This is '+L[cur][1]+'. Trace over it.';
    $$('.wow-letters button',box).forEach(function(b,i){b.classList.toggle('on',i===cur);});
  }
  function pos(e){var r=c.getBoundingClientRect();return [(e.clientX-r.left)*S/r.width,(e.clientY-r.top)*S/r.height];}
  function paint(a,b){
    x.strokeStyle='#F0CA7A';x.lineWidth=20;x.lineCap='round';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0]+.1,b[1]);x.stroke();
    var n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/6)||1;
    for(var s=0;s<=n;s++){var px=a[0]+(b[0]-a[0])*s/n,py=a[1]+(b[1]-a[1])*s/n;
      var near=false;mask.forEach(function(m,i){var q=Math.hypot(m[0]-px,m[1]-py);if(q<14)hit[i]=1;if(q<18)near=true;});if(near)on++;else off++;}
    if(!done&&off>30&&off>on*.6){msg.textContent='Nearly. Press Clear and stay on the letter.';return;}
    if(!done&&Object.keys(hit).length/total>.8){done=true;msg.innerHTML='<strong>MashaAllah!</strong> You traced '+L[cur][1]+'. ⭐⭐⭐';burst();}
  }
  function burst(){if(calm)return;var r=c.getBoundingClientRect();for(var i=0;i<28;i++){var s=document.createElement('span');s.className='wow-spark';s.textContent='✦';
    s.style.left=(r.left+r.width/2)+'px';s.style.top=(r.top+r.height/2)+'px';s.style.setProperty('--dx',(Math.random()*340-170)+'px');s.style.setProperty('--dy',(Math.random()*340-170)+'px');
    document.body.appendChild(s);setTimeout(function(n){n.remove();},1100,s);}}
  c.addEventListener('pointerdown',function(e){down=true;c.setPointerCapture(e.pointerId);last=pos(e);paint(last,last);});
  c.addEventListener('pointermove',function(e){if(!down)return;var p=pos(e);paint(last,p);last=p;});
  c.addEventListener('pointerup',function(){down=false;});c.addEventListener('pointercancel',function(){down=false;});
  box.addEventListener('click',function(e){var b=e.target.closest('[data-i]');if(b){cur=+b.getAttribute('data-i');reset();}else if(e.target.closest('.wow-again'))reset();});
  if(document.fonts&&document.fonts.load) document.fonts.load('700 210px Amiri','ابتجدسم').then(reset,reset); else reset();
});

/* Hifz planner: Madani mushaf, 15 lines a page */
$$('[data-wow="hifz"]').forEach(function(box){
  var G={mulk:['Surah Al-Mulk',37],amma:['Juz Amma (Juz 30)',345],two:['Juz 29 and 30',645],all:['the whole Qur\'an',9060]};
  box.innerHTML=head('Hifz planner','How long could <span class="accent">it take?</span>','Pick a goal and a daily amount. Small and steady adds up.')+
    '<div class="wow-card"><label class="wow-l">Goal<select class="wow-sel">'+Object.keys(G).map(function(k){return '<option value="'+k+'"'+(k==='amma'?' selected':'')+'>'+G[k][0]+'</option>';}).join('')+'</select></label>'+
    '<label class="wow-l">New lines each day: <b class="v1"></b><input type="range" class="r1" min="1" max="15" value="3"></label>'+
    '<label class="wow-l">Days each week: <b class="v2"></b><input type="range" class="r2" min="1" max="7" value="5"></label>'+
    '<div class="wow-result" aria-live="polite"></div><p class="wow-small">A rough guide only. It does not include revision, and every learner moves at their own pace.</p><a class="btn-wa" href="apply.html?program=hifz">Start Hifz with a free class</a></div>';
  function calc(){
    var g=G[$('select',box).value],l=+$('.r1',box).value,d=+$('.r2',box).value,weeks=Math.ceil(g[1]/(l*d));
    $('.v1',box).textContent=l;$('.v2',box).textContent=d;
    var t=weeks<9?weeks+(weeks===1?' week':' weeks'):weeks<104?'about '+Math.round(weeks/4.345)+' months':'about '+(weeks/52.18).toFixed(1)+' years';
    $('.wow-result',box).innerHTML='<span>'+t+'</span>to memorise '+g[0]+', in sha Allah';
  }
  box.addEventListener('input',calc);calc();
});
})();
