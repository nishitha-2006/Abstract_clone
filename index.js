let button = document.getElementById('button');

button.addEventListener('click', function() {
    let but = document.createElement('button');
    console.log('Button clicked');
    document.body.appendChild(but);
});