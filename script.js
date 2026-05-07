const hamburger=document.querySelector('.hamburger');
const navMenu=document.querySelector('.nav-menu');
const navLinks=document.querySelectorAll('.nav-link');
hamburger.addEventListener('click',()=>{hamburger.classList.toggle('active');navMenu.classList.toggle('active')});
navLinks.forEach(link=>{link.addEventListener('click',()=>{hamburger.classList.remove('active');navMenu.classList.remove('active')})});
navLinks.forEach(link=>{link.addEventListener('click',e=>{e.preventDefault();const t=link.getAttribute('href');const s=document.querySelector(t);s.scrollIntoView({behavior:'smooth'})})});
const contactForm=document.getElementById('contactForm');
contactForm.addEventListener('submit',e=>{e.preventDefault();const n=document.getElementById('name').value;const m=document.getElementById('email').value;const s=document.getElementById('subject').value;const b=document.getElementById('message').value;const mailtoLink='mailto:rajpriya.muthu@gmail.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent('Name: '+n+'\nEmail: '+m+'\n\nMessage:\n'+b);window.location.href=mailtoLink;alert('Thank you for your message!');contactForm.reset()});
console.log('Portfolio loaded');
