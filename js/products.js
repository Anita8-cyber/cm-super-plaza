// Product catalogue. To use real photos, add an `image` path to any product, 
 // e.g. image: "images/mug.jpg" — otherwise a coloured placeholder is shown. 
const PRODUCTS = [
      { id: 15, name: "Kitchen Appliances Set", category: "Kitchen", price: 50, hue: 10, featured: true, description: "Complete kitchen appliances set.", image: "images/kitchen.jpg.jpg" },
  { id: 16, name: "Black T-Shirt", category: "Fashion", price: 20, hue: 200, featured: true, description: "Comfortable black t-shirt.", image: "images/shirt.jpg.jpg" },
  { id: 17, name: "Sneakers", category: "Fashion", price: 60, hue: 30, featured: true, description: "Comfortable sneakers.", image: "images/bag&shoe.jpg.jpg" },
  { id: 18, name: "Skincare Set", category: "Beauty", price: 25, hue: 300, featured: true, description: "Skincare set.", image: "images/skincare.jpg.jpg" },
  { id: 19, name: "Red Kitchen Set", category: "Kitchen", price: 45, hue: 0, featured: true, description: "Red kitchen set.", image: "images/red set.jpg" },
  { id: 20, name: "Kids Toys", category: "Kids", price: 15, hue: 120, featured: true, description: "Fun kids toys.", image: "images/toys.jpg.jpg" },
  { id: 21, name: "Vaseline", category: "Beauty", price: 8, hue: 200, featured: true, description: "Vaseline for skin care.", image: "images/vas.jpg.jpg" },
  { id: 22, name: "Supermarket Essentials", category: "Grocery", price: 30, hue: 60, featured: true, description: "Daily supermarket essentials.", image: "images/freshfood.jpg.jpg" },
  { id: 29, name: "Household Essentials", category: "Living", price: 35, hue: 60, featured: true, description: "Household essentials.", image: "images/household.jpg.jpg" },
{ id: 30, name: "Household Set 2", category: "Living", price: 40, hue: 60, featured: true, description: "Household set.", image: "images/household2.jpg.jpg" },
{ id: 31, name: "Household Set 3", category: "Living", price: 45, hue: 60, featured: true, description: "Household set.", image: "images/household3.jpg.jpg" },
{ id: 23, name: "Home Appliances", category: "Kitchen", price: 70, hue: 10, featured: true, description: "Home appliances.", image: "images/appliance2.jpg.jpg" },
{ id: 24, name: "Bag and Shoe Set", category: "Fashion", price: 80, hue: 200, featured: true, description: "Matching bag and shoe set.", image: "images/bag&shoes.jpg.jpg" },
{ id: 25, name: "Beauty Set", category: "Beauty", price: 30, hue: 300, featured: true, description: "Beauty set.", image: "images/beauty.jpg.jpg" },
{ id: 26, name: "Chicken", category: "Grocery", price: 15, hue: 60, featured: true, description: "Fresh chicken.", image: "images/chicken.jpeg - Copy.jpg" },
{ id: 27, name: "Fashion Collection", category: "Fashion", price: 50, hue: 200, featured: true, description: "Fashion collection.", image: "images/fashion.jpg.jpg" },
{ id: 28, name: "Fresh Food", category: "Grocery", price: 20, hue: 60, featured: true, description: "Fresh food.", image: "images/fresh food.jpg.jpg" },
{ id: 29, name: "Household Essentials", category: "Living", price: 35, hue: 60, featured: true, description: "Household essentials.", image: "images/household.jpg.jpg" },
{ id: 30, name: "Household Set 2", category: "Living", price: 40, hue: 60, featured: true, description: "Household set.", image: "images/household2.jpg.jpg" },
{ id: 31, name: "Household Set 3", category: "Living", price: 45, hue: 60, featured: true, description: "Household set.", image: "images/household3.jpg.jpg" },
{ id: 32, name: "Shop Collection", category: "Fashion", price: 55, hue: 200, featured: true, description: "Shop collection.", image: "images/shop.jpg.jpg" },
     { id: 1,  name: "Stoneware Mug",        category: "Kitchen",  price: 18,  
        hue: 24,  featured: true,  description: "Hand-glazed, holds 350ml. ", image:"images/mug.jpg" }, 
     { id: 2,  name: "Linen Tea Towel Set",  category: "Kitchen",  price: 22, 
         hue: 140, featured: false, description: "Set of three, stonewashed for softness.", image:"images/Linen Tea Towel.jpg.jpg" }, 
     { id: 3,  name: "Oak Serving Board",    category: "Kitchen",  price: 45,  
         hue: 32,  featured: true,  description: "Solid oak, finished with food-safe oil.", image:"images/oak.jpg.jpg" }, 
     { id: 4,  name: "Cast Iron Skillet",    category: "Kitchen",  price: 58,  
         hue: 210, featured: false, description: "Pre-seasoned 26cm pan for every hob.", image:"images/castiron.jpg.jpg" }, 
     { id: 5,  name: "Wool Throw Blanket",   category: "Living",   price: 89,  
         hue: 10,  featured: true,  description: "Merino blend, 130 × 170cm.", image:"images/wooltro.jpg.jpg" }, 
     { id: 6,  name: "Ceramic Table Lamp",   category: "Living",   price: 120, 
          hue: 45,  featured: false, description: "Warm textured base with a linen shade.", image:"images/ceramic.jpg.jpg" }, 
     { id: 7,  name: "Rattan Basket",        category: "Living",   price: 34,  
          hue: 38,  featured: false, description: "Handwoven storage for blankets or toys.", image:"images/rattan.jpg.jpg"}, 
     { id: 8,  name: "Soy Wax Candle",       category: "Living",   price: 26,  
          hue: 330, featured: true,  description: "Fig & cedar scent, 45 hour burn time.", image:"images/soywax.jpg.jpg" }, 
     { id: 9,  name: "Cotton Bath Towel",    category: "Bath",     price: 29,  
         hue: 190, featured: false, description: "600gsm Turkish cotton, quick drying.", image:"images/towel.jpg.jpg" }, 
     { id: 10, name: "Marble Soap Dish",     category: "Bath",     price: 19,  
         hue: 260, featured: false, description: "Polished marble with drainage grooves.", image:"images/soapdish,jpg.jpg" }, 
     { id: 11, name: "Bamboo Bath Mat",      category: "Bath",     price: 38,  
         hue: 90,  featured: false, description: "Slatted, water resistant and foldaway.", image:"images/bath mats.jpg.jpg" }, 
     { id: 12, name: "Terracotta Planter",   category: "Garden",   price: 32, 
         hue: 16,  featured: false, description: "Unglazed 20cm pot with saucer.", image:"images/plant.jpg.jpg",  }, 
     { id: 13, name: "Brass Watering Can",   category: "Garden",   price: 64,  
         hue: 50,  featured: true,  description: "Long spout for precise indoor watering.", image:"images/can.jpg.jpg" }, 
     { id: 14, name: "Herb Seed Kit",       category: "Garden",   price: 15,  
         hue: 110, featured: false, description: "Basil, thyme, parsley and chives.", image:"images/herb.jpg.jpg" }


         ]; 
         const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))]; 
         function formatPrice(n) {  
            return "$" + n.toFixed(2); 
        } 
        
        // Builds the image area for a product card (real image or placeholder). 
        function productMedia(p) { 
             if (p.image) {    
                return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;  
            }  
            return `<div class="placeholder" style="--h:${p.hue}" ariahidden="true">${p.name.charAt(0)}</div>`; 
        } 
        function productCard(p) {  
            return `    
            <article class="card">     
             <div class="card-media">${productMedia(p)}</div>      
             <div class="card-body">       
              <p class="card-cat">${p.category}</p>        
              <h3 class="card-title">${p.name}</h3>        
              <p class="card-desc">${p.description}</p>        
              <div class="card-foot">          
              <span class="price">${formatPrice(p.price)}</span>         
               <button class="btn btn-small" data-add="${p.id}">Add to cart</button>        
               </div>      
               </div>    
               </article>`;
        }
