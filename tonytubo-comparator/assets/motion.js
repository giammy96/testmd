/* TonyTubo cinematic motion system — GSAP + ScrollTrigger, progressive enhancement */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gsap = window.gsap;
  const fine = window.matchMedia('(pointer:fine)').matches;
  const q = s => document.querySelector(s);
  if (!gsap || reduce) {
    window.TTMotion = { reveal(nodes) { nodes.forEach(node => node.classList.add('visible')); } };
    return;
  }
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  const ST = window.ScrollTrigger;
  const progress = q('.scroll-progress span');
  if (progress && ST) gsap.to(progress,{scaleX:1,ease:'none',transformOrigin:'left center',scrollTrigger:{trigger:document.documentElement,start:'top top',end:'bottom bottom',scrub:.2}});
  const header=q('.header');
  if(header&&ST) ST.create({start:55,end:99999,onUpdate:self=>header.classList.toggle('is-scrolled',self.scroll()>55)});
  const aura=q('.pointer-aura');
  if(aura&&fine){
    window.addEventListener('pointermove',e=>{gsap.to(aura,{x:e.clientX,y:e.clientY,duration:.5,ease:'power3.out',overwrite:true});aura.classList.add('is-visible')},{passive:true});
    document.documentElement.addEventListener('pointerleave',()=>aura.classList.remove('is-visible'));
  }

  const intro=gsap.timeline({defaults:{ease:'power4.out'}});
  intro.from('.source-notice',{y:-35,opacity:0,duration:.55})
    .from('.community-banner',{y:-25,opacity:0,duration:.45},'-=.3')
    .from('.header',{y:-35,opacity:0,duration:.75},'-=.25')
    .from('.hero-copy .eyebrow',{x:-35,opacity:0,duration:.55},'-=.3')
    .from('.hero h1',{y:90,opacity:0,rotateX:-18,transformOrigin:'50% 100%',duration:1.05},'-=.2')
    .from('.hero-copy>p,.hero-actions>*',{y:28,opacity:0,stagger:.13,duration:.7},'-=.5')
    .from('.hero-foot',{x:-25,opacity:0,duration:.5},'-=.25')
    .from('.radar-core',{scale:.25,opacity:0,rotate:-90,duration:1.25,ease:'elastic.out(1,.65)'},'-=1')
    .from('.orbit',{scale:.25,opacity:0,stagger:.15,duration:1.1},'-=1')
    .from('.float-chip,.orbit-label,.radar-spark',{scale:0,opacity:0,stagger:.07,duration:.6,ease:'back.out(2.2)'},'-=.7');
  gsap.to('.orbit-a',{rotate:335,duration:25,repeat:-1,ease:'none'});
  gsap.to('.orbit-b',{rotate:-325,duration:34,repeat:-1,ease:'none'});
  gsap.to('.radar-core',{y:-12,scale:1.025,duration:2.5,repeat:-1,yoyo:true,ease:'sine.inOut'});
  gsap.to('.chip-a',{y:-15,rotate:2,duration:2.1,repeat:-1,yoyo:true,ease:'sine.inOut'});
  gsap.to('.chip-b',{y:12,rotate:-2,duration:2.7,repeat:-1,yoyo:true,ease:'sine.inOut'});
  gsap.to('.hero-glow',{scale:1.35,opacity:.9,duration:4,repeat:-1,yoyo:true,ease:'sine.inOut'});
  gsap.to('.hero-grid',{y:65,x:18,duration:18,repeat:-1,yoyo:true,ease:'sine.inOut'});
  gsap.to('.radar-cross',{rotate:180,duration:9,repeat:-1,ease:'none'});
  if(ST){
    gsap.from('.ticker',{clipPath:'inset(0 50% 0 50%)',duration:1.2,ease:'power4.out',scrollTrigger:{trigger:'.ticker',start:'top 92%',once:true}});
    gsap.from('.section-top>*',{y:65,opacity:0,rotateX:-8,stagger:.2,duration:1,ease:'power4.out',scrollTrigger:{trigger:'.section-top',start:'top 84%',once:true}});
    gsap.from('.filter-panel',{y:35,opacity:0,scale:.97,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.filter-panel',start:'top 90%',once:true}});
    gsap.from('.results-line',{x:-30,opacity:0,duration:.65,scrollTrigger:{trigger:'.results-line',start:'top 92%',once:true}});
    gsap.from('.responsible',{y:80,opacity:0,scale:.96,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.responsible',start:'top 88%',once:true}});
    gsap.from('footer>*',{y:25,opacity:0,stagger:.13,duration:.7,scrollTrigger:{trigger:'footer',start:'top 96%',once:true}});
  }

  const bindCard=node=>{
    if(node.dataset.motionBound)return;
    node.dataset.motionBound='1';
    if(fine){
      node.addEventListener('pointermove',e=>{
        const r=node.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
        node.style.setProperty('--spot-x',(x*100)+'%');node.style.setProperty('--spot-y',(y*100)+'%');
        gsap.to(node,{rotateY:(x-.5)*5,rotateX:(.5-y)*4,transformPerspective:1300,duration:.45,ease:'power3.out',overwrite:true});
      },{passive:true});
      node.addEventListener('pointerleave',()=>gsap.to(node,{rotateX:0,rotateY:0,duration:.8,ease:'elastic.out(1,.5)'}));
    }
    const brand=node.querySelector('.bonus-brand'),copy=node.querySelector('.bonus-copy'),motifs=node.querySelectorAll('.bonus-motifs span');
    if(ST){
      gsap.to(node.querySelector('.bonus-watermark'),{x:22,ease:'none',scrollTrigger:{trigger:node,start:'top bottom',end:'bottom top',scrub:.7}});
    }
    node.addEventListener('pointerenter',()=>{
      if(!fine)return;
      gsap.to(brand,{x:8,y:-3,duration:.45,ease:'power3.out'});
      gsap.to(copy,{x:5,duration:.5,ease:'power3.out'});
      gsap.to(motifs,{opacity:.8,scale:1.3,rotate:18,stagger:.06,duration:.35,ease:'back.out(2)'});
    });
    node.addEventListener('pointerleave',()=>{
      gsap.to([brand,copy],{x:0,y:0,duration:.6,ease:'power3.out'});
      gsap.to(motifs,{opacity:.35,scale:1,rotate:0,duration:.45,stagger:.04});
    });
    const link=node.querySelector('.bonus-link');
    if(link&&fine){
      link.addEventListener('pointerenter',()=>gsap.to(link,{x:9,duration:.3,ease:'power2.out'}));
      link.addEventListener('pointerleave',()=>gsap.to(link,{x:0,duration:.4,ease:'elastic.out(1,.5)'}));
    }
  };

  window.TTMotion={
    reveal(nodes){
      nodes.forEach((node,index)=>{
        bindCard(node);
        if(node.dataset.motionReady)return;
        node.dataset.motionReady='1';
        const start=()=>node.classList.add('visible');
        if(ST){
          gsap.fromTo(node,
            {autoAlpha:0,y:95,scale:.91,rotateX:9,filter:'blur(12px)',transformPerspective:1300},
            {autoAlpha:1,y:0,scale:1,rotateX:0,filter:'blur(0px)',duration:1.05,delay:Math.min(index%3,2)*.08,ease:'expo.out',
              onStart:start,clearProps:'transform,opacity,visibility,filter',
              scrollTrigger:{trigger:node,start:'top 91%',once:true,fastScrollEnd:true}}
          );
        }else{
          gsap.fromTo(node,{autoAlpha:0,y:65,scale:.94},{autoAlpha:1,y:0,scale:1,duration:.85,delay:index*.06,ease:'power4.out',onStart:start,clearProps:'transform,opacity,visibility'});
        }
      });
    }
  };
  if(fine){
    const hero=q('.original-hero'),visual=q('.hero-visual');
    if(hero&&visual)hero.addEventListener('pointermove',e=>{
      const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      gsap.to(visual,{x:x*22,y:y*16,rotateY:x*3,rotateX:-y*3,duration:.8,ease:'power3.out',overwrite:true});
    },{passive:true});
    if(hero&&visual)hero.addEventListener('pointerleave',()=>gsap.to(visual,{x:0,y:0,rotateX:0,rotateY:0,duration:1.1,ease:'power3.out'}));
  }
})();