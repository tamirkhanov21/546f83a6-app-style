/* Служебные пометки только для ?review=1 на юридических страницах */
(function(){
  var m=document.querySelector('main.legal-wrap'); if(!m) return;
  var d=document.createElement('p'); d.className='need-b legal-draft';
  d.textContent='Текст-заглушка. Нужно подготовить и согласовать с Каринэ перед запуском.';
  m.insertBefore(d, m.firstChild);
  var u=document.createElement('p'); u.className='legal-upd';
  u.textContent='Черновик, 4 декабря 2026. Не является действующим документом, пока Каринэ его не утвердит.';
  m.appendChild(u);
})();
