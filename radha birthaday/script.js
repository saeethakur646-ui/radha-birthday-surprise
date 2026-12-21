function closeWelcome() {
    document.getElementById("welcomePopup").remove();
}

function startSurprise() {

    const container = document.getElementById("mainContainer");

    container.innerHTML = `

        <p class="eyebrow">THE BIGGEST DAY IS HERE!</p>

        <h1>Happy Birthday<br><span>Radha!</span></h1>

        <div class="character">
            <img src="images/shinchan.png" alt="Shinchan celebrating">
        </div>

        <h2>Let's Make a Wish! ✨</h2>

        <p class="message">
            You deserve all the happiness in this world.
            <br>
            May every dream of yours come true!
        </p>

        <div class="cake-area">

            <div class="cake" id="birthdayCake">

                <div class="candle-row">
                    <div class="candle"><div class="flame"></div></div>
                    <div class="candle"><div class="flame"></div></div>
                    <div class="candle"><div class="flame"></div></div>
                </div>

                <div class="cake-top"></div>
                <div class="cake-bottom"></div>

            </div>

            <div class="cake-plate"></div>

        </div>

        <button onclick="blowCandles()" id="blowButton">
            Blow the Candles! 🌬️
        </button>

        <p class="footer">A WISH JUST FOR YOU ♡</p>
    `;

    balloons();
    confetti();
}

function blowCandles() {

    document.getElementById("birthdayCake").classList.add("blown");

    document.getElementById("blowButton").innerText =
        "Wish Made! ✨";

    confetti();

    setTimeout(showQuestion, 1200);
}

function showQuestion() {

    const container = document.getElementById("mainContainer");

    container.innerHTML = `

        <p class="eyebrow">ONE LITTLE QUESTION...</p>

        <h1>Radha, <span>listen!</span></h1>

        <div class="character">
            <img src="images/shinchan.png" alt="Shinchan">
        </div>

        <h2>Do you love your best friend? 🥺</h2>

        <div class="question-area">

            <div class="answer-buttons">

                <button onclick="sayYes()">
                    YES! ❤️
                </button>

                <button id="noButton">
                    NO 🙄
                </button>

            </div>

        </div>
    `;

    const noButton = document.getElementById("noButton");

    noButton.addEventListener("mouseenter", moveNoButton);
    noButton.addEventListener("click", moveNoButton);

    noButton.addEventListener("touchstart", function(event) {
        event.preventDefault();
        moveNoButton();
    });
}

function moveNoButton() {

    const button = document.getElementById("noButton");

    if (!button) return;

    button.style.position = "fixed";

    const maxX = window.innerWidth - button.offsetWidth - 20;
    const maxY = window.innerHeight - button.offsetHeight - 20;

    button.style.left = Math.max(10, Math.random() * maxX) + "px";
    button.style.top = Math.max(10, Math.random() * maxY) + "px";
}

function sayYes() {

    const container = document.getElementById("mainContainer");

    container.innerHTML = `

        <p class="eyebrow">I KNEW IT!!</p>

        <h1>YAYYYY <span>Radha!</span></h1>

        <div class="character">
            <img src="images/shinchan.png" alt="Shinchan">
        </div>

        <h2>You're the sweetest! 💗</h2>

        <p class="message">
            You just unlocked your final surprise!
            <br><br>
            Never forget how special you are.
            <br>
            Sending you the biggest hug ever!
        </p>

        <br>

        <button onclick="showGift()">
            Open Your Final Gift 🎁
        </button>
    `;

    confetti();
}

function showGift() {

    const container = document.getElementById("mainContainer");

    container.innerHTML = `

        <p class="eyebrow">A LITTLE WORLD OF OURS</p>

        <h1>Our <span>Memories!</span></h1>

        <p class="message">
            Every picture has a story.
            Every story has a little piece of us. ❤️
        </p>

        <div class="memory-gallery">

            <div class="memory-card">
                <img src="images/photo1.jpg" alt="Our memory 1">
                <p>Partners in every kind of madness! 😂</p>
            </div>

            <div class="memory-card">
                <img src="images/photo2.jpg" alt="Our memory 2">
                <p>Some moments are simply priceless. 💗</p>
            </div>

            <div class="memory-card">
                <img src="images/photo3.jpg" alt="Our memory 3">
                <p>Normal? Never heard of it! 🤣</p>
            </div>

            <div class="memory-card">
                <img src="images/photo4.jpg" alt="Our memory 4">
                <p>Memories I would choose again and again. 🥹</p>
            </div>

            <div class="memory-card">
                <img src="images/photo5.jpg" alt="Silly Selfies">
                <p>Bad Pictures, Perfect Memories! 📸</p>
            </div>

            <div class="memory-card">
                <img src="images/photo6.jpg" alt="Our unforgettable moments">
                <p>Crazy Days, Crazy Us, Endless Memories! 🤪❤️</p>
            </div>

        </div>

        <button onclick="showLetters()">
            Read Your Special Letters 💌
        </button>

        <p class="footer">FOREVER FULL OF MEMORIES ♡</p>
    `;
}

function balloons() {

    const emojis = ["🎈", "🎈", "🎈", "💗", "✨"];

    for (let i = 0; i < 15; i++) {

        const balloon = document.createElement("div");

        balloon.className = "balloon";
        balloon.textContent = emojis[i % emojis.length];

        balloon.style.left = Math.random() * 100 + "vw";
        balloon.style.animationDelay = Math.random() * 5 + "s";

        document.body.appendChild(balloon);

        setTimeout(() => balloon.remove(), 9000);
    }
}

function confetti() {

    const emojis = ["🎉", "✨", "💖", "🎊", "🌸"];

    for (let i = 0; i < 45; i++) {

        const item = document.createElement("div");

        item.className = "confetti";
        item.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        item.style.left = Math.random() * 100 + "vw";
        item.style.animationDuration = (2 + Math.random() * 3) + "s";

        document.body.appendChild(item);

        setTimeout(() => item.remove(), 5000);
    }
}

function showLetters() {

    const container = document.getElementById("mainContainer");

    container.innerHTML = `

        <p class="eyebrow">A FEW WORDS FROM MY HEART</p>

        <h1>Open When <span>...</span></h1>

        <p class="message">
            Choose a letter, birthday girl! 💗
        </p>

        <div class="letter-buttons">

            <button onclick="readLetter('sad')">
                When You're Sad 🥺
            </button>

            <button onclick="readLetter('miss')">
                When You Miss Me 💌
            </button>

            <button onclick="readLetter('bored')">
                When You're Bored 😂
            </button>

            <button onclick="readLetter('laugh')">
                when you want to laugh😂
            </button>

            <button onclick="readLetter('love')">
                When You Need Love ❤️
            </button>

        </div>

        <p class="footer">A LETTER FOR EVERY MOOD ♡</p>
    `;
}

function readLetter(type) {

    const letters = {

        sad: {
            title: "A Hug For You 🥺",
            text: "Hey Radha, don't let one bad day make you forget how wonderful you are. You deserve happiness, peace and all the beautiful things in life. And whenever life gets difficult, remember that you don't have to face everything alone. I'm always cheering for you. ❤️"
        },

        miss: {
            title: "Missing Me Already? 😂",
            text: "Awww! Someone is missing their favourite human! I know I'm unforgettable, but please control your emotions. 😂 Sending you the biggest virtual hug. Love you!"
        },

        bored: {
            title: "Go Find Some Trouble! 🤣",
            text: "If you're bored, please remember that being peaceful is not our speciality. Go eat something, laugh loudly, dance randomly and create another ridiculous memory. That's an order!"
        },

        laugh: {
            title:"Our Funny Moment🤣",
            text: `Dear Radha,

Remember when I fell off my cycle near the gutter? 😭

Any normal best friend would have helped me get up, but YOU decided to sit down and laugh at me! 😂

I was lying there near the gutter, and instead of helping your bestie, you were enjoying the funniest show of your life!

I don't know what was more painful — falling off my cycle or seeing you laugh instead of helping me! 🤣

But honestly, this is one of those crazy memories I'll always remember.

Love you, you heartless comedian! ❤️`
        },

        love: {
            title: "A Little Reminder ❤️",
            text: "You are important, loved and appreciated more than you know. Never doubt your worth. The world is lucky to have someone like you in it. Keep shining, birthday girl!"
        }

    };

    const letter = letters[type];

    const container = document.getElementById("mainContainer");

    container.innerHTML = `

        <div class="letter-paper">

            <div class="letter-icon">💌</div>

            <h1>${letter.title}</h1>

            <p class="letter-text">${letter.text}</p>

            <p class="footer">WITH LOTS OF LOVE ♡</p>

            <button onclick="showLetters()">
                Read Another Letter 💗
            </button>

        </div>
    `;
}