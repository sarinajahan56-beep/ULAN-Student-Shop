# ULan Student Shop

This is my website for the Student Union Shop assignment (CO1707 Web Technologies). The shop sells old University of Lancashire jumpers at a discount. I only used HTML, CSS and JavaScript, no frameworks or libraries.

Name: Sarina Jahan Abha
Student number: 21431057
GitHub: https://github.com/sarinajahan56-beep/ULAN-Student-Shop/

## How to open it

Unzip the folder, open it in VS Code and run index.html with Live Server. You can also just double click index.html, but the YouTube video won't load that way (it gives error 153), so I made it show a button that opens the video on YouTube instead. With Live Server the video works normally.

## Files

- index.html, products.html, item.html, cart.html (the four pages)
- stylesheet.css (all the styling, used by every page)
- products.js (the array with the nine jumpers in it)
- script.js (all the JavaScript)
- resources_2026 (logo, favicon, jumper pictures and the video)

## The pages

Home has a welcome message, a bit about the University, and two videos next to each other: the local mp4 and the YouTube one in an iframe.

Products shows the jumpers as cards. They are made with JavaScript from the array in products.js. There is an "In stock only" tick box to hide the sold out ones.

Item shows the jumper you clicked on. The item page is not in the menu, you get to it with the "View details" button on a product card (or "View item" in the cart).

Cart shows what you added, with the total and a Checkout button.

## What I did

- Four pages with the same header, menu and footer.
- Used the colours from the colour palette in the brief.
- The logo links back to the home page and I made a favicon from the University crest.
- Burger menu button in the header. It opens a drop down with Home, Products and Cart, and it works on both desktop and phone. It closes if you click it again, press Escape or click somewhere else.
- Sold out jumpers are faded, have a badge and the add to cart button is disabled.
- "View details" saves the jumper id in sessionStorage so the item page knows which one to show.
- "Add to cart" saves the cart in localStorage. You can't add more than what is in stock.
- In the cart you can change the quantity with + and - or by typing, remove an item, or empty the whole cart.
- Discount codes (the case doesn't matter): ULAN10 for 10%, STUDENT15 for 15% and WELCOME20 for 20%.
- Checkout button in the cart. It empties the cart and shows a thank you message with the total.
- The number of items in the cart shows next to Cart in the menu.
- The layout changes for tablet and phone sizes.

## Accessibility

- Alt text on the images and a title on the YouTube iframe
- Skip to main content link
- Semantic tags like header, nav, main, section, article, aside and footer
- Stock says "In stock", "Only 3 left" or "Out of stock" in words, not just colours
- Buttons and inputs are at least 44px tall
- Focus outline so you can see where you are with the keyboard
- aria-expanded on the burger button

## Things that don't work or aren't finished

- YouTube doesn't play when the page is opened from a file (see the top).
- Checkout doesn't take any payment or save the order, it only shows a thank you message.
- Adding to the cart doesn't lower the stock number in products.js.
- After pressing + or - in the cart the keyboard focus jumps back to the top of the page.
- The cart is saved in the browser so it isn't shared between devices.

## Validation

I still need to run all four pages through https://validator.w3.org/ and the CSS through https://jigsaw.w3.org/css-validator/ and put the results here.

## References

1. https://www.w3schools.com/html/default.asp
2. https://www.w3schools.com/css/default.asp
3. https://www.w3schools.com/js/default.asp