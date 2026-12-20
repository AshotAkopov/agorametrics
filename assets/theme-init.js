'use strict';
try {
    document.documentElement.dataset.theme = localStorage.getItem('agorametrics-theme') === 'dark' ? 'dark' : 'light';
} catch (error) {
    document.documentElement.dataset.theme = 'light';
}
