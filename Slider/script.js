let wrapper = document.querySelector(".wrapper")
let siderImg = [...document.querySelectorAll(".sider__img")]
let nextBtn = document.querySelector(".next__btn")
let nextPrev = document.querySelector(".next__prev")

let i = 0

nextBtn.addEventListener("click", () => {
    siderImg[i].style.display = "none"
    i++
    if (i >= siderImg.length) {
        i = 0
    }
    console.log(i);
    siderImg[i].style.display = "block"

})

nextPrev.addEventListener("click", () => {
    siderImg[i].style.display = "none"
    i--
    if (i < 0) {
        i = siderImg.length - 1
    }
    siderImg[i].style.display = "block"
})

let stop;

function slider() {
    stop = setTimeout(() => {
        siderImg[i].style.display = "none"
        i++
        if (i >= siderImg.length) {
            i = 0
        }
        console.log(i);
        siderImg[i].style.display = "block"

        slider()
    }, 1000);
}

slider()

wrapper.addEventListener('mouseover', () => {
    clearInterval(stop)
})
wrapper.addEventListener('mouseout', slider)