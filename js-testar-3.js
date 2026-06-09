const myImage = document.getElementById('stopImage');
const holder = document.getElementById('placeHolder');
const reg = document.getElementById('register');

function bodyLoad() {
  myImage.src = "../images/Bad-Seller.jpg";
  holder.value = 'Enter something';
  reg.value = 'Register'
}

bodyLoad()