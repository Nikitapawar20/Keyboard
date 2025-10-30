const body =document.body
const a =document.getElementById('A');
 
a.addEventListener('mousedown',function(event){
    if(event.key=='A'){
    a.style.backgroundColor='black'
    a.style.colour='white'
    }
})

a.addEventListener('mouseup',function(){
    a.style.backgroundColor='white'
    a.style.colour='black'
})