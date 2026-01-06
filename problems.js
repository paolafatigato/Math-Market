// PROBLEMS DATABASE
// All math problems organized by product and difficulty level

const PROBLEMS = {
    apple: {
        easy: [
            {
                id: "apple_easy_01",
                product: "apple",
                difficulty: "easy",
                description: "5 apples cost 10€. What is the price of 1 apple?",
                correctAnswer: 2,
                reward: 5,
                timeLimit: 16
            },
            {
                id: "apple_easy_02",
                product: "apple",
                difficulty: "easy",
                description: "3 apples = 6€. What is the price of 1 apple?",
                correctAnswer: 2,
                reward: 5,
                timeLimit: 16
            },
            {
                id: "apple_easy_03",
                product: "apple",
                difficulty: "easy",
                description: "8 apples cost 12€. What is the price of 1 apple?",
                correctAnswer: 1.5,
                reward: 5,
                timeLimit: 16
            }
        ],
        medium: [
            {
                id: "apple_medium_01",
                product: "apple",
                difficulty: "medium",
                description: "10 apples = 15€ - 12 walnuts. 3 walnuts = 1€. What is the price of 1 apple?",
                correctAnswer: 1.1,
                reward: 10,
                timeLimit: 22
            },
            {
                id: "apple_medium_02",
                product: "apple",
                difficulty: "medium",
                description: "8 apples + 2€ = 14€. What is the price of 1 apple?",
                correctAnswer: 1.5,
                reward: 10,
                timeLimit: 22
            },
            {
                id: "apple_medium_03",
                product: "apple",
                difficulty: "medium",
                description: "6 apples = 18€ - 2 oranges. 1 orange = 3€. What is the price of 1 apple?",
                correctAnswer: 2,
                reward: 10,
                timeLimit: 22
            }
        ],
        hard: [
            {
                id: "apple_hard_01",
                product: "apple",
                difficulty: "hard",
                description: "15 apples = 3x + 12€, where x = 5€. What is the price of 1 apple?",
                correctAnswer: 1.8,
                reward: 20,
                timeLimit: 21
            },
            {
                id: "apple_hard_02",
                product: "apple",
                difficulty: "hard",
                description: "20 apples = 4y - 8€, where y = 10€. What is the price of 1 apple?",
                correctAnswer: 1.6,
                reward: 20,
                timeLimit: 21
            }
        ]
    },
    
    bread: {
        easy: [
            {
                id: "bread_easy_01",
                product: "bread",
                difficulty: "easy",
                description: "4 bread loaves cost 8€. What is the price of 1 loaf?",
                correctAnswer: 2,
                reward: 5,
                timeLimit: 16
            },
            {
                id: "bread_easy_02",
                product: "bread",
                difficulty: "easy",
                description: "5 loaves = 15€. What is the price of 1 loaf?",
                correctAnswer: 3,
                reward: 5,
                timeLimit: 16
            },
            {
                id: "bread_easy_03",
                product: "bread",
                difficulty: "easy",
                description: "2 loaves cost 5€. What is the price of 1 loaf?",
                correctAnswer: 2.5,
                reward: 5,
                timeLimit: 16
            }
        ],
        medium: [
            {
                id: "bread_medium_01",
                product: "bread",
                difficulty: "medium",
                description: "6 loaves = 15€ - 3€. What is the price of 1 loaf?",
                correctAnswer: 2,
                reward: 10,
                timeLimit: 22
            },
            {
                id: "bread_medium_02",
                product: "bread",
                difficulty: "medium",
                description: "10 loaves + 5€ = 35€. What is the price of 1 loaf?",
                correctAnswer: 3,
                reward: 10,
                timeLimit: 22
            },
            {
                id: "bread_medium_03",
                product: "bread",
                difficulty: "medium",
                description: "8 loaves = 20€ - 4 milk bottles. 1 milk bottle = 1€. What is the price of 1 loaf?",
                correctAnswer: 2,
                reward: 10,
                timeLimit: 22
            }
        ],
        hard: [
            {
                id: "bread_hard_01",
                product: "bread",
                difficulty: "hard",
                description: "10 loaves = 2y + 8€, where y = 6€. What is the price of 1 loaf?",
                correctAnswer: 2,
                reward: 20,
                timeLimit: 21
            },
            {
                id: "bread_hard_02",
                product: "bread",
                difficulty: "hard",
                description: "12 loaves = 5z - 10€, where z = 8€. What is the price of 1 loaf?",
                correctAnswer: 2.5,
                reward: 20,
                timeLimit: 21
            }
        ]
    },
    
    milk: {
        easy: [
            {
                id: "milk_easy_01",
                product: "milk",
                difficulty: "easy",
                description: "6 bottles of milk cost 12€. What is the price of 1 bottle?",
                correctAnswer: 2,
                reward: 5,
                timeLimit: 16
            },
            {
                id: "milk_easy_02",
                product: "milk",
                difficulty: "easy",
                description: "4 bottles = 6€. What is the price of 1 bottle?",
                correctAnswer: 1.5,
                reward: 5,
                timeLimit: 16
            },
            {
                id: "milk_easy_03",
                product: "milk",
                difficulty: "easy",
                description: "10 bottles cost 20€. What is the price of 1 bottle?",
                correctAnswer: 2,
                reward: 5,
                timeLimit: 16
            }
        ],
        medium: [
            {
                id: "milk_medium_01",
                product: "milk",
                difficulty: "medium",
                description: "8 bottles = 20€ - 4€. What is the price of 1 bottle?",
                correctAnswer: 2,
                reward: 10,
                timeLimit: 22
            },
            {
                id: "milk_medium_02",
                product: "milk",
                difficulty: "medium",
                description: "12 bottles + 3€ = 27€. What is the price of 1 bottle?",
                correctAnswer: 2,
                reward: 10,
                timeLimit: 22
            },
            {
                id: "milk_medium_03",
                product: "milk",
                difficulty: "medium",
                description: "6 bottles = 15€ - 3 apples. 1 apple = 1€. What is the price of 1 bottle?",
                correctAnswer: 2,
                reward: 10,
                timeLimit: 22
            }
        ],
        hard: [
            {
                id: "milk_hard_01",
                product: "milk",
                difficulty: "hard",
                description: "12 bottles = 4z - 8€, where z = 10€. What is the price of 1 bottle?",
                correctAnswer: 2.67,
                reward: 20,
                timeLimit: 21
            },
            {
                id: "milk_hard_02",
                product: "milk",
                difficulty: "hard",
                description: "15 bottles = 3w + 15€, where w = 10€. What is the price of 1 bottle?",
                correctAnswer: 3,
                reward: 20,
                timeLimit: 21
            }
        ]
    },
    
    cheese: {
        easy: [
            {
                id: "cheese_easy_01",
                product: "cheese",
                difficulty: "easy",
                description: "2 cheese blocks cost 10€. What is the price of 1 block?",
                correctAnswer: 5,
                reward: 5,
                timeLimit: 16
            },
            {
                id: "cheese_easy_02",
                product: "cheese",
                difficulty: "easy",
                description: "3 blocks = 12€. What is the price of 1 block?",
                correctAnswer: 4,
                reward: 5,
                timeLimit: 16
            },
            {
                id: "cheese_easy_03",
                product: "cheese",
                difficulty: "easy",
                description: "4 blocks cost 20€. What is the price of 1 block?",
                correctAnswer: 5,
                reward: 5,
                timeLimit: 16
            }
        ],
        medium: [
            {
                id: "cheese_medium_01",
                product: "cheese",
                difficulty: "medium",
                description: "5 cheese blocks = 30€ - 5€. What is the price of 1 block?",
                correctAnswer: 5,
                reward: 10,
                timeLimit: 22
            },
            {
                id: "cheese_medium_02",
                product: "cheese",
                difficulty: "medium",
                description: "6 blocks + 2€ = 32€. What is the price of 1 block?",
                correctAnswer: 5,
                reward: 10,
                timeLimit: 22
            },
            {
                id: "cheese_medium_03",
                product: "cheese",
                difficulty: "medium",
                description: "4 blocks = 24€ - 2 milk bottles. 1 milk bottle = 2€. What is the price of 1 block?",
                correctAnswer: 5,
                reward: 10,
                timeLimit: 22
            }
        ],
        hard: [
            {
                id: "cheese_hard_01",
                product: "cheese",
                difficulty: "hard",
                description: "8 blocks = 3w + 10€, where w = 10€. What is the price of 1 block?",
                correctAnswer: 5,
                reward: 20,
                timeLimit: 21
            },
            {
                id: "cheese_hard_02",
                product: "cheese",
                difficulty: "hard",
                description: "10 blocks = 4k - 20€, where k = 15€. What is the price of 1 block?",
                correctAnswer: 4,
                reward: 20,
                timeLimit: 21
            }
        ]
    },
    
    tomato: {
        easy: [
            {
                id: "tomato_easy_01",
                product: "tomato",
                difficulty: "easy",
                description: "10 tomatoes cost 5€. What is the price of 1 tomato?",
                correctAnswer: 0.5,
                reward: 5,
                timeLimit: 16
            },
            {
                id: "tomato_easy_02",
                product: "tomato",
                difficulty: "easy",
                description: "8 tomatoes = 4€. What is the price of 1 tomato?",
                correctAnswer: 0.5,
                reward: 5,
                timeLimit: 16
            },
            {
                id: "tomato_easy_03",
                product: "tomato",
                difficulty: "easy",
                description: "20 tomatoes cost 10€. What is the price of 1 tomato?",
                correctAnswer: 0.5,
                reward: 5,
                timeLimit: 16
            }
        ],
        medium: [
            {
                id: "tomato_medium_01",
                product: "tomato",
                difficulty: "medium",
                description: "15 tomatoes = 10€ - 2.50€. What is the price of 1 tomato?",
                correctAnswer: 0.5,
                reward: 10,
                timeLimit: 22
            },
            {
                id: "tomato_medium_02",
                product: "tomato",
                difficulty: "medium",
                description: "12 tomatoes + 1€ = 7€. What is the price of 1 tomato?",
                correctAnswer: 0.5,
                reward: 10,
                timeLimit: 22
            },
            {
                id: "tomato_medium_03",
                product: "tomato",
                difficulty: "medium",
                description: "16 tomatoes = 12€ - 4 bananas. 1 banana = 0.50€. What is the price of 1 tomato?",
                correctAnswer: 0.625,
                reward: 10,
                timeLimit: 22
            }
        ],
        hard: [
            {
                id: "tomato_hard_01",
                product: "tomato",
                difficulty: "hard",
                description: "20 tomatoes = 2k - 5€, where k = 10€. What is the price of 1 tomato?",
                correctAnswer: 0.75,
                reward: 20,
                timeLimit: 21
            },
            {
                id: "tomato_hard_02",
                product: "tomato",
                difficulty: "hard",
                description: "24 tomatoes = 5m - 8€, where m = 4€. What is the price of 1 tomato?",
                correctAnswer: 0.5,
                reward: 20,
                timeLimit: 21
            }
        ]
    },
    
    banana: {
        easy: [
            {
                id: "banana_easy_01",
                product: "banana",
                difficulty: "easy",
                description: "8 bananas cost 4€. What is the price of 1 banana?",
                correctAnswer: 0.5,
                reward: 5,
                timeLimit: 16
            },
            {
                id: "banana_easy_02",
                product: "banana",
                difficulty: "easy",
                description: "6 bananas = 3€. What is the price of 1 banana?",
                correctAnswer: 0.5,
                reward: 5,
                timeLimit: 16
            },
            {
                id: "banana_easy_03",
                product: "banana",
                difficulty: "easy",
                description: "10 bananas cost 6€. What is the price of 1 banana?",
                correctAnswer: 0.6,
                reward: 5,
                timeLimit: 16
            }
        ],
        medium: [
            {
                id: "banana_medium_01",
                product: "banana",
                difficulty: "medium",
                description: "12 bananas = 8€ - 2€. What is the price of 1 banana?",
                correctAnswer: 0.5,
                reward: 10,
                timeLimit: 22
            },
            {
                id: "banana_medium_02",
                product: "banana",
                difficulty: "medium",
                description: "10 bananas + 1€ = 6€. What is the price of 1 banana?",
                correctAnswer: 0.5,
                reward: 10,
                timeLimit: 22
            },
            {
                id: "banana_medium_03",
                product: "banana",
                difficulty: "medium",
                description: "15 bananas = 10€ - 2 apples. 1 apple = 1€. What is the price of 1 banana?",
                correctAnswer: 0.533,
                reward: 10,
                timeLimit: 22
            }
        ],
        hard: [
            {
                id: "banana_hard_01",
                product: "banana",
                difficulty: "hard",
                description: "16 bananas = 3m - 4€, where m = 6€. What is the price of 1 banana?",
                correctAnswer: 0.875,
                reward: 20,
                timeLimit: 21
            },
            {
                id: "banana_hard_02",
                product: "banana",
                difficulty: "hard",
                description: "20 bananas = 2n + 5€, where n = 7.50€. What is the price of 1 banana?",
                correctAnswer: 1,
                reward: 20,
                timeLimit: 21
            }
        ]
    }
};

// PRODUCTS DATA
const PRODUCTS = [
    { name: "apple", emoji: "🍎" },
    { name: "bread", emoji: "🍞" },
    { name: "milk", emoji: "🥛" },
    { name: "cheese", emoji: "🧀" },
    { name: "tomato", emoji: "🍅" },
    { name: "banana", emoji: "🍌" }
];
