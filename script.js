// TEXTO DA CARTA
const message = `Meu amor, queria poder te dar um abraço daqueles bem demorados, te fazer carinho no cabelo e deixar você descansar um pouquinho de tudo que te cansa. Queria que, quando os dias fossem difíceis, você encontrasse em mim um lugar onde pudesse ficar tranquila, sem precisar esconder o que sente ou fingir que está tudo bem. Eu gosto de cuidar de você, de me preocupar se você chegou bem, se comeu, se está descansando e de querer fazer seu dia um pouquinho melhor, mesmo que seja com coisas pequenas. Você merece muito carinho, muita paciência e alguém que saiba cuidar do seu coração com delicadeza. E eu queria ser esse alguém pra você. Queria que você se sentisse segura nos meus braços, que nunca faltasse aconchego quando precisasse e que, nos dias em que tudo parecer pesado, você lembrasse que não precisa enfrentar tudo sozinha. Eu queria cuidar de você nos detalhes, nos dias bons e principalmente nos difíceis.`;

// ELEMENTOS
const textElement = document.getElementById("text");
const letter = document.getElementById("letter");
const giftButton = document.getElementById("gift");
const giftScene = document.getElementById("giftScene");
const replayButton = document.getElementById("replay");
const stars = document.getElementById("stars");
const petalsContainer = document.getElementById("petals");

// CONFIGURAÇÕES
let index = 0;
let typingInterval;
let opened = false;

// EFEITO DE DIGITAÇÃO
function typeText() {
    if (index < message.length) {
        textElement.textContent += message.charAt(index);
        index++;

        typingInterval = setTimeout(typeText, 38);
    } else {
        finishTyping();
    }
}

// QUANDO TERMINAR DE ESCREVER
function finishTyping() {
    clearTimeout(typingInterval);

    giftButton.style.opacity = "1";
    giftButton.style.pointerEvents = "auto";
    giftButton.style.transform = "translateY(0)";

    giftButton.classList.add("visible");
}

// COMEÇAR A CARTA
function startLetter() {
    index = 0;
    textElement.textContent = "";

    giftButton.style.opacity = "0";
    giftButton.style.pointerEvents = "none";

    giftScene.style.display = "none";
    letter.style.display = "flex";

    opened = false;

    typeText();
}

// ABRIR O PRESENTE
giftButton.addEventListener("click", () => {
    if (opened) return;

    opened = true;

    letter.style.opacity = "0";
    letter.style.transform = "translateY(-20px)";

    setTimeout(() => {
        letter.style.display = "none";

        giftScene.style.display = "flex";
        giftScene.style.opacity = "0";

        setTimeout(() => {
            giftScene.style.opacity = "1";
            giftScene.classList.add("show");
        }, 100);

        createPetals();
    }, 800);
});

// RECOMEÇAR
replayButton.addEventListener("click", () => {
    giftScene.style.opacity = "0";

    setTimeout(() => {
        giftScene.style.display = "none";

        letter.style.display = "flex";
        letter.style.opacity = "1";
        letter.style.transform = "translateY(0)";

        startLetter();
    }, 700);
});

// ESTRELAS
function createStars() {
    for (let i = 0; i < 70; i++) {
        const star = document.createElement("span");

        star.classList.add("star");

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 5 + "s";
        star.style.animationDuration =
            2 + Math.random() * 4 + "s";

        stars.appendChild(star);
    }
}

// PÉTALAS FLUTUANDO
function createPetals() {
    petalsContainer.innerHTML = "";

    for (let i = 0; i < 22; i++) {
        const petal = document.createElement("span");

        petal.classList.add("floating-petal");

        petal.style.left = Math.random() * 100 + "%";
        petal.style.animationDelay = Math.random() * 8 + "s";
        petal.style.animationDuration =
            6 + Math.random() * 8 + "s";

        petal.style.opacity = 0.3 + Math.random() * 0.6;
        petal.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        petalsContainer.appendChild(petal);
    }
}

// INICIALIZAÇÃO
giftButton.style.opacity = "0";
giftButton.style.pointerEvents = "none";
giftButton.style.transform = "translateY(15px)";

giftScene.style.display = "none";

createStars();
startLetter();
