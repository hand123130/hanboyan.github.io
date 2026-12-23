document.addEventListener('DOMContentLoaded', function () {
  var reveals = document.querySelectorAll('.reveal');

  // 浏览器不支持 IntersectionObserver 时，直接全部显示，避免内容被隐藏
  if (!('IntersectionObserver' in window)) {
    reveals.forEach(function (el) {
      el.classList.add('show');
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  reveals.forEach(function (el) {
    observer.observe(el);
  });
});
