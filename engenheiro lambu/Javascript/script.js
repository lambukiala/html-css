/*Typing Text code*/
var sliderCounter = 0;
var sliderContent = [
    "Desenvolvedor",
    "Contablista",
    "code",

]

var sliderValue = document.querySelector("#SliderValue");
function slide() {
    if (sliderCounter >= sliderContent.length) {
        sliderCounter = 0;
    }

    sliderValue.innerHTML = "";
    sliderValue.classList.remove("holder-animation")
    void sliderValue.offsetwidth;
    sliderValue.classList.add("holder-animation")

    for (i = 0; i < sliderContent[sliderCounter].length; i++) {
        let letterDiv = document.createElement("div");
        letterDiv.innerHTML = sliderContent[sliderCounter] [i]

        if (letterDiv.innerHTML == "") {
            letterDiv.innerHTML = "&nbsp;";
        }
        letterDiv.classList.add("start")
        letterDiv.classList.add("animation")
        letterDiv.style.animationDelay = i / 10 + "s";
        sliderValue.appendChild(letterDiv);

    }
    sliderCounter++;
}

slide();
setInterval(slide, 2000);







$('.menu-btn').click(function() {
    $('.menu').toggleClass("active");
    $('.menu-btn i').toggleClass("active");
})

const sr = ScrollReveal ({
    origin: "top",
    disance: "80px",
    duration: 2000,
    reset: true

});

sr.reveal(".featured-text", {});
sr.reveal(".home-img", {delay:100});
sr.reveal(".heading", {});

emailjs.init("pQTi7NYr9CCaALCim");
document.getElementById("contact_form").addEventListener("submit", function(event){
    event.preventDefault();

    const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        number: document.getElementById("number").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    }

    const serviceID = "service_k1hp6yg";
    const templateID = "template_rtxlllt";
    const submitButton = document.getElementById("submit_Button");
    submitButton.textContent = "Enviando...";
    submitButton.disabled = true;

    emailjs.send(serviceID, templateID, formData)
    .then(() => {
       Toastify({

            text: "E-mail enviado com sucesso!",
            duration: 3000,
            style: {
                background: "#28a745",
                color: "#f4f4f4"
            }
        }).showToast();

        document.getElementById("contact_form").reset();
    })
    .catch((error) => {

        Toastify({

            text: "Erro ao enviar e-mail!",
            duration: 3000,
            style: {
                background: "#dc3545",
                color: "#f4f4f4"
            }
        }).showToast();



         console.error("Erro no envio", error);
    })

    .finally(() => {
        submitButton.textContent = "Enviar mensagem";
        submitButton.disabled = false;
    })
    
     
});