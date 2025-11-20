
var arr = [
    [1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10]
];
let text = '';
for (let i = 0; i < arr.length; i++) {
   for (let o = 0; o < arr[i].length; o++) {
     text += ` ${arr[i][o]}`;
   }
}
document.getElementById('body').innerHTML = `<p>${text}</p>`