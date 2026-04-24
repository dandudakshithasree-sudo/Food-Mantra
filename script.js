// ===== FOOD MANTRA — script.js =====

/* ─── Navbar scroll effect ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ─── Mobile Nav ─── */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
});

function closeMobileNav() {
  mobileNav.classList.remove('open');
}

/* ─── Reveal on scroll ─── */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      // stagger with a small delay
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, (entry.target.style.getPropertyValue('--i') || 0) * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => revealObserver.observe(el));

/* ─── Animated counters ─── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const step = target / (duration / 16);
  let current = 0;

  const update = () => {
    current += step;
    if (current < target) {
      el.textContent = Math.floor(current).toLocaleString();
      requestAnimationFrame(update);
    } else {
      el.textContent = target.toLocaleString() + (target >= 1000 ? '+' : '+');
    }
  };
  requestAnimationFrame(update);
}

const statNums = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => counterObserver.observe(el));

/* ─── Recipe Filter Tabs ─── */
const tabs = document.querySelectorAll('.tab');
const recipeCards = document.querySelectorAll('.recipe-card');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;

    recipeCards.forEach(card => {
      const category = card.dataset.category || '';
      if (filter === 'all' || category.includes(filter)) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeUp .4s forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ─── Contact Form ─── */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name    = document.getElementById('fname').value.trim();
  const email   = document.getElementById('femail').value.trim();
  const subject = document.getElementById('fsubject').value;
  const message = document.getElementById('fmessage').value.trim();

  if (!name || !email || !subject || !message) {
    alert('Please fill in all fields before submitting.');
    return;
  }

  // Simulate send
  contactForm.querySelectorAll('input, select, textarea, button[type="submit"]')
    .forEach(el => el.disabled = true);

  formSuccess.style.display = 'block';

  setTimeout(() => {
    contactForm.reset();
    formSuccess.style.display = 'none';
    contactForm.querySelectorAll('input, select, textarea, button[type="submit"]')
      .forEach(el => el.disabled = false);
  }, 3500);
});

/* ─── Recipe Modal Data ─── */
const recipes = {
  dal: {
    emoji: '🍛',
    title: 'Dal Makhani',
    time: '4 hrs', servings: '4', difficulty: 'Medium',
    ingredients: [
      '1 cup black lentils (urad dal), soaked overnight',
      '¼ cup kidney beans (rajma), soaked overnight',
      '3 tbsp butter + 1 tbsp oil',
      '1 medium onion, finely chopped',
      '1 tbsp ginger-garlic paste',
      '2 medium tomatoes, puréed',
      '1 tsp cumin seeds',
      '1 tsp coriander powder, 1 tsp garam masala, ½ tsp chili powder',
      '¼ cup heavy cream',
      'Salt to taste',
      'Fresh coriander & cream to garnish',
    ],
    steps: [
      'Drain soaked lentils and beans. Pressure cook with 4 cups water and a pinch of salt for 5–6 whistles until completely soft.',
      'Heat butter and oil in a heavy-bottomed pot. Add cumin seeds and let them splutter.',
      'Add chopped onion and sauté on medium heat for 10–12 minutes until deep golden brown.',
      'Add ginger-garlic paste and cook for 2 minutes until raw smell disappears.',
      'Add tomato purée, chili powder, and coriander powder. Cook on medium-high until oil separates (about 8 min).',
      'Add the cooked lentils with their cooking water. Stir and bring to a boil.',
      'Reduce heat to the lowest setting. Simmer uncovered for 2–3 hours, stirring occasionally, until thick and creamy. Add water if needed.',
      'Stir in cream, garam masala, and a big knob of butter. Taste and adjust salt.',
      'Serve with a swirl of cream and fresh coriander. Best eaten with warm naan or jeera rice.',
    ]
  },
  butter: {
    emoji: '🍗',
    title: 'Butter Chicken (Murgh Makhani)',
    time: '1.5 hrs', servings: '4', difficulty: 'Medium',
    ingredients: [
      '700g chicken thighs, cut into chunks',
      '1 cup yogurt, 2 tbsp lemon juice, 1 tsp each: cumin, coriander, chili powder, garam masala (for marinade)',
      '3 tbsp butter',
      '2 medium onions, roughly chopped',
      '1 tbsp ginger-garlic paste',
      '400g canned tomatoes or 4 fresh tomatoes',
      '15 cashew nuts (for creaminess)',
      '1 tsp sugar, salt to taste',
      '¼ cup heavy cream',
      'Kasuri methi (dried fenugreek) — the secret ingredient',
    ],
    steps: [
      'Mix marinade ingredients with chicken. Marinate for at least 1 hour, preferably overnight in the fridge.',
      'Cook marinated chicken in a hot grill pan or oven (200°C/390°F) for 18–20 minutes until charred at edges. Set aside.',
      'Sauté onions in butter until golden (12 min). Add ginger-garlic paste and cook 2 more minutes.',
      'Add tomatoes and cashews. Cover and cook for 15 minutes until soft.',
      'Blend the entire sauce until completely smooth. Strain through a sieve for restaurant-style texture.',
      'Return sauce to pan. Add chili powder, sugar, salt, and cream. Simmer 5 minutes.',
      'Add grilled chicken pieces. Simmer 8–10 minutes until chicken is tender and coated.',
      'Crush kasuri methi between your palms and stir in. This is what makes it smell authentic.',
      'Finish with a final pat of cold butter. Serve with garlic naan.',
    ]
  },
  avocado: {
    emoji: '🥗',
    title: 'Perfect Avocado Toast',
    time: '10 min', servings: '2', difficulty: 'Easy',
    ingredients: [
      '2 ripe avocados',
      '2 thick slices sourdough bread',
      '1 lemon, juiced',
      'Flaky sea salt & black pepper',
      'Red chili flakes',
      'Optional toppings: poached egg, cherry tomatoes, microgreens, everything bagel seasoning',
    ],
    steps: [
      'Toast sourdough slices until deep golden — not just lightly toasted. You want serious crunch.',
      'Halve and pit avocados. Scoop flesh into a bowl. Add lemon juice, salt, and pepper.',
      'Mash with a fork — keep it chunky, not smooth. Taste and adjust seasoning.',
      'Spread generously on toast right up to the edges. Season again with flaky salt.',
      'Top with chili flakes and any optional toppings you like.',
      'Eat immediately — avocado toast waits for no one.',
    ]
  },
  gulab: {
    emoji: '🍮',
    title: 'Gulab Jamun',
    time: '45 min', servings: '20 pieces', difficulty: 'Medium',
    ingredients: [
      '1 cup milk powder (full fat)',
      '¼ cup all-purpose flour',
      '¼ tsp baking soda',
      '2 tbsp ghee or unsalted butter (soft)',
      '3–4 tbsp milk (room temp, for dough)',
      'Oil for deep frying',
      '1.5 cups sugar + 1.5 cups water (for syrup)',
      '4 cardamom pods, crushed',
      '1 tsp rose water',
      'Few saffron strands (optional)',
    ],
    steps: [
      'Make syrup: dissolve sugar in water, add cardamom and bring to one boil. Remove from heat, add rose water & saffron. Keep warm.',
      'Mix milk powder, flour, and baking soda in a bowl. Add ghee and rub in until crumbly.',
      'Add milk 1 tbsp at a time and knead into a soft, non-sticky dough. Do not over-knead.',
      'Divide into 20 equal portions. Roll into smooth balls — any cracks will cause them to break while frying.',
      'Heat oil on medium-low (not hot). Add balls gently. They should sizzle slowly.',
      'Fry, stirring gently, for 8–10 minutes until deep reddish-brown all over. Low and slow is the key.',
      'Remove with a slotted spoon and immediately drop into warm (not boiling) syrup.',
      'Let them soak for at least 30 minutes. They will double in size as they absorb syrup.',
      'Serve warm or at room temperature, garnished with chopped pistachios.',
    ]
  },
  rice: {
    emoji: '🍜',
    title: 'Egg Fried Rice',
    time: '20 min', servings: '3', difficulty: 'Easy',
    ingredients: [
      '3 cups day-old cooked rice (cold is essential)',
      '3 eggs, lightly beaten',
      '3 tbsp soy sauce + 1 tbsp oyster sauce',
      '1 tsp sesame oil',
      '3 spring onions, sliced',
      '1 cup frozen peas & carrots',
      '3 cloves garlic, minced',
      '2 tbsp vegetable oil',
      'White pepper to taste',
    ],
    steps: [
      'Heat a wok until smoking hot. This is the most important step — high heat gives the "wok hei" smoky flavor.',
      'Add 1 tbsp oil. Scramble eggs quickly, breaking into small pieces. Remove and set aside.',
      'Add another tbsp oil, then garlic. Stir-fry 20 seconds.',
      'Add frozen vegetables. Stir-fry 2 minutes.',
      'Add cold rice. Press and break up any clumps. Stir-fry on high heat for 2–3 minutes.',
      'Pour soy sauce and oyster sauce around the edges of the wok (not directly on rice) for smokiness.',
      'Add scrambled eggs back. Toss everything together.',
      'Finish with sesame oil, white pepper, and spring onions. Serve immediately.',
    ]
  },
  lava: {
    emoji: '🍫',
    title: 'Chocolate Lava Cake',
    time: '20 min', servings: '4', difficulty: 'Easy',
    ingredients: [
      '120g dark chocolate (70% cocoa), chopped',
      '120g unsalted butter + extra for ramekins',
      '2 whole eggs + 2 egg yolks',
      '60g caster sugar',
      '2 tbsp all-purpose flour',
      'Pinch of salt',
      'Cocoa powder for dusting ramekins',
      'Vanilla ice cream to serve',
    ],
    steps: [
      'Preheat oven to 220°C / 430°F. Butter 4 ramekins and dust with cocoa powder.',
      'Melt chocolate and butter together in a double boiler or microwave in 20-second bursts. Stir until smooth. Cool slightly.',
      'Whisk eggs, egg yolks, and sugar until pale and slightly thick (about 2 minutes).',
      'Fold chocolate mixture into egg mixture gently.',
      'Fold in flour and salt — mix just until combined. Do not overwork.',
      'Divide batter equally into prepared ramekins. At this point you can refrigerate for up to 24 hours.',
      'Bake for exactly 12 minutes. Edges should be set but center should jiggle slightly.',
      'Let rest 1 minute. Run a knife around edges. Invert onto plate and serve immediately with ice cream.',
    ]
  }
};

/* ─── Modal Open / Close ─── */
function openModal(key) {
  const recipe = recipes[key];
  if (!recipe) return;

  const content = document.getElementById('modalContent');
  content.innerHTML = `
    <div style="font-size:3rem;margin-bottom:.5rem;">${recipe.emoji}</div>
    <h2>${recipe.title}</h2>
    <div class="modal-meta">
      <span>⏱ ${recipe.time}</span>
      <span>🍽 ${recipe.servings}</span>
      <span>📊 ${recipe.difficulty}</span>
    </div>
    <h4>🛒 Ingredients</h4>
    <ul>
      ${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}
    </ul>
    <h4>👨‍🍳 Steps</h4>
    <ol>
      ${recipe.steps.map(s => `<li>${s}</li>`).join('')}
    </ol>
  `;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ─── Smooth scroll for all anchor links ─── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});