function cc(name){
    document.body.style.backgroundColor = name;
}
function random(){
    const color = ['green','black','red','purple','blue','red','while','brown'];
    const ind = Math.floor(Math.random()*color.length);
    document.body.style.backgroundColor = color[ind];
}