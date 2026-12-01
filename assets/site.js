// Checklist persistence + progress bar + sign-out. Runs after the page is decrypted.
(function () {
  var page = location.pathname.split('/').pop() || 'index.html';
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.check input[type=checkbox]'));
  var bar = document.querySelector('.progress > div');

  function update() {
    if (!bar || !boxes.length) return;
    var done = boxes.filter(function (b) { return b.checked; }).length;
    bar.style.width = Math.round((done / boxes.length) * 100) + '%';
  }

  boxes.forEach(function (cb) {
    var key = 'trip:' + page + ':' + cb.id;
    try { cb.checked = localStorage.getItem(key) === '1'; } catch (e) {}
    cb.closest('li').classList.toggle('done', cb.checked);
    cb.addEventListener('change', function () {
      try { localStorage.setItem(key, cb.checked ? '1' : '0'); } catch (e) {}
      cb.closest('li').classList.toggle('done', cb.checked);
      update();
    });
  });
  update();

  var out = document.getElementById('signout');
  if (out) out.addEventListener('click', function (e) {
    e.preventDefault();
    try { localStorage.removeItem('trip-key'); sessionStorage.removeItem('trip-key'); } catch (err) {}
    location.reload();
  });
})();
