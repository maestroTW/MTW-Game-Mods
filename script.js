document.querySelectorAll('.games-list a').forEach(link => {
    link.addEventListener('click', function() {
    document.querySelector('.games-list a.active').classList.remove('active');
    this.classList.add('active');
    });
});