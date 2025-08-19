window.addEventListener('DOMContentLoaded', () => {
  const tl = gsap.timeline();

  tl.from(".header", { 
    y: -50, 
    opacity: 0 
  });

  tl.from(".header h1", { 
    x: -100, 
    opacity: 0 
  });

  tl.from(".header .links .venus", {
    opacity: 0,
    y: -50,
    duration: 1.5,
    stagger: 0.1 
  });

  tl.from(".content h4", { 
    y: 20, 
    opacity: 0 
  });

  tl.from(".content h1", { 
    y: 40, 
    opacity: 0 
  });

  gsap.from(".btn1", {
  x: -100,
  opacity: 0,
  duration: 1
});

gsap.from(".btn2", {
  x: 100,
  opacity: 0,
  duration: 1
});

  tl.from(".about .sec1 img", {
    scale: 0.8,
    opacity: 0, 
    duration: 1.2 
  });

  tl.from(".about .sec2 h1", { 
    x: -100, 
    opacity: 0 
  });

  tl.from(".about .sec2 p", {
    y: 20, 
    opacity: 0, 
    stagger: 0.3 
  });

  gsap.from(".about .sec2 .day", { 
    scale: 0.9, 
    opacity: 0 
  });

  
  const form1 = document.querySelector('#form1');
  const error = document.querySelector('#error');

  if (form1 && error) {
    error.style.display = 'none';

    form1.addEventListener('submit', (event) => {
      event.preventDefault();

      const fullName = form1.elements['fullName'].value.trim();
      const email = form1.elements['email'].value.trim();
      const mobileNo = form1.elements['mobileNo'].value.trim();
      const gender = form1.elements['gender'].value.trim();

      if (fullName === '') {
        error.style.display = 'block';
        error.textContent = 'Full name is required.';
      } else if (email === '') {
        error.style.display = 'block';
        error.textContent = 'Email is required.';
      } else if (mobileNo === '') {
        error.style.display = 'block';
        error.textContent = 'Mobile number is required.';
      } else if (gender === '') {
        error.style.display = 'block';
        error.textContent = 'Gender is required.';
      } else {
        error.style.display = 'none';
        console.log(fullName, email, mobileNo, gender);
        alert('Form submitted successfully!');
        form1.reset();
      }
    });
  }
});
