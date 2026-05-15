// CHIFFRE DE CÉSAR
const alphabet1 = " abcdefghijklmnopqrstuvwxyz0123456789,'?";
const alphabet2 = " defghijklmnopqrstuvwxyzabc3456789012,'?";
const p = document.querySelector('.result');


// CRYPTAGE
function crypt(text) {
  text = text.toLowerCase();
  let newText = '';
for ( let i = 0 ; i < text.length; i++) {
  newText += alphabet2[alphabet1.indexOf(text[i])]
}
p.textContent = newText ;

};


// DECRYPTAGE
function decrypt(text) {
  text = text.toLowerCase();
  let newText = '';
for ( let i = 0 ; i < text.length; i++) {
  newText += alphabet1[alphabet2.indexOf(text[i])]
}
p.textContent = newText ;

};