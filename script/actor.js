const actorsList = document.querySelector(".actors_list__cards")
const actorModal = document.querySelector(".actor_modal")

const modalClose = document.querySelector(".actor_modal__close")
const modalCloseBtn = document.querySelector(".actor_modal__close-btn")

const actorsResentCards = document.querySelector(".actors_resent__cards")

const pagination = document.querySelector(".actors__pagination")
const paginationNumbers = document.querySelectorAll(".actors__pagination-number")

const modalImg = document.querySelector(".actor_modal__img")
const modalName = document.querySelector(".actor_modal__name")
const modalAge = document.querySelector(".actor_modal__age")
const modalBio = document.querySelector(".actor_modal__text")
const modalFilmsList = document.querySelector(".movie__actors-list")

let data = []
let page = 1




let actorsResent = localStorage.getItem("actors")
    ? JSON.parse(localStorage.getItem("actors"))
    : []




function closeModal(){

    actorModal.style.display = "none"

}

modalClose.addEventListener("click", closeModal)
modalCloseBtn.addEventListener("click", closeModal)




actorsList.addEventListener("click", function(event){

    const card = event.target.closest(".actor-card")

    if(card){

        const id = card.getAttribute("data-id")


        get_actor_data(id)


        actorsResent = actorsResent.filter(item => item != id)


        actorsResent.unshift(id)


        actorsResent = actorsResent.slice(0, 5)


        localStorage.setItem(
            "actors",
            JSON.stringify(actorsResent)
        )


        draw_recent_actors()

    }
})




async function get_actor_data(id){

    try{

        const res = await fetch(
            `http://185.72.144.247:7757/actors/${id}`
        )

        if(!res.ok){

            throw new Error("Ошибка " + res.status)

        }

        const actor = await res.json()


        modalImg.src =
            `http://185.72.144.247:7757${actor.image_URL}`

        modalName.innerHTML =
            `${actor.name} <br> ${actor.surname}`

        modalAge.textContent =
            `Возраст ${actor.age} лет`

        modalBio.textContent =
            actor.Biography

        modalFilmsList.innerHTML = ""


        actor.films.forEach(movie => {

            modalFilmsList.innerHTML += `
                <li class="actor_modal__films-title">
                    ${movie.title}
                </li>
            `

        })


        actorModal.style.display = "block"

    }

    catch(err){

        console.error(err)

    }
}




pagination.addEventListener("click", function(event){

    const object = event.target

    if(
        object.classList.contains("actors__pagination-number")
        &&
        !object.classList.contains("number--active")
    ){

        let flag = 0

        if(object.textContent == ">" && page != 6){

            flag = page + 1

        }

        if(object.textContent == "<" && page != 1){

            flag = page - 1

        }

        if(object.textContent == "1" || flag == 1){

            actorsList.innerHTML = ""

            draw_page(0, 15)

            page = 1

        }

        else if(object.textContent == "2" || flag == 2){

            actorsList.innerHTML = ""

            draw_page(15, 30)

            page = 2

        }

        else if(object.textContent == "3" || flag == 3){

            actorsList.innerHTML = ""

            draw_page(30, 45)

            page = 3

        }

        else if(object.textContent == "4" || flag == 4){

            actorsList.innerHTML = ""

            draw_page(45, 60)

            page = 4

        }

        else if(object.textContent == "5" || flag == 5){

            actorsList.innerHTML = ""

            draw_page(60, 75)

            page = 5

        }

        else if(object.textContent == "6" || flag == 6){

            actorsList.innerHTML = ""

            draw_page(75, 81)

            page = 6

        }

        paginationNumbers.forEach(elem => {

            elem.classList.remove("number--active")

            if(elem.textContent == page){

                elem.classList.add("number--active")

            }

        })
    }
})




function draw_page(start, end){

    for(let i = start; i < end; i++){

        if(data[i]){

            draw_actor_card(data[i], actorsList)

        }

    }
}




function draw_actor_card(actor, elem){

    elem.innerHTML += `

    <div class="actors_list__card actor-card"
         data-id="${actor.id}">

        <img
            class="actors_list__card-img actor-img"
            src="http://185.72.144.247:7757${actor.image_URL}"
            alt="actor-img"
        >

        <h3 class="actors_list__card-title actor-name">
            ${actor.name} ${actor.surname}
        </h3>

    </div>
    `
}




function draw_recent_actors(){

    actorsResentCards.innerHTML = ""

    const actorHistory = data.filter(actor =>

        actorsResent.includes(actor.id.toString())

    )


    actorHistory.sort((a, b) => {

        return (
            actorsResent.indexOf(a.id.toString())
            -
            actorsResent.indexOf(b.id.toString())
        )

    })

    actorHistory.forEach(actor => {

        draw_actor_card(actor, actorsResentCards)

    })

    if(actorHistory.length == 0){

        document.querySelector(".actors_resent")
            .style.display = "none"

    }

    else{

        document.querySelector(".actors_resent")
            .style.display = "block"

    }
}



async function get_all_actors(){

    try{

        const res = await fetch(
            "http://185.72.144.247:7757/actors"
        )

        if(!res.ok){

            throw new Error("Ошибка " + res.status)

        }

        data = await res.json()



        draw_page(0, 15)


        draw_recent_actors()

    }

    catch(err){

        console.error(err)

    }
}




window.addEventListener("load", function(){

    get_all_actors()

})

