function accord() {
    var first42 = document.querySelector('.first4-2');
    if (!first42) return;
    var headers = first42.querySelectorAll('.accordion-header');
    headers.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var isExpanded = this.getAttribute('aria-expanded') === 'true';
            headers.forEach(function (h) {
                h.setAttribute('aria-expanded', 'false');
            });
            if (!isExpanded) {
                this.setAttribute('aria-expanded', 'true');
            }
        });
    });
}
accord();
