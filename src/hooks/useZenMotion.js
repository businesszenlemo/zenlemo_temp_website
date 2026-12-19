import { useEffect } from "react"

/**
 * Motion and interaction behaviour ported verbatim from the reference site:
 * mobile menu, FAQ accordion, the looping WhatsApp chat demo, scroll reveals,
 * parallax, progress bars and the preloader.
 *
 * It is the reference's own vanilla JS, so behaviour matches exactly. It runs
 * once per page load; internal links are plain anchors (full document loads)
 * rather than client-side routes, which keeps this script's global listeners
 * from stacking up across navigations.
 */
export const useZenMotion = () => {
  useEffect(() => {
    
    var menuBtn=document.getElementById('menuBtn'),mobileMenu=document.getElementById('mobileMenu');
    if(menuBtn&&mobileMenu)menuBtn.addEventListener('click',function(){
      var open=mobileMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded',open);
      menuBtn.textContent=open?'✕':'☰';
    });
    if(mobileMenu)mobileMenu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){
      mobileMenu.classList.remove('open');menuBtn.textContent='☰';menuBtn.setAttribute('aria-expanded','false');
    });});
    document.querySelectorAll('.faq-item').forEach(function(item){
      (item.querySelector('.faq-q')||item).addEventListener('click',function(){
        var wasOpen=item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach(function(i){i.classList.remove('open');});
        if(!wasOpen)item.classList.add('open');
      });
    });
    
    
    /* WhatsApp chat demo — auto-loops while on screen */
    (function(){
      var chat=document.getElementById('waChat');
      if(!chat)return;
      var bubbles=Array.prototype.slice.call(chat.querySelectorAll('[data-chat]'));
      var typing=document.getElementById('waTyping');
      var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var timers=[], inView=false;
      function clearTimers(){timers.forEach(clearTimeout);timers=[];}
      function showAll(){clearTimers();typing.classList.remove('on');bubbles.forEach(function(b){b.classList.add('shown');});}
      function play(){
        if(reduced){showAll();return;}
        if(!inView)return;
        clearTimers();
        chat.classList.add('armed');
        bubbles.forEach(function(b){b.classList.remove('shown');});
        typing.classList.remove('on');
        var t=450;
        bubbles.forEach(function(b,i){
          if(b.classList.contains('zen')){
            timers.push(setTimeout(function(){chat.insertBefore(typing,b);typing.classList.add('on');},t));
            t+=1150;
            timers.push(setTimeout(function(){typing.classList.remove('on');b.classList.add('shown');},t));
            t+=1050;
          }else{
            timers.push(setTimeout(function(){b.classList.add('shown');},t));
            t+=1150;
          }
        });
        /* hold the finished chat, fade it out, then replay — forever, while visible */
        timers.push(setTimeout(function(){
          typing.classList.remove('on');
          bubbles.forEach(function(b){b.classList.remove('shown');});
          timers.push(setTimeout(play,650));
        },t+2500));
      }
      if(reduced){showAll();}
      else{
        chat.classList.add('armed');
        if('IntersectionObserver' in window){
          var io=new IntersectionObserver(function(entries){
            entries.forEach(function(e){
              if(e.isIntersecting){if(!inView){inView=true;play();}}
              else{inView=false;clearTimers();typing.classList.remove('on');}
            });
          },{threshold:.35});
          io.observe(chat);
        }else{inView=true;play();}
        document.addEventListener('visibilitychange',function(){
          if(document.hidden){clearTimers();typing.classList.remove('on');}
          else if(inView){play();}
        });
      }
    })();
    
    var navEl=document.querySelector('header.nav');
    if(navEl)window.addEventListener('scroll',function(){navEl.classList.toggle('scrolled',window.scrollY>10);},{passive:true});
    /* enquiry form submit is handled by useEnquiryForm (Netlify Forms) */
    
    
    /* ===== Motion system: everything degrades to a fully visible static page ===== */
    (function(){
      var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
      var pre = document.getElementById('preloader');
      function skipPre(){ if(pre) pre.classList.add('done'); }
      if(pre){ pre.addEventListener('click', skipPre); setTimeout(skipPre, 1250); }
      if(reduced){ skipPre(); return; }
    
      /* split hero headline into rising words */
      var h1 = document.querySelector('.hero h1');
      if(h1){
        var idx = 0;
        function splitNode(node){
          Array.prototype.slice.call(node.childNodes).forEach(function(child){
            if(child.nodeType === 3){
              var frag = document.createDocumentFragment();
              child.textContent.split(/(\s+)/).forEach(function(part){
                if(!part) return;
                if(/^\s+$/.test(part)){ frag.appendChild(document.createTextNode(' ')); return; }
                var w = document.createElement('span'); w.className = 'w';
                var wi = document.createElement('span'); wi.className = 'wi'; wi.textContent = part;
                wi.style.animationDelay = (0.7 + idx * 0.08) + 's'; idx++;
                w.appendChild(wi); frag.appendChild(w);
              });
              node.replaceChild(frag, child);
            } else if(child.nodeType === 1){ splitNode(child); }
          });
        }
        splitNode(h1);
      }
    
      /* heading line-masks */
      document.querySelectorAll('h2').forEach(function(h){
        var mask = document.createElement('span'); mask.className = 'mask';
        var inner = document.createElement('span'); inner.className = 'mask-in';
        while(h.firstChild) inner.appendChild(h.firstChild);
        mask.appendChild(inner); h.appendChild(mask);
      });
    
      /* extra reveal targets */
      document.querySelectorAll('.faq-item,.wa-step,.deliver,.foot-grid>div').forEach(function(el){ el.classList.add('reveal'); });
    
      /* staggered scroll reveals */
      var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal,.hero-media'));
      revealEls.forEach(function(el){
        var sibs = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function(c){ return c.classList && c.classList.contains('reveal'); }) : [];
        el.dataset.delay = Math.min(sibs.indexOf(el), 7) * 75;
      });
      function reveal(el){
        if(el.classList.contains('in-view')) return;
        el.style.transitionDelay = (el.dataset.delay || 0) + 'ms';
        el.classList.add('in-view');
        setTimeout(function(){ el.style.transitionDelay = ''; }, 1100 + (+el.dataset.delay || 0));
      }
      var heroMediaEl = document.querySelector('.hero-media');
      if(heroMediaEl) reveal(heroMediaEl);
      if('IntersectionObserver' in window){
        var io = new IntersectionObserver(function(entries){
          entries.forEach(function(e){ if(e.isIntersecting){ reveal(e.target); io.unobserve(e.target); } });
        }, {threshold: 0.12, rootMargin: '0px 0px -6% 0px'});
        revealEls.forEach(function(el){ io.observe(el); });
      } else { revealEls.forEach(reveal); }
      /* safety: never leave anything hidden */
      function safetyReveal(){ revealEls.forEach(function(el){
        var r = el.getBoundingClientRect();
        if(r.top < window.innerHeight * 1.15 && r.bottom > -80) reveal(el);
      }); }
      setTimeout(safetyReveal, 1200); setTimeout(safetyReveal, 2600);
      window.addEventListener('scroll', safetyReveal, {passive:true});
      window.__zenMotionReady = true;
    
      /* active nav tracking */
      var navMap = {};
      document.querySelectorAll('.nav-links a[href^="#"]').forEach(function(a){ navMap[a.getAttribute('href').slice(1)] = a; });
      if('IntersectionObserver' in window){
        var navIO = new IntersectionObserver(function(entries){
          entries.forEach(function(e){
            if(e.isIntersecting && navMap[e.target.id]){
              Object.keys(navMap).forEach(function(k){ navMap[k].classList.remove('active'); });
              navMap[e.target.id].classList.add('active');
            }
          });
        }, {rootMargin: '-38% 0px -55% 0px'});
        Object.keys(navMap).forEach(function(id){ var sec = document.getElementById(id); if(sec) navIO.observe(sec); });
      }
    
      /* scroll: progress, hero/banner parallax, phone rotate, back-to-top */
      var progress = document.getElementById('progress');
      var heroImg = document.querySelector('.hero-media>img');
      var heroMedia = document.querySelector('.hero-media');
      var bannerImg = document.querySelector('.areas-banner img');
      var banner = document.querySelector('.areas-banner');
      var phone = document.querySelector('.phone');
      var phoneWrap = document.querySelector('.phone-wrap');
      var toTop = document.getElementById('toTop');
      var ticking = false;
      function onScroll(){
        var y = window.scrollY || 0;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if(progress)progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
        if(heroImg && y < window.innerHeight * 1.2){
          heroImg.style.transform = 'translateY(' + (y * 0.14) + 'px) scale(1.1)';
          if(heroMedia) heroMedia.style.setProperty('--my', (y * -0.03).toFixed(1));
        }
        if(bannerImg && banner){
          var br = banner.getBoundingClientRect();
          if(br.bottom > 0 && br.top < window.innerHeight){
            var bp = (br.top + br.height / 2 - window.innerHeight / 2) / window.innerHeight;
            bannerImg.style.transform = 'translateY(' + (bp * -26).toFixed(1) + 'px) scale(1.14)';
          }
        }
        if(phone && phoneWrap){
          var pr = phoneWrap.getBoundingClientRect();
          if(pr.bottom > 0 && pr.top < window.innerHeight){
            var pp = (pr.top + pr.height / 2 - window.innerHeight / 2) / window.innerHeight;
            phone.style.setProperty('--pr', (pp * -5).toFixed(2) + 'deg');
            phone.style.setProperty('--py', (pp * 22).toFixed(1) + 'px');
          }
        }
        if(toTop)toTop.classList.toggle('show', y > 650);
        ticking = false;
      }
      window.addEventListener('scroll', function(){ if(!ticking){ ticking = true; requestAnimationFrame(onScroll); } }, {passive: true});
      onScroll();
    
      /* eased anchor scrolling */
      function smoothTo(targetY){
        var startY = window.scrollY, dist = targetY - startY, t0 = null, dur = Math.min(950, 420 + Math.abs(dist) * 0.28);
        function step(ts){
          if(!t0) t0 = ts;
          var p = Math.min((ts - t0) / dur, 1);
          var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          window.scrollTo(0, startY + dist * e);
          if(p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }
      document.querySelectorAll('a[href^="#"]').forEach(function(a){
        a.addEventListener('click', function(ev){
          var id = a.getAttribute('href');
          if(id.length < 2 || id.charAt(1) === '/') return;
          var target = document.querySelector(id);
          if(!target) return;
          ev.preventDefault();
          var y = target.getBoundingClientRect().top + window.scrollY - 68;
          smoothTo(Math.max(y, 0));
          if(window.history && history.pushState) history.pushState(null, '', id);
        });
      });
      if(toTop)toTop.addEventListener('click', function(){ smoothTo(0); });
    
      /* FAQ smooth height (runs after the existing toggle listener) */
      document.querySelectorAll('.faq-item').forEach(function(item){
        (item.querySelector('.faq-q')||item).addEventListener('click', function(){
          document.querySelectorAll('.faq-item').forEach(function(i){
            var a = i.querySelector('.faq-a');
            a.style.maxHeight = i.classList.contains('open') ? a.scrollHeight + 'px' : '0px';
          });
        });
      });
    
      /* count-up on deliverables strip */
      var counters = document.querySelectorAll('.deliver strong');
      if('IntersectionObserver' in window){
        var cio = new IntersectionObserver(function(entries){
          entries.forEach(function(e){
            if(!e.isIntersecting) return;
            cio.unobserve(e.target);
            var m = e.target.textContent.match(/^(\d+)(.*)$/);
            if(!m) return;
            var end = +m[1], suffix = m[2], t0 = null;
            if(end === 0) return;
            function tick(ts){
              if(!t0) t0 = ts;
              var p = Math.min((ts - t0) / 900, 1);
              e.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
              if(p < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          });
        }, {threshold: 0.5});
        counters.forEach(function(c){ cio.observe(c); });
      }
    
      if(!fine) return; /* desktop-only flourishes below */
    
      /* hero mouse parallax on floating cards */
      var hero = document.querySelector('.hero');
      if(hero && heroMedia){
        hero.addEventListener('pointermove', function(e){
          var r = hero.getBoundingClientRect();
          var dx = (e.clientX - r.left) / r.width - 0.5;
          var dy = (e.clientY - r.top) / r.height - 0.5;
          heroMedia.style.setProperty('--mx', (dx * 18).toFixed(1));
          heroMedia.style.setProperty('--my', (dy * 14).toFixed(1));
        });
        hero.addEventListener('pointerleave', function(){
          heroMedia.style.setProperty('--mx', 0); heroMedia.style.setProperty('--my', 0);
        });
      }
    
      /* magnetic buttons */
      document.querySelectorAll('.btn').forEach(function(btn){
        btn.addEventListener('pointermove', function(e){
          var r = btn.getBoundingClientRect();
          var dx = e.clientX - (r.left + r.width / 2);
          var dy = e.clientY - (r.top + r.height / 2);
          btn.classList.add('magnet');
          btn.style.transform = 'translate(' + (dx * 0.38).toFixed(1) + 'px,' + (dy * 0.5 - 2).toFixed(1) + 'px)';
        });
        btn.addEventListener('pointerleave', function(){
          btn.classList.remove('magnet'); btn.style.transform = '';
        });
      });
    
      /* 3D tilt cards */
      document.querySelectorAll('.svc,.why-card,.plan,.ind,.sample,.area,.step').forEach(function(card){
        card.addEventListener('pointermove', function(e){
          var r = card.getBoundingClientRect();
          var dx = (e.clientX - r.left) / r.width - 0.5;
          var dy = (e.clientY - r.top) / r.height - 0.5;
          card.classList.add('tilting');
          card.style.transform = 'perspective(900px) rotateY(' + (dx * 10).toFixed(2) + 'deg) rotateX(' + (dy * -10).toFixed(2) + 'deg) translateY(-5px)';
        });
        card.addEventListener('pointerleave', function(){
          card.classList.remove('tilting'); card.style.transform = '';
        });
      });
    })();
    
    
    /* ===== Dramatic pass 2: velocity, scramble ===== */
    (function(){
      window.__zenMotionReady = true;
      if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var root = document.documentElement;
    
      /* hero headline: split words into settling letters */
      var h1el=document.querySelector('.hero h1'); if(h1el) h1el.setAttribute('aria-label','Digital growth, professionally managed.');
      document.querySelectorAll('.hero h1 .wi').forEach(function(wi){ wi.setAttribute('aria-hidden','true');
        var base = parseFloat(wi.style.animationDelay) || 0.7;
        var text = wi.textContent; wi.textContent = ''; wi.classList.add('split-done');
        text.split('').forEach(function(ch,i){
          var s = document.createElement('span'); s.className = 'li'; s.textContent = ch;
          s.style.animationDelay = (base + i * 0.035) + 's'; wi.appendChild(s);
        });
      });
    
      /* scramble-decode eyebrow labels on entry */
      var glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ✦•—';
      if('IntersectionObserver' in window){
        var sio = new IntersectionObserver(function(entries){
          entries.forEach(function(e){
            if(!e.isIntersecting) return; sio.unobserve(e.target);
            var el = e.target, orig = el.textContent, t0 = null;
            el.setAttribute('aria-label', orig);
            function frame(ts){
              if(!t0) t0 = ts;
              var p = Math.min((ts - t0) / 650, 1);
              var settled = Math.floor(p * orig.length);
              var out = orig.slice(0, settled);
              for(var i = settled; i < orig.length; i++)
                out += orig[i] === ' ' ? ' ' : glyphs[Math.floor(Math.random() * glyphs.length)];
              el.textContent = out;
              if(p < 1) requestAnimationFrame(frame); else el.textContent = orig;
            }
            requestAnimationFrame(frame);
          });
        }, {threshold: 0.7});
        document.querySelectorAll('.eyebrow').forEach(function(el){ sio.observe(el); });
      }
    
      /* header inverts while a dark section sits under it */
      var nav = document.querySelector('header.nav'), darkOn = {};
      if('IntersectionObserver' in window && nav){
        var dio = new IntersectionObserver(function(entries){
          entries.forEach(function(e){ darkOn[e.target.className] = e.isIntersecting; });
          nav.classList.toggle('nav-dark', Object.keys(darkOn).some(function(k){ return darkOn[k]; }));
        }, {rootMargin: '-64px 0px -88% 0px'});
        document.querySelectorAll('.why,.contact,footer').forEach(function(el){ dio.observe(el); });
      }
    
      /* one rAF loop: scroll velocity, giant Z, side Z progress */
      var zProg = document.getElementById('zProgress');
      var finale = document.querySelector('.foot-finale');
      var lastY = window.scrollY || 0, vel = 0;
      function loop(now){
        var y = window.scrollY || 0;
        var inst = y - lastY; lastY = y;
        vel += (inst - vel) * 0.12;                 /* smoothed velocity px/frame */
        var skew = Math.max(-1.6, Math.min(1.6, vel * 0.045));
        root.style.setProperty('--vel', skew.toFixed(3));
        root.style.setProperty('--velx', Math.max(-14, Math.min(14, vel * 0.35)).toFixed(1) + 'px');
        root.style.setProperty('--sy', Math.min(y, 900));
        var max = root.scrollHeight - window.innerHeight;
        root.style.setProperty('--zp', max > 0 ? Math.min(y / max, 1).toFixed(4) : 0);
        if(zProg) zProg.classList.toggle('on', y > 320);
        if(finale && !finale.classList.contains('in-view') && finale.getBoundingClientRect().top < window.innerHeight * 1.25) finale.classList.add('in-view');
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
    })();
    
    /* Contact prefill from query params: ?plan=...&message=... (industry/sample/plan cards) */
    (function(){
      var msgEl=document.getElementById('fMsg'), sel=document.getElementById('fPlan');
      if(!msgEl && !sel) return;
      var q=new URLSearchParams(window.location.search);
      var plan=q.get('plan'), message=q.get('message');
      if(sel && plan){ for(var i=0;i<sel.options.length;i++){ if(sel.options[i].text===plan){ sel.selectedIndex=i; break; } } }
      if(msgEl && message && !msgEl.value.trim()){ msgEl.value=message; }
    })();
    
  }, [])
}

export default useZenMotion
