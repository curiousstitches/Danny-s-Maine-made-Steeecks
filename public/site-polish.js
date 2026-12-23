(function(){
  if (document.getElementById('scrollProgress')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var bar = document.createElement('div');
  bar.id = 'scrollProgress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  var topBtn = document.createElement('button');
  topBtn.id = 'backToTop';
  topBtn.type = 'button';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.innerHTML = '&uarr;';
  document.body.appendChild(topBtn);

  var ticking = false;
  function update(){
    var doc = document.documentElement;
    var y = window.scrollY || doc.scrollTop || 0;
    var max = doc.scrollHeight - window.innerHeight;
    var p = max > 0 ? y / max : 0;
    p = Math.max(0, Math.min(1, p));
    bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    topBtn.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', function(){
    if (!ticking){
      ticking = true;
      requestAnimationFrame(function(){ update(); ticking = false; });
    }
  }, { passive: true });
  window.addEventListener('resize', update);
  topBtn.addEventListener('click', function(){
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  update();
})();
