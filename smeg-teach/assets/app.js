function ans(btn,ok,ex){btn.parentElement.querySelector('.res').textContent=(ok?'答對了！':'再想想。')+ex}
document.querySelectorAll('.card').forEach((c,i)=>c.style.animationDelay=(i*0.06)+'s')