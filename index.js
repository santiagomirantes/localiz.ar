let mode = 0
const home_container = document.querySelector("#localiz_ar_home")
const pickup_container = document.querySelector("#localiz_ar_pickup")
const home_button = document.querySelector("#home_button")
const pickup_button = document.querySelector("#pickup_button")

home_button.onclick = ev => {
    ev.preventDefault()
    mode = 0
    home_container.style.display = "flex"
    pickup_container.style.display = "none"
}

pickup_button.onclick = ev => {
    ev.preventDefault()
    mode = 1
    home_container.style.display = "none"
    pickup_container.style.display = "flex"
}

async function start() {
    const data1 = await localiz_ar.start({
        parent: home_container,
        version:"5.0.3"
    })

    const data2 = await localiz_ar.startPickup({
        parent: pickup_container,
        version:"5.0.3"
    })

    pickup_container.style.display = "none"

    const result = document.querySelector("#result code")
    document.querySelector("#submit").onclick = ev => {
        try {
            ev.preventDefault()
            if (mode === 0) {
                const validation = localiz_ar.validate(data1)
                result.innerHTML = `//RESULTADO\n\n${JSON.stringify(validation)}`
            }
            else {
                const validation = localiz_ar.validatePickup(data2)
                result.innerHTML = `//RESULTADO\n\n${JSON.stringify(validation)}`
            }

        }
        catch (err) {
            result.innerHTML = `//RESULTADO\n\n"${err.message}"`
        }
        Prism.highlightAll()
    }

}

start()