        var quotes = [//ديه كد علشان اعمل جوها object ياعم ارجع للمحاضره علشان متتسوحش تاني
            { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
            { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
            { text: "You miss 100% of the shots you don’t take.", author: "Wayne Gretzky" },
            { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
            { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
            { text: "Don’t count the days, make the days count.", author: "Muhammad Ali" },
            { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
            { text: "Life is 10% what happens to us and 90% how we react to it.", author: "Charles R. Swindoll" }
        ];

        var lastIndex = -1;

        function generateQuote() {
            var randomIndex;

             
            do {
                randomIndex = Math.floor(Math.random() * quotes.length);
            } while (randomIndex === lastIndex);

            lastIndex = randomIndex;

            
            document.getElementById("quote").innerHTML = `<i>"${quotes[randomIndex].text}"</i>`;
            document.getElementById("author").innerHTML = `<b>— ${quotes[randomIndex].author}.</b>`;
        }