function navigateTo(step) {

  // remove active from all sections
  document.querySelectorAll('.section').forEach(sec => {
    sec.classList.remove('active');
  });

  // add active to current step
  document.getElementById('step' + step).classList.add('active');

  const left = document.querySelector('.left');

  // remove old step classes
  left.classList.remove('step1', 'step2', 'step3');

  // add new step class
  left.classList.add('step' + step);

  const logo = document.getElementById('logoImg');

  // 🔥 LOGO CHANGE
  if (step === 1) {
    logo.src = "Image/Logo 2.png";
  } else {
    logo.src = "Image/Logo 1.png";
  }
}

window.onload = function () {
  navigateTo(1); // sets default step + logo
};