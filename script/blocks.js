fetch("./header.html")
    .then(response => response.text())
    .then(data => {

        document.querySelector(".header-placeholder").outerHTML = data

        const burger = document.querySelector(".header__menu-burger")
        const menu = document.querySelector(".header__menu-list")

        burger.addEventListener("click", function () {
            menu.classList.toggle("header__menu--active")
        })
        window.addEventListener("resize", function(){

    if(window.innerWidth > 700){
        menu.classList.remove("header__menu--active")
    }

})

    })


fetch("./sub.html")
    .then(response => response.text())
    .then(data => {

        document.querySelector(".sub-placeholder").outerHTML = data

        const InputName = document.querySelector("#form-inputName")
        const InputEmail = document.querySelector("#form-inputEmail")
        const formBtn = document.querySelector(".sub__form-btn")

        formBtn.addEventListener('click', function(event){

            event.preventDefault()

            if(!InputName.value){

                InputName.classList.add("required")
                InputEmail.classList.remove("required")

            }
            else if(!InputEmail.value){

                InputName.classList.remove("required")
                InputEmail.classList.add("required")

            }
            else{

                InputName.classList.remove("required")
                InputEmail.classList.remove("required")

                console.log(`
Вы подписались!
Ваше имя: ${InputName.value}
Ваша почта: ${InputEmail.value}
                `)

            }

        })

    })


fetch("./footer.html")
    .then(response => response.text())
    .then(data => {
        document.querySelector(".footer-placeholder").outerHTML = data
    })