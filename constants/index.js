const navLinks = [
 {
	id: "menu",
	title: "Menu",
 },
 {
	id: "about",
	title: "About Us",
 },
 {
	id: "art",
	title: "The Art",
 },
 {
	id: "contact",
	title: "Contact",
 },
];

const cocktailLists = [
	{
		name: "Espresso Martini",
		country: "UK",
		detail: "200 ml",
		price: "$12",
	},
	{
		name: "Blood Orange Spritz",
		country: "IT",
		detail: "250 ml",
		price: "$15",
	},
	{
		name: "Green Tea Highball",
		country: "JP",
		detail: "300 ml",
		price: "$14",
	},
	{
		name: "Cold Brew Old Fashioned",
		country: "US",
		detail: "200 ml",
		price: "$16",
	},
];

const mockTailLists = [
	{
		name: "Sparkling Pomegranate",
		country: "US",
		detail: "350 ml",
		price: "$8",
	},
	{
		name: "Matcha Lemonade",
		country: "JP",
		detail: "400 ml",
		price: "$9",
	},
	{
		name: "Berry Kombucha",
		country: "AU",
		detail: "500 ml",
		price: "$7",
	},
	{
		name: "Coconut Cold Brew",
		country: "TH",
		detail: "450 ml",
		price: "$8",
	},
   ];

const profileLists = [
 {
	imgPath: "/images/profile1.png",
 },
 {
	imgPath: "/images/profile2.png",
 },
 {
	imgPath: "/images/profile3.png",
 },
 {
	imgPath: "/images/profile4.png",
 },
];

const featureLists = [
 "Perfectly balanced blends",
 "Garnished to perfection",
 "Ice-cold every time",
 "Expertly shaken & stirred",
];

const goodLists = [
 "Handpicked ingredients",
 "Signature techniques",
 "Bartending artistry in action",
 "Freshly muddled flavors",
];

const storeInfo = {
 heading: "Where to Find Us",
 address: "GCET, Greater Noida, UP, India, 201310",
 contact: {
	phone: "+91 7777048666",
	email: "nk10nikhil@gmail.com",
 },
};

const openingHours = [
 { day: "Mon–Thu", time: "11:00am – 12am" },
 { day: "Fri", time: "11:00am – 2am" },
 { day: "Sat", time: "9:00am – 2am" },
 { day: "Sun", time: "9:00am – 1am" },
];

const socials = [
 {
	name: "Instagram",
	icon: "/images/insta.png",
	url: "#",
 },
 {
	name: "X (Twitter)",
	icon: "/images/x.png",
	url: "#",
 },
 {
	name: "Facebook",
	icon: "/images/fb.png",
	url: "#",
 },
];

const allCocktails = [
	{
		id: 1,
		name: "Classic Mojito",
		image: "/images/drink1.png",
		title: "Refreshing Mint & Lime",
		description:
			"A refreshing blend of white rum, fresh mint leaves, lime juice, and soda water. Muddled to perfection for a crisp, cool experience.",
	},
	{
		id: 2,
		name: "Berry Fusion",
		image: "/images/drink2.png",
		title: "Sweet & Tangy Blend",
		description:
			"A vibrant mix of fresh berries, citrus, and sparkling water. Perfect for those seeking a sophisticated non-alcoholic refreshment.",
	},
	{
		id: 3,
		name: "Violet Breeze",
		image: "/images/drink3.png",
		title: "Floral & Elegant",
		description:
			"A stunning combination of violet liqueur, gin, and fresh lemon juice. Garnished with edible flowers for an Instagram-worthy presentation.",
	},
	{
		id: 4,
		name: "Ocean Mist",
		image: "/images/drink4.png",
		title: "Tropical Paradise",
		description:
			"Blue curacao, coconut cream, and pineapple juice create this tropical escape. Topped with a splash of sprite for extra sparkle.",
	},
];

export {
 navLinks,
 cocktailLists,
 mockTailLists,
 profileLists,
 featureLists,
 goodLists,
 openingHours,
 storeInfo,
 socials,
 allCocktails,
};
