  function toggleFaq(el){
    const item = el.parentElement;
    const answer = item.querySelector('.faq-a');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(o=>{
      o.classList.remove('open');
      o.querySelector('.faq-a').style.maxHeight = null;
    });
    if(!isOpen){
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  }

  document.querySelectorAll('.nav-links a').forEach(a=>{
    a.addEventListener('click', ()=> document.getElementById('navLinks').classList.remove('open'));
  });

  document.addEventListener('click', function(e){
    const dd = document.getElementById('locDropdown');
    if(!dd.contains(e.target)) dd.classList.remove('open');
  });
