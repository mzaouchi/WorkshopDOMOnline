// var titles = document.getElementsByTagName("h2")

// console.log(titles)



// titles[1].style.color = "green"


// var paragraphes = document.getElementsByClassName("para")

// console.log(paragraphes)

// paragraphes[0].style.color = "blue"


// var title = document.querySelector('h2')

// title.style.color = "orange"

// console.log(title)

// var paragraphe = document.querySelector('.para')

// console.log(paragraphe)

// paragraphe.style.color = "yellow"

// var par = document.getElementsByClassName('para')

// console.log(par)

// var paragraphes = document.querySelectorAll('.para')

// console.log(paragraphes)

// paragraphes[0].style.color = 'green'


var maindiv = document.getElementById('main')

//  console.log(maindiv)

//  console.log(maindiv.innerHTML)

// console.log(maindiv.innerText)

// maindiv.firstElementChild.style.color = 'pink'

// maindiv.lastElementChild.previousElementSibling.style.color = "pink"

// maindiv.firstElementChild.nextElementSibling.nextElementSibling.style.color = "red"


// var title = document.querySelector('h2')

// console.log(title.nextElementSibling)
// console.log(title.parentElement)

// var main = document.getElementById('main')

// var newButton = document.createElement('button')

// newButton.innerText = "Ahla Sara"

// newButton.setAttribute('class', 'kacem')

// main.appendChild(newButton)


// var paragraphe = document.querySelector('.para') 


// paragraphe.remove()


// function bader(){
//     alert("Oumayma h lif")
// }


// var butthelp = document.querySelector('button')

// butthelp.addEventListener('click', bader)



// var btnPlus = document.querySelector('.btnPlus')

// btnPlus.addEventListener('click', function(){
//     btnPlus.previousElementSibling.innerText++
// } )

// var btnmoins = document.querySelector('.btnmoins')

// btnmoins.addEventListener('click', function(){

//     if (btnmoins.nextElementSibling.innerText > 0) {
//         btnmoins.nextElementSibling.innerText--
//     }
// })




var btnPlus = document.querySelectorAll('.btnPlus')

// console.log(btnPlus)

for(let i = 0; i < btnPlus.length; i++){
    btnPlus[i].addEventListener('click', function(){
        btnPlus[i].previousElementSibling.innerText++
    })
}

















var btnmoins = document.querySelectorAll('.btnmoins')

for(let i = 0; i < btnmoins.length; i++){
    btnmoins[i].addEventListener('click',function(){

        if(btnmoins[i].nextElementSibling.innerText > 0){
            btnmoins[i].nextElementSibling.innerText--
        }
       
    }
)}







