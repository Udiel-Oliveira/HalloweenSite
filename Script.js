// Array de receitas - ADICIONE NOVAS RECEITAS AQUI
const recipes = [
    {
        "id": 1,
        "title": "Boo Red Velvet Halloween",
        "image": "Assets/RecipesImages/BoloRedVelvet.png",
        "time": "45 min",
        "servings": "8 people",
        "difficulty": "Medium",
        "ingredients": [
            "2 cups all-purpose flour",
            "1½ cups sugar",
            "3 tablespoons cocoa powder",
            "1 teaspoon baking soda",
            "1 teaspoon salt",
            "2 large eggs",
            "1 cup vegetable oil",
            "1 cup buttermilk",
            "2 tablespoons red food coloring",
            "1 teaspoon vanilla extract",
            "1 teaspoon white vinegar"
        ],
        "topping": {
            "title": "Cream Cheese Frosting",
            "ingredients": [
                "200g cream cheese",
                "½ cup unsalted butter",
                "4 cups powdered sugar",
                "1 teaspoon vanilla extract"
            ]
        },
        "steps": [
            "Preheat oven to 180°C (350°F). Grease and flour two 20cm round pans.",
            "In a large bowl, mix flour, sugar, cocoa powder, baking soda, and salt.",
            "In another bowl, beat eggs, oil, buttermilk, red coloring, and vanilla.",
            "Add wet ingredients to dry and mix until smooth.",
            "Add vinegar and gently mix. Batter will become airy.",
            "Divide batter between pans and bake for 25–30 minutes or until a toothpick comes out clean.",
            "Let cool completely before removing from pans.",
            "For frosting, beat cream cheese and butter until creamy. Gradually add powdered sugar and vanilla.",
            "Assemble the cake with alternating layers of cake and frosting. Decorate with Halloween themes!"
        ],
        "tips": [
            "🎃 Use gel food coloring for a richer color",
            "👻 Decorate with marshmallow ghosts",
            "🕷️ Add white chocolate spiderwebs",
            "🦇 Make chocolate bats for decoration"
        ]
    },
    {
        "id": 2,
        "title": "Zombie Brain Cupcakes",
        "image": "Assets/RecipesImages/3.png",
        "time": "50 min",
        "servings": "12 cupcakes",
        "difficulty": "Medium",
        "ingredients": [
            "1½ cups all-purpose flour",
            "1 cup sugar",
            "½ cup cocoa powder",
            "1 teaspoon baking powder",
            "½ teaspoon baking soda",
            "½ teaspoon salt",
            "2 eggs",
            "½ cup oil",
            "¾ cup milk",
            "1 teaspoon vanilla extract"
        ],
        "topping": {
            "title": "Pink Brain Buttercream",
            "ingredients": [
                "1 cup butter",
                "4 cups powdered sugar",
                "2 tablespoons milk",
                "Pink/red food coloring",
                "Red jelly for details"
            ]
        },
        "steps": [
            "Preheat oven to 180°C (350°F) and prepare cupcake liners.",
            "Mix all dry ingredients.",
            "Beat eggs, oil, milk, and vanilla.",
            "Combine everything until smooth batter forms.",
            "Divide into cupcake liners and bake for 18–20 minutes.",
            "Let cool completely.",
            "Prepare buttercream by beating butter until fluffy, then gradually add sugar.",
            "Add pink coloring until it resembles brain color.",
            "Use piping tip to create brain texture.",
            "Finish with drops of red jelly!"
        ],
        "tips": [
            "🧠 Use round piping tip for brain texture",
            "💉 Make irregular lines to resemble veins",
            "🎨 Mix pink and red for realistic color",
            "👻 Add bulging edible eyes"
        ]
    },
    {
        "id": 3,
        "title": "Spiderweb Cookies",
        "image": "Assets/RecipesImages/4.png",
        "time": "35 min",
        "servings": "24 cookies",
        "difficulty": "Easy",
        "ingredients": [
            "2¼ cups all-purpose flour",
            "1 teaspoon baking soda",
            "½ teaspoon salt",
            "1 cup softened butter",
            "¾ cup sugar",
            "¾ cup brown sugar",
            "2 eggs",
            "2 teaspoons vanilla extract",
            "2 cups chocolate chips",
            "Melted white chocolate for web"
        ],
        "steps": [
            "Preheat oven to 180°C (350°F).",
            "Mix flour, baking soda, and salt.",
            "Beat butter with sugars until creamy.",
            "Add eggs and vanilla, beating well.",
            "Gradually incorporate dry ingredients.",
            "Add chocolate chips.",
            "Form balls and place on lined baking sheet.",
            "Bake for 10–12 minutes.",
            "Let cool completely.",
            "Melt white chocolate and pipe concentric circles, then drag lines from center outward to create webs!"
        ],
        "tips": [
            "🕸️ Use toothpick to drag web lines",
            "🕷️ Add chocolate spider in the center",
            "⚫ Use round cookie as perfect base",
            "❄️ Let white chocolate set in fridge"
        ]
    },
    {
        "id": 4,
        "title": "Strawberry Ghosts",
        "image": "Assets/RecipesImages/13.png",
        "time": "20 min",
        "servings": "15 ghosts",
        "difficulty": "Easy",
        "ingredients": [
            "15 large fresh strawberries",
            "200g white chocolate",
            "2 tablespoons heavy cream",
            "Dark chocolate chips for eyes",
            "Lollipop sticks"
        ],
        "steps": [
            "Wash and dry strawberries thoroughly.",
            "Insert a lollipop stick into each strawberry.",
            "Melt white chocolate with cream in a double boiler.",
            "Dip each strawberry in white chocolate to fully coat.",
            "Let excess drip off.",
            "Place on parchment paper to dry.",
            "Before chocolate sets, add two chocolate chips for eyes.",
            "Use a toothpick to draw the mouth.",
            "Let set completely in fridge for 20 minutes.",
            "Serve on a graveyard-themed plate!"
        ],
        "tips": [
            "👻 Use very dry strawberries for better coating",
            "😱 Make different ghost expressions",
            "🎃 Serve in cups with brown sugar (dirt)",
            "❄️ Keep refrigerated until serving"
        ]
    },
    {
        "id": 5,
        "title": "Graveyard Brownies",
        "image": "Assets/RecipesImages/5.png",
        "time": "40 min",
        "servings": "12 brownies",
        "difficulty": "Easy",
        "ingredients": [
            "200g dark chocolate",
            "¾ cup butter",
            "1¼ cups sugar",
            "3 eggs",
            "1 teaspoon vanilla extract",
            "¾ cup all-purpose flour",
            "¼ cup cocoa powder",
            "Rectangular cookies for tombstones",
            "Black icing to write RIP",
            "Crushed cookies for dirt"
        ],
        "steps": [
            "Preheat oven to 180°C (350°F) and grease a square pan.",
            "Melt chocolate with butter in a double boiler.",
            "Beat sugar with eggs until foamy.",
            "Add melted chocolate and vanilla.",
            "Mix in sifted flour and cocoa.",
            "Pour into pan and bake for 25–30 minutes.",
            "Let cool completely and cut into squares.",
            "Write 'RIP' on cookies with black icing.",
            "Insert tombstones into brownies.",
            "Sprinkle crushed cookies around as graveyard dirt!"
        ],
        "tips": [
            "⚰️ Use Milano or wafer cookies for tombstones",
            "🪦 Write funny messages: 'RIP Diet', 'Here Lies My Willpower'",
            "🌙 Add fondant bats",
            "💀 Decorate with sugar skulls"
        ]
    },
    {
        "id": 6,
        "title": "Black Candy Apples",
        "image": "Assets/RecipesImages/6.png",
        "time": "25 min",
        "servings": "8 apples",
        "difficulty": "Easy",
        "ingredients": [
            "8 small green apples",
            "2 cups sugar",
            "¾ cup water",
            "½ cup corn syrup",
            "Black gel food coloring",
            "Popsicle sticks",
            "Edible gold or silver glitter",
            "Spooky sprinkles for decoration"
        ],
        "steps": [
            "Wash apples well and dry completely.",
            "Remove stems and insert popsicle sticks.",
            "In a saucepan, mix sugar, water, and corn syrup.",
            "Heat over medium-high without stirring until it reaches 150°C (hard crack stage).",
            "Remove from heat and add black gel coloring gradually until deep black.",
            "Dip each apple into the syrup, turning to coat completely.",
            "Let excess drip off.",
            "Place on greased parchment paper.",
            "While still sticky, sprinkle edible glitter.",
            "Let harden completely before serving!"
        ],
        "tips": [
            "🍎 Use room temperature apples",
            "✨ Add glitter before syrup hardens",
            "🦇 Stick edible paper bats",
            "⚠️ Caution: syrup is extremely hot!"
        ]
    },
    {
        "id": 7,
        "title": "Ham Mummy Pizza",
        "image": "Assets/RecipesImages/7.png",
        "time": "30 min",
        "servings": "4 servings",
        "difficulty": "Easy",
        "ingredients": [
            "1 ready-made pizza dough",
            "1 cup tomato sauce",
            "2 cups shredded mozzarella cheese",
            "200g sliced ham",
            "Black olives for eyes",
            "Oregano to taste",
            "Olive oil for brushing"
        ],
        "steps": [
            "Preheat the oven to 220°C (428°F).",
            "Spread the pizza dough on a baking sheet.",
            "Spread tomato sauce, leaving the edges uncovered.",
            "Top with mozzarella cheese.",
            "Cut the ham into thin strips.",
            "Arrange the ham strips in a mummy-like pattern, crossing them irregularly.",
            "Leave spaces for the eyes.",
            "Bake for 15–20 minutes until the cheese melts and turns golden.",
            "Remove from oven and place halved olives in the eye spaces.",
            "Serve hot!"
        ],
        "tips": [
            "🧟 Use irregular strips for a realistic effect",
            "👁️ Stuffed olives work even better",
            "🧀 Try white cheese for a lighter mummy",
            "🌿 Sprinkle oregano before baking"
        ]
    },
    {
        "id": 8,
        "title": "Chocolate Ghost Popsicles",
        "image": "Assets/RecipesImages/8.png",
        "time": "30 min + 2h freezer",
        "servings": "10 popsicles",
        "difficulty": "Easy",
        "ingredients": [
            "300g white chocolate",
            "200ml heavy cream",
            "3 tablespoons sweetened condensed milk",
            "1 teaspoon vanilla extract",
            "Popsicle sticks",
            "Melted dark chocolate for decorating",
            "Ghost-shaped silicone molds"
        ],
        "steps": [
            "Melt the white chocolate in a double boiler.",
            "Add cream, condensed milk, and vanilla.",
            "Mix until smooth and creamy.",
            "Pour the mixture into ghost molds.",
            "Insert popsicle sticks in the center.",
            "Freeze for at least 2 hours.",
            "Carefully unmold.",
            "Melt dark chocolate and pipe spooky eyes and mouth.",
            "Let the decorative chocolate set.",
            "Serve immediately or keep frozen!"
        ],
        "tips": [
            "👻 Use silicone molds for easy release",
            "😱 Vary the ghost expressions",
            "🎨 Add white coloring for a more opaque look",
            "❄️ Keep frozen until serving"
        ]
    },
    {
        "id": 9,
        "title": "Monster Eye Donuts",
        "image": "Assets/RecipesImages/9.png",
        "time": "45 min",
        "servings": "12 donuts",
        "difficulty": "Medium",
        "ingredients": [
            "2 cups all-purpose flour",
            "½ cup sugar",
            "2 teaspoons baking powder",
            "½ teaspoon salt",
            "¾ cup milk",
            "2 eggs",
            "¼ cup melted butter",
            "1 teaspoon vanilla extract",
            "Oil for frying"
        ],
        "topping": {
            "title": "Monster Eye Topping",
            "ingredients": [
                "2 cups powdered sugar",
                "3 tablespoons milk",
                "Green, red, and black food coloring",
                "Round candies for iris",
                "Chocolate sprinkles for pupil"
            ]
        },
        "steps": [
            "Mix flour, sugar, baking powder, and salt.",
            "Beat milk, eggs, butter, and vanilla.",
            "Combine everything into a soft dough.",
            "Roll out dough and cut circles with a donut cutter.",
            "Fry in hot oil (180°C / 356°F) for 2–3 minutes per side.",
            "Drain on paper towels.",
            "Prepare white glaze with powdered sugar and milk.",
            "Dip half of the donuts in the glaze.",
            "Place a round candy in the center as the iris.",
            "Add a chocolate sprinkle in the center as the pupil.",
            "Use red glaze to draw bloody veins around!"
        ],
        "tips": [
            "👁️ Vary iris colors (green, blue, yellow)",
            "🩸 Make veins with thin red glaze",
            "😱 Wide-open or squinting eyes",
            "🎨 Use gel coloring for intense colors"
        ]
    },
    {
        "id": 10,
        "title": "Spiderweb Pavlova",
        "image": "Assets/RecipesImages/10.png",
        "time": "2h (including baking)",
        "servings": "8 servings",
        "difficulty": "Hard",
        "ingredients": [
            "4 egg whites",
            "1 cup granulated sugar",
            "1 teaspoon white vinegar",
            "1 teaspoon cornstarch",
            "1 teaspoon vanilla extract",
            "Black gel food coloring",
            "300ml heavy cream",
            "2 tablespoons powdered sugar",
            "Red berries for decoration"
        ],
        "steps": [
            "Preheat oven to 120°C (248°F).",
            "Beat egg whites until stiff peaks form.",
            "Gradually add sugar, beating until glossy.",
            "Add vinegar, cornstarch, and vanilla, mixing gently.",
            "Set aside 3 tablespoons of meringue and mix with black coloring.",
            "Draw a 20cm circle on parchment paper.",
            "Spread white meringue inside the circle to form a nest.",
            "Pipe concentric circles with black meringue.",
            "Use a toothpick to drag lines from center outward to create a web.",
            "Bake for 1h30min, then turn off oven and let cool inside.",
            "Whip cream with sugar until stiff.",
            "Assemble with whipped cream and berries!"
        ],
        "tips": [
            "🕸️ Make the web before baking",
            "🍓 Use strawberries, blackberries, and raspberries",
            "⚪ Perfect meringue = grease-free bowl",
            "🕷️ Add a chocolate spider in the center"
        ]
    },
    {
        "id": 11,
        "title": "Mummy Hot Dogs",
        "image": "Assets/RecipesImages/11.png",
        "time": "25 min",
        "servings": "8 mummies",
        "difficulty": "Easy",
        "ingredients": [
            "8 hot dogs",
            "1 roll of ready-made puff pastry",
            "1 egg yolk",
            "1 tablespoon water",
            "Mustard or ketchup for eyes",
            "Black sesame seeds for pupils"
        ],
        "steps": [
            "Preheat oven to 200°C (392°F).",
            "Unroll puff pastry and cut into 1cm thin strips.",
            "Wrap each hot dog with pastry strips irregularly, leaving space for eyes.",
            "Cross the strips randomly to resemble bandages.",
            "Place on a baking sheet lined with parchment paper.",
            "Mix egg yolk with water and brush over the mummies.",
            "Bake for 15–18 minutes until golden.",
            "Remove from oven and let cool slightly.",
            "Use mustard or ketchup to make two dots as eyes.",
            "Add black sesame seed in the center as pupil!"
        ],
        "tips": [
            "🧟 Leave irregular strips for realistic effect",
            "👁️ Use colored mayo for eyes",
            "🌭 Works with sausage too",
            "🎃 Serve in baskets with 'dirt' made of shoestring potatoes"
        ]
    },
    {
        "id": 12,
        "title": "Pumpkin Brigadeiros",
        "image": "Assets/RecipesImages/12.png",
        "time": "30 min",
        "servings": "25 brigadeiros",
        "difficulty": "Easy",
        "ingredients": [
            "1 can sweetened condensed milk",
            "1 cup pumpkin puree",
            "2 tablespoons butter",
            "1 teaspoon ground cinnamon",
            "½ teaspoon nutmeg",
            "Orange gel food coloring",
            "Orange crystal sugar for decorating",
            "Green sticks or mint leaves for pumpkin stem"
        ],
        "steps": [
            "In a saucepan, mix condensed milk, pumpkin puree, butter, cinnamon, and nutmeg.",
            "Cook over medium heat, stirring constantly.",
            "Add orange coloring gradually until pumpkin color is achieved.",
            "Cook for 10–15 minutes until it pulls away from the pan.",
            "Remove from heat and let cool.",
            "Grease hands with butter and roll into balls.",
            "Roll in orange crystal sugar.",
            "Use a toothpick to make vertical grooves (pumpkin shape).",
            "Insert a green stick or mint leaf in the center as stem.",
            "Let set before serving!"
        ],
        "tips": [
            "🎃 Use toothpick to make grooves for texture",
            "🌿 Use fresh mint as stem",
            "🍂 Sprinkle cinnamon on top",
            "📦 Package in clear boxes"
        ]
    }
];

// Função para renderizar os cards de produtos
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    recipes.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'product-card';

        // Verifica se é uma imagem real ou placeholder
        const isRealImage = recipe.image.includes('Assets/') || recipe.image.includes('http');
        const imageHTML = isRealImage
            ? `<img src="${recipe.image}" alt="${recipe.title}" style="height: 100%; background-size: cover; border-radius: 10px;">`
            : recipe.image;

        card.innerHTML = `
                    <div class="product-image">${imageHTML}</div>
                    <h3 class="product-title">${recipe.title}</h3>
                    <button class="product-button" onclick="openModal(${recipe.id})">View Recipe</button>
                `;
        grid.appendChild(card);
    });
}

// Função para abrir o modal com a receita
function openModal(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;

    // Preencher título
    document.getElementById('modalTitle').textContent = recipe.title;

    // Preencher imagem
    const modalImageDiv = document.getElementById('modalImage');
    const isRealImage = recipe.image.includes('Assets/') || recipe.image.includes('http');
    modalImageDiv.innerHTML = isRealImage
        ? `<img src="${recipe.image}" alt="${recipe.title}" style="height: 100%; border-radius: 15px;">`
        : recipe.image;

    // Preencher informações
    const infoDiv = document.getElementById('recipeInfo');
    infoDiv.innerHTML = `
                <div class="info-item">
                    <div class="info-icon">⏱️</div>
                    <div class="info-label">Time</div>
                    <div class="info-value">${recipe.time}</div>
                </div>
                <div class="info-item">
                    <div class="info-icon">👥</div>
                    <div class="info-label">Servings</div>
                    <div class="info-value">${recipe.servings}</div>
                </div>
                <div class="info-item">
                    <div class="info-icon">📊</div>
                    <div class="info-label">Difficulty</div>
                    <div class="info-value">${recipe.difficulty}</div>
                </div>
            `;

    // Preencher ingredientes
    const ingredientsList = document.getElementById('ingredientsList');
    ingredientsList.innerHTML = recipe.ingredients.map(ing =>
        `<li>${ing}</li>`
    ).join('');

    // Preencher cobertura/topping (se existir)
    const toppingSection = document.getElementById('toppingSection');
    if (recipe.topping) {
        toppingSection.style.display = 'block';
        document.getElementById('toppingTitle').textContent = recipe.topping.title;
        document.getElementById('toppingList').innerHTML = recipe.topping.ingredients.map(ing =>
            `<li>${ing}</li>`
        ).join('');
    } else {
        toppingSection.style.display = 'none';
    }

    // Preencher passos
    const stepsList = document.getElementById('stepsList');
    stepsList.innerHTML = recipe.steps.map((step, index) =>
        `<li>
                    <span class="step-number">${index + 1}</span>
                    ${step}
                </li>`
    ).join('');

    // Preencher dicas
    const tipsList = document.getElementById('tipsList');
    tipsList.innerHTML = recipe.tips.map(tip =>
        `<li>${tip}</li>`
    ).join('');

    // Mostrar modal
    const modal = document.getElementById('recipeModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Configurar eventos do modal
const modal = document.getElementById('recipeModal');
const closeBtn = document.querySelector('.close');

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Inicializar a página
renderProducts();

// Countdown Timer para Halloween
function updateCountdown() {
    const now = new Date();
    const currentYear = now.getFullYear();

    // Define a data do Halloween (31 de outubro)
    let halloween = new Date(currentYear, 9, 31, 0, 0, 0); // Mês 9 = Outubro (0-indexed)

    // Se já passou o Halloween deste ano, conta para o próximo
    if (now > halloween) {
        halloween = new Date(currentYear + 1, 9, 31, 0, 0, 0);
    }

    // Calcula a diferença
    const diff = halloween - now;

    // Verifica se é o dia do Halloween
    if (diff <= 0) {
        document.getElementById('countdownTimer').innerHTML = `
                    <div class="countdown-timer-title">🎃 FELIZ HALLOWEEN! 🎃</div>
                    <div style="font-size: 2rem; margin-top: 10px;">👻 Boo! 👻</div>
                `;
        return;
    }

    // Calcula dias, horas, minutos e segundos
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    // Atualiza os valores no HTML
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Atualiza o countdown a cada segundo
updateCountdown();
setInterval(updateCountdown, 1000);