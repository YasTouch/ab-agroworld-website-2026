# AB AgroWorld — YasTouch Production v5

Client-ready website build using the AB AgroWorld questionnaire and the real assets supplied in the project conversation.

## Included
- Real AB AgroWorld logo
- Real farm photo in hero and farm section
- Real fresh/live catfish photos
- Real smoked-catfish product photos
- Real packaging/product-display photos
- Responsive product catalog
- Multiple-item WhatsApp order flow
- Customer name + phone + pickup/delivery + location + date/time fields
- Size selection with WhatsApp price confirmation (numeric prices hidden until reconfirmed)
- Explicit price/availability confirmation before payment
- Farm, processing, gallery, delivery, trust and contact sections
- Green / black / white natural-farm visual identity
- Optimized WebP image assets for faster loading

## Verified business details used
- Business: Abolore Agroworld / AB AgroWorld
- Location: 7 Catholic Church Street, Ibafo, Ogun State
- WhatsApp / phone: 07083435170
- Email: Ab.agroworld01@gmail.com
- Products: fresh/live catfish, whole smoked catfish, smoked cutlet catfish, boneless catfish
- Sizes: 500g, 1kg, 2kg, 5kg, 10kg, bulk
- Size options: 500g, 1kg, 2kg, 5kg, 10kg and bulk; current prices must be reconfirmed directly with the client before publication
- Pickup + nationwide delivery
- Delivery fee based on distance
- Bank transfer after confirmation

## Important content note
The questionnaire supplied a size/price schedule but did not map each price explicitly to each product variant, and the client must reconfirm whether those figures are still current. Version 4 therefore hides numeric prices and asks customers to confirm product pricing, availability and delivery details on WhatsApp before payment.

The questionnaire also confirmed that testimonials and achievements exist, but no approved testimonial text or achievement details were supplied. The website uses a practical FAQ section instead of publishing an empty testimonials placeholder. Approved customer reviews can be added later when the client supplies them.

## Files
- index.html
- styles.css
- script.js
- assets/

## Version 4 improvements
- Persistent floating order button with item count
- Order drawer can be reopened after closing; Escape key also closes it
- Cart data is validated on load and storage errors are handled safely
- Fresh catfish has a weight-to-confirm selection instead of a disabled size selector
- Size selection is required for processed products
- Mobile navigation updates its accessible expanded state correctly
- Preferred order date cannot be set in the past
- Pickup/delivery location hint updates with the selected order type
- Price display no longer presents unconfirmed figures as current


## Version 5 improvements
- Rebuilt the contact area into clear call, WhatsApp, email, address and directions blocks plus a structured enquiry form
- Added enquiry category and optional phone/email fields; form prepares a complete WhatsApp message
- Added a six-item FAQ covering pricing, fresh fish availability, smoked products, wholesale, delivery and payment
- Added consistent button hover, pressed, keyboard-focus and reduced-motion states
- Improved text wrapping and grid sizing to prevent content touching or overflowing card edges
- Improved the desktop product grid to display four products evenly
- Fresh/live fish now has appropriate weight/bulk enquiry choices rather than smoked-pack size options
- Restored cart items are checked against the known product catalogue before rendering
- Added social-sharing metadata and a Google Maps directions link for the supplied farm address
- Improved order drawer visibility transitions and dialog accessibility attributes

## Quality checks performed
- JavaScript syntax check passed with Node.js
- Checked all local image, script and stylesheet paths
- Checked for duplicate HTML IDs and broken in-page navigation targets
- Visual testing in a real browser is still recommended on desktop and mobile before public deployment
