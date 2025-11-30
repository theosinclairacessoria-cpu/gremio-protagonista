
let loader = document.querySelector('.loader');
let p = 0;
let interval = setInterval(()=>{
  p++;
  loader.textContent = "Carregando... " + p + "%";
  if(p>=100) clearInterval(interval);
},100);
