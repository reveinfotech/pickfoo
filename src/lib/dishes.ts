/**
 * Cut-out dish images (transparent WebP) in public/images/dishes, supplied by
 * Pickfoo. Width/height are the real file sizes so next/image reserves the
 * right space.
 */
export const DISHES = {
	biryani: { src: "/images/dishes/biryani-pot.webp", w: 864, h: 795, alt: "Chicken biryani in a clay pot" },
	burger: { src: "/images/dishes/cheese-burger.webp", w: 960, h: 1000, alt: "Cheeseburger with melting cheese" },
	bubbleTea: { src: "/images/dishes/bubble-tea.webp", w: 1000, h: 877, alt: "Chocolate bubble tea" },
	popcornChicken: { src: "/images/dishes/popcorn-chicken.webp", w: 1000, h: 995, alt: "Crispy popcorn chicken" },
	fries: { src: "/images/dishes/fries.webp", w: 723, h: 731, alt: "French fries" },
	juices: { src: "/images/dishes/fresh-juices.webp", w: 730, h: 561, alt: "Fresh fruit juices" },
	dosa: { src: "/images/dishes/masala-dosa.webp", w: 685, h: 470, alt: "Masala dosa with sambar and chutneys on a banana leaf" },
	mojito: { src: "/images/dishes/mojito.webp", w: 989, h: 982, alt: "Lime and mint mojito" },
	mandi: { src: "/images/dishes/mandi.webp", w: 916, h: 701, alt: "Mutton mandi with rice and almonds" },
	noodles: { src: "/images/dishes/chopstick-noodles.webp", w: 972, h: 690, alt: "Noodles with chopsticks" },
	oreoShake: { src: "/images/dishes/oreo-shake.webp", w: 1000, h: 999, alt: "Chocolate Oreo milkshake" },
	pizza: { src: "/images/dishes/pepperoni-pizza.webp", w: 944, h: 546, alt: "Pepperoni pizza" },
	chilliPrawns: { src: "/images/dishes/chilli-prawns.webp", w: 958, h: 485, alt: "Chilli prawns" },
	samosa: { src: "/images/dishes/samosa-plate.webp", w: 794, h: 1000, alt: "A plate of hot samosas" },
	shawarma: { src: "/images/dishes/shawarma-roll.webp", w: 964, h: 1000, alt: "Chicken shawarma roll with mayonnaise" },
	roastChicken: { src: "/images/dishes/roast-chicken.webp", w: 927, h: 638, alt: "Whole roast chicken with potatoes" },
	vada: { src: "/images/dishes/vada.webp", w: 814, h: 528, alt: "Medu vada on a banana leaf" },
	meals: { src: "/images/dishes/kerala-meals.webp", w: 896, h: 646, alt: "Kerala meals served on a banana leaf" },
} as const;

export type Dish = { readonly src: string; readonly w: number; readonly h: number; readonly alt: string };

/**
 * Cut-out people for the partner cards (transparent WebP, public/images/people).
 * The rider comes from Pickfoo's own blog artwork; the chef was generated in
 * Canva. Same shape as a dish so DishImage can draw them.
 */
export const PEOPLE = {
	chef: { src: "/images/people/restaurant-chef.webp", w: 800, h: 1185, alt: "Smiling restaurant chef in a white jacket and teal apron" },
	rider: { src: "/images/people/delivery-rider.webp", w: 561, h: 552, alt: "Pickfoo delivery partner on a scooter with a Pickfoo delivery box" },
} as const satisfies Record<string, Dish>;

/** What people in Mananthavady order most, for the cravings row fallback. */
export const CRAVINGS: { name: string; dish: Dish }[] = [
	{ name: "Biryani", dish: DISHES.biryani },
	{ name: "Al Faham & grills", dish: DISHES.roastChicken },
	{ name: "Mandi", dish: DISHES.mandi },
	{ name: "Shawarma", dish: DISHES.shawarma },
	{ name: "Fried chicken", dish: DISHES.popcornChicken },
	{ name: "Burgers", dish: DISHES.burger },
	{ name: "Pizza", dish: DISHES.pizza },
	{ name: "Dosa & vada", dish: DISHES.dosa },
	{ name: "Kerala meals", dish: DISHES.meals },
	{ name: "Chinese", dish: DISHES.noodles },
	{ name: "Seafood", dish: DISHES.chilliPrawns },
	{ name: "Snacks", dish: DISHES.samosa },
	{ name: "Shakes", dish: DISHES.oreoShake },
	{ name: "Juices & mojitos", dish: DISHES.mojito },
];
