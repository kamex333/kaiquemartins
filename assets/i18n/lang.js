/* Ao trocar de idioma, mantém a seção atual (#âncora) e lembra a escolha. */
(function(){
[].slice.call(document.querySelectorAll('.lang a[hreflang]')).forEach(function(a){
  a.addEventListener('click',function(){
    try{localStorage.setItem('lang',a.getAttribute('hreflang'))}catch(e){}
    if(location.hash&&a.href.indexOf('#')<0)a.href=a.href+location.hash;
  });
});
})();
