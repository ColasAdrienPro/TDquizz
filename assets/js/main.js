const btnBegin = document.querySelector("#btnBegin")
const quizz = [
    {
        question: "Quelles est la couleur du cheval blanc d'henry IV",
        choice: ["noir", "blanc", "marron", "rose"],
        answer: "blanc"
    },
    {
        question: "combien de doigts possede un humain",
        choice: ["8", "5", "10", "20"],
        answer: "10"
    }, {
        question: "3 + 7",
        choice: ["10", "11", "12", "9"],
        answer: "10"
    }, {
        question: "comment dire bonjour en anglais",
        choice: ["hi", "sup", "bonjoure", "hello"],
        answer: "hello"
    }, {
        question: "Quelle est l'objectif de la vie",
        choice: ["s'amuser", "42", "obéir", "aucun"],
        answer: "42"
    },
]
let index = 0
let score = 0
btnBegin.addEventListener('click', () => {
    displayQuestion()


})

function randomize(min, max) {
    return Math.round(Math.random() * (max - min) + min)
}

function displayQuestion() {
    const sect = document.querySelector("#questionContainer")
    sect.classList.add("question")
    sect.innerHTML = ""
    const q = document.createElement("h2")
    q.classList.add("title")
    q.textContent = quizz[index].question
    sect.appendChild(q)
    displaychoice()


}

function displaychoice() {
    const sect = document.querySelector("#questionContainer")
    const choicecontainer = document.createElement("div")
    choicecontainer.classList.add("choicebox")
    sect.appendChild(choicecontainer)
    quizz[index].choice.forEach(response => {
        const choices = document.createElement("button")
        choicecontainer.appendChild(choices)
        choices.setAttribute("type", "button")
        choices.classList.add("button")
        choices.textContent = response
        choices.addEventListener('click', () => {

            goodanswer(response)
        })
    });
}

function goodanswer(answer) {

    if (answer == quizz[index].answer) {
        score++
        console.log("win");

    }
    index++
    if (index >= quizz.length) {
        endresult()
        return
    }
    displayQuestion()
}

function endresult() {
    const sect = document.querySelector("#questionContainer")
    sect.innerHTML = ""
    const result = document.createElement("h2")
    result.classList.add("title")
    sect.appendChild(result)
    result.textContent = score + " / " + (quizz.length)
    const comm = document.createElement("p")
    comm.classList.add("title")
    sect.appendChild(comm)
    if (score == 0) {
        comm.textContent = "t'es mauvais"
    } else if (score == 5) {
        comm.textContent = "t'es le plus fort des nuls"
    } else {
        comm.textContent = "tu peux mieux faire"
    }
    const restart = document.createElement("button")
    sect.appendChild(restart)
    restart.textContent = "Recommencer"
    restart.addEventListener("click", () => {
        index = 0
        score = 0
        displayQuestion()
    })
}
