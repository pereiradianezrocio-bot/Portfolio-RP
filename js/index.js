`use strict`

//Cuando hago click en .Header-burguer
    //.Header-nav le TOGGLE isActive

const burguer = document.querySelector(`.Header-burguer`)
const menu = document.querySelector(`.Header-nav`)

    console.log({burguer,menu})

    burguer.addEventListener(`click`,(e)=>{
        console.clear()
        console.log(`click`)

        menu.classList.toggle(`isActive`)
    })

let page = 0

console.log(page)
/* Aboutme
    Aboutme-wrapper
        Aboutme-button--right
        Aboutme-notebook
            Notebook-wrapper
                Notebook-pages
                    Notebook-img 
        Aboutme-button--right*/

//Cuando hago click en .Aboutme-button--right
    //.Notebook-wrapper le REMOVE isVisible
    //.Notebook-page le ADD isVisible



const btnRight = document.querySelector(`.Aboutme-button--right`)
const btnLeft = document.querySelector(`.Aboutme-button--left`)
const pages = document.querySelectorAll(`.Notebook-wrapper`)

    console.log({btnRight,pages, btnLeft})

const showpage = (e)=>{
    pages.forEach((_,i)=>{
        pages[i].classList.remove(`isVisible`)
    })

    pages[page].classList.add(`isVisible`)
}

btnRight.addEventListener(`click`,(e)=>{
     page++

    if( page >= pages.length ){
        page = 0
    }

    showpage()
})


//Cuando hago click en .Aboutme-button--left
    //.Notebook-wrapper le REMOVE isVisible
    //.Notebook-page le ADD isVisible
   
btnLeft.addEventListener(`click`,(e)=>{
    page--

    if(page <= pages.length ){
        page= 4
    }

    showpage()
})


