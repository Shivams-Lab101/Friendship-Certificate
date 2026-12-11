 const yesBtn = document.getElementById('yes');
    const noBtn = document.getElementById('no');
    const modalOverlay = document.getElementById('modalOverlay');
    const yearsInput = document.getElementById('yearsInput');
    const errorMsg = document.getElementById('errorMsg');
    const submitYears = document.getElementById('submitYears');
    const cancelModal = document.getElementById('cancelModal');

    yesBtn.addEventListener('click', () => {
      modalOverlay.classList.add('active');
      yearsInput.value = '';
      errorMsg.textContent = '';
      yearsInput.focus();
    });

    cancelModal.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });

    submitYears.addEventListener('click', () => {
      const val = parseInt(yearsInput.value, 10);

      if (isNaN(val) || val <= 0) {
        errorMsg.textContent = 'Please enter a valid number.';
        return;
      }

      if (val === 3 || val === 4) {
        window.location.href = 'correct.html';
      } else {
        window.location.href = 'wrong.html';
      }
    });

    yearsInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') submitYears.click();
    });

    noBtn.addEventListener('click', () => {
      window.location.href = 'no.html';
    });