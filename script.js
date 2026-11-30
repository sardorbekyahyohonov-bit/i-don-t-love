(function(){
https://script.google.com/macros/s/AKfycbyN9m_ULK2oO4T1QAdvHMU0znLAFygPNPZuHMkErOxwqthlex5LHaWBOGsoBzwC6mdK3Q/exec
  var SHEETS_URL='ВСТАВЬ_СЮДА_URL';

  function track(ev){
    if(SHEETS_URL.indexOf('http')!==0)return;
    try{
      var dev=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?'телефон':'компьютер';
      fetch(SHEETS_URL+'?event='+encodeURIComponent(ev)+'&device='+encodeURIComponent(dev),
        {method:'GET',mode:'no-cors',keepalive:true});
    }catch(e){}
  }
  track('Зашла на сайт');

  var env=document.getElementById('env'),hint=document.getElementById('hint');
  var noBtn=document.getElementById('no'),small=document.getElementById('small');
  var opened=false,noCount=0;

  function show(id){
    document.querySelectorAll('.scene').forEach(function(s){s.classList.remove('on')});
    if(id==='g'){setTimeout(startGalaxy,600);return}
    setTimeout(function(){document.getElementById(id).classList.add('on')},550);
  }
  document.getElementById('surprise').addEventListener('click',function(){track('Нажала «Сюрприз для тебя»');show('g')});

  var PHOTO=window.PHOTO_DATA;
  var gStarted=false;
  function startGalaxy(){
    var box=document.getElementById('galaxy');box.classList.add('on');
    if(gStarted)return;gStarted=true;
    var cv=document.getElementById('gc'),ctx=cv.getContext('2d'),gtext=document.getElementById('gtext');
    var W,H,dpr=Math.min(window.devicePixelRatio||1,2);
    function size(){W=window.innerWidth;H=window.innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
    size();window.addEventListener('resize',size);
    var P=[],morph=false,m=0,rot=0;
    var img=new Image();
    img.onload=function(){
      var cols=90,rows=Math.round(cols*img.height/img.width);
      var oc=document.createElement('canvas');oc.width=cols;oc.height=rows;
      var ox=oc.getContext('2d');ox.drawImage(img,0,0,cols,rows);
      var d=ox.getImageData(0,0,cols,rows).data;
      for(var y=0;y<rows;y++)for(var x=0;x<cols;x++){
        var k=(y*cols+x)*4,arm=Math.floor(Math.random()*3);
        var r=Math.pow(Math.random(),.65);
        var spread=(Math.random()-.5)*(1.1-r*.6);
        P.push({tx:x-cols/2,ty:y-rows/2,cr:d[k],cg:d[k+1],cb:d[k+2],
          r:r,a:arm*2.0944+r*5+spread,w:.0016/(r+.12),dl:Math.random(),
          gr:200+Math.random()*55,gg:200+Math.random()*40,gb:255,
          s:Math.random()*1.2+.5,tw:Math.random()*6});
      }
      cols_=cols;rows_=rows;
    };
    var cols_=1,rows_=1;
    img.src=PHOTO;
    cv.addEventListener('click',function(){if(!morph&&P.length){morph=true;track('Нажала на галактику (фото)');gtext.classList.add('gone')}});
    var t0=0;
    function frame(ts){
      ctx.fillStyle='rgba(5,3,15,.35)';ctx.fillRect(0,0,W,H);
      var R=Math.min(W,H)*.46,cx=W/2,cy=H/2;
      var sc=Math.min(W*.82/cols_,H*.7/rows_);
      if(morph&&m<1.4)m+=.008;
      rot+=.6;
      for(var i=0;i<P.length;i++){
        var p=P[i];
        var t=Math.max(0,Math.min(1,(m-p.dl*.4)/.9));
        t=t*t*(3-2*t);
        var a=p.a+rot*p.w*(1-t);
        var gx=cx+Math.cos(a)*p.r*R,gy=cy+Math.sin(a)*p.r*R*.5;
        var fx=cx+p.tx*sc,fy=cy+p.ty*sc;
        var x=gx+(fx-gx)*t,y=gy+(fy-gy)*t;
        var tw=.6+.4*Math.sin(ts*.003+p.tw);
        var gr=p.gr,gg=p.gg*(1-p.r*.5),gb=p.gb;
        if(p.r<.25){gr=255;gg=225;gb=170}else if(p.r>.6){gr=150;gg=170;gb=255}
        var rr=Math.round(gr+(p.cr-gr)*t),gg2=Math.round(gg+(p.cg-gg)*t),bb=Math.round(gb+(p.cb-gb)*t);
        ctx.globalAlpha=t>.99?1:(.55+.45*tw)*(1-t)+t;
        ctx.fillStyle='rgb('+rr+','+gg2+','+bb+')';
        var s=p.s*(1-t)+sc*1.05*t;
        ctx.fillRect(x-s/2,y-s/2,s,s);
      }
      ctx.globalAlpha=1;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  env.addEventListener('click',function(){
    if(opened)return; opened=true; track('Открыла открытку');
    env.classList.add('open'); hint.style.opacity=0;
    setTimeout(function(){env.classList.add('fade')},4800);
    setTimeout(function(){show('s2')},5300);
  });

  document.getElementById('yes').addEventListener('click',function(){
    track('Нажала ДА'); show('s3'); setTimeout(hearts,900);
  });

  noBtn.addEventListener('click',function(){
    noCount++; track('Нажала НЕТ (раз '+noCount+')');
    noBtn.classList.remove('shake'); void noBtn.offsetWidth; noBtn.classList.add('shake');
    if(navigator.vibrate){try{navigator.vibrate(200)}catch(e){}}
    if(noCount===1){small.textContent='подумай ещё раз'}
    else if(noCount===2){small.textContent='ты сломала мне сердце'}
    else{setTimeout(function(){show('s4')},500)}
  });

  function hearts(){
    var e=['❤️','💗','💖','💕'];
    for(var i=0;i<30;i++){(function(i){setTimeout(function(){
      var h=document.createElement('div');h.className='heart';
      h.textContent=e[i%4];h.style.left=Math.random()*100+'vw';
      h.style.fontSize=(18+Math.random()*30)+'px';
      h.style.animationDuration=(3+Math.random()*3)+'s';
      document.body.appendChild(h);setTimeout(function(){h.remove()},6500);
    },i*150)})(i)}
  }
})();
