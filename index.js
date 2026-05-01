const h1 = document.querySelector('h1')

setInterval(()=>{
const date = new Date()
h1.textContent = date.toLocaleTimeString()
},1000)

