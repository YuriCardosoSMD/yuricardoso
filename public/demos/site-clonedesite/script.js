const search = document.querySelector('.search');
const btn = document.querySelector('.btn');

function redirectToGoogleSearch() {
    const query = search.value.trim();
    if (!query) {
        return;
    }
    const url = 'https://www.google.com.br/search?q=' + encodeURIComponent(query);
    window.open(url, '_self');
}

btn.addEventListener('click', redirectToGoogleSearch);
search.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        redirectToGoogleSearch();
    }
});
