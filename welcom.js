
document.getElementById('welcom').innerHTML=localStorage.getItem('userName')


document.getElementById('logId').addEventListener('click',function(){
    localStorage.removeItem('Y')
})