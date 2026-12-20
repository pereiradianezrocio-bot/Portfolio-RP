'use strict'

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


/*
  Solución propuesta por Gemini tras hablarlo en clase:
  Detectamos con getBoundingClientRect() cuándo la sección .Contact llega a la mitad
  del .Header al hacer scroll y le añadimos o quitamos la clase .isLight para invertir
  su color de negro a blanco (y el de las líneas del menú hamburguesa).

  Prompt:
  "Quiero hacer en HTML que el .Header, originalmente con sus contenidos en negro,
  cuando entre en contacto con la etiqueta .Contact con fondo negro, se convierta en blanco."
*/

// Cuando hago scroll y .Contact llega a .Header
    //.Header le ADD isLight
    // Si no, .Header le REMOVE isLight

    const header = document.querySelector(`.Header`)
    const contact = document.querySelector(`.Contact`)

    const checkHeaderColor = () => {
        const contactTop = contact.getBoundingClientRect().top

        if (contactTop <= header.offsetHeight / 2) {
            header.classList.add(`isLight`)
        } else {
            header.classList.remove(`isLight`)
        }
    }

    window.addEventListener(`scroll`, checkHeaderColor)
    checkHeaderColor()


