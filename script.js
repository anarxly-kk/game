$(document).ready(function() {
    const N = 25; 
    const M = 60; 
    let currentNum = 1;
    let timeLeft = M;
    let timerInterval = null;

    function getRandomColor() {
        const colors = ['#2c3e50', '#e67e22', '#27ae60', '#2980b9', '#8e44ad', '#2c2c2c'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    function initGame() {
        $("#game-board").empty();
        currentNum = 1;
        timeLeft = M;
        $("#timer").text(timeLeft);
        $("#next-num").text(currentNum);
        clearInterval(timerInterval);
        timerInterval = null;

        let numbers = [];
        for (let i = 1; i <= N; i++) numbers.push(i);
        numbers.sort(() => Math.random() - 0.5);

        $.each(numbers, function(index, value) {
            let fontSize = Math.floor(Math.random() * (35 - 18 + 1)) + 18;
            let cell = $("<div></div>")
                .addClass("cell")
                .text(value)
                .css({
                    "font-size": fontSize + "px",
                    "color": getRandomColor(),
                    "font-weight": "bold"
                })
                .attr("data-value", value);
            $("#game-board").append(cell);
        });
    }

    $(document).on("click", ".cell", function() {
        if (timerInterval === null) {
            alert("Натисніть кнопку 'Почати гру'!");
            return;
        }

        let clickedVal = parseInt($(this).attr("data-value"));

        if (clickedVal === currentNum) {
            $(this).addClass("active");
            currentNum++;
            if (currentNum > N) {
                clearInterval(timerInterval);
                alert("ПЕРЕМОГА! Ви впорались!");
            } else {
                $("#next-num").text(currentNum);
            }
        }
    });

    $("#start-btn").click(function() {
        if(timerInterval) return; // Щоб не запускати кілька таймерів
        initGame();
        timerInterval = setInterval(function() {
            timeLeft--;
            $("#timer").text(timeLeft);
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                alert("ЧАС ВИЙШОВ! Спробуйте ще раз.");
                timerInterval = null;
            }
        }, 1000);
    });

    $("#reset-btn").click(function() {
        initGame();
    });

    initGame();
});