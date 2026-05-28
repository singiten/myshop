require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Vendor = require('./models/Vendor');

const products = [
    // ========== ELECTRONICS ==========
    {
        name: "Fast Phone Charger",
        description: "Quick charge 20W USB-C charger for phones",
        category: "electronics",
        subcategory: "phone-chargers",
        price: 150,
        imageUrl: "https://www.bing.com/aclick?ld=e8YaWy24WM890qnFFtyB3hbTVUCUxMTvXfhGYVLTa2tMX_8kwIsB1_qR0y7nwRpeUVNsUTLmNRwHnObVAtAYwjdK7kMANwt-EbXu6wCSapuFqPYWcdg_CVkjiEMRGHQ904Aa5CU3El-oJV0F9Wdq2NjXH19mFz1scUQfYPnzXsX9LSCTn7YSGQdhlWRkp14i2Xi-51Pm6ZyWqcPL7FMVoMWq6Xzp0&u=aHR0cHMlM2ElMmYlMmZ3d3cubWFkZS1pbi1jaGluYS5jb20lMmZwcmljZSUyZnByb2RldGFpbF9DYXItRWxlY3Ryb25pY3NfcUd3UmxDcFlMWGNkLmh0bWwlM2Z1dG1fc291cmNlJTNkYmluZyUyNnV0bV9tZWRpdW0lM2RjcGMlMjZ1dG1fY29udGVudCUzZFg3ODY5ODM1JTI2dXRtX2NhbXBhaWduJTNkNDU4NDczMTEzJTI2YWRncm91cCUzZDExODc0NzQ1NDgwMzAxNzQlMjZ1dG1fdGVybSUzZCUyNm10cCUzZGJlJTI2bmV0JTNkbyUyNmRldiUzZGMlMjZsb2MlM2QyMjg4MDYtJTI2bXNjbGtpZCUzZGU0NWU1ODc2NGNmMjE4NjM2NGY0MzI3MTNjOTMzZDM5&rlid=e45e58764cf2186364f432713c933d39&ntb=1",
        stock: 50,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Wireless Earphones",
        description: "Bluetooth 5.0 earphones with charging case",
        category: "electronics",
        subcategory: "earphones",
        price: 450,
        imageUrl: "https://th.bing.com/th/id/OIP.WhyZrBmnTqiRSQy72Rd8NQHaGz?w=150&h=150&c=6&r=0&o=7&pid=1.7&rm=3",
        stock: 30,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "USB-C Cable",
        description: "Fast charging USB-C to USB-C cable, 1m",
        category: "electronics",
        subcategory: "usb-cables",
        price: 80,
        imageUrl: "https://th.bing.com/th/id/OIP.fVgh3ahibHIu0c9u9nbIiwHaHa?w=184&h=184&c=7&r=0&o=7&pid=1.7&rm=3",
        stock: 100,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Power Bank 10000mAh",
        description: "Portable charger with dual USB ports",
        category: "electronics",
        subcategory: "power-banks",
        price: 350,
        imageUrl: "https://tse1.mm.bing.net/th/id/OIP.HR36N5fk0Nxoy6L0txNUSAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        stock: 40,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Wireless Mouse",
        description: "Ergonomic wireless mouse for laptop",
        category: "electronics",
        subcategory: "mouse",
        price: 250,
        imageUrl: "https://tse1.mm.bing.net/th/id/OIP.v4BnHzz5yMA83NNSp2rj0wHaFb?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        stock: 60,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "32GB USB Flash Drive",
        description: "USB 3.0 flash drive for file storage",
        category: "electronics",
        subcategory: "flash-drives",
        price: 180,
        imageUrl: "https://tse2.mm.bing.net/th/id/OIP.n8TvrNY9QXky6KWS67Lw9QHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        stock: 80,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Silicone Phone Case",
        description: "Protective case for iPhone/Samsung",
        category: "electronics",
        subcategory: "phone-cases",
        price: 120,
        imageUrl: "data:image/webp;base64,UklGRlgFAABXRUJQVlA4IEwFAACQFgCdASpZAFoAPp1EnUolo6KhpzQM2LATiUG5ALRlg+1QE35n0gbZ3nev9l02/Uh+gB0wE+O+qa4G3z2EyvgfHIvVT/MvOL6y3ez/fd8n6Df60nqSN0W7aHcJ/R+v/WPeT8htW6RalykssBzgkDOuVnj1f34kU72c3jAJsADuQr3SDk3flt3qTLLAcYmmK+uOYtgY1AXKuSfGutpvY9f+mC7brpZExEa047FEAXExw15Tmjz5mpXTl7rEnEAA/vq3EZ6lpUoz22qStJB18RfTbEpBh9/Vfvjh1uJde4MYbMcLCLaifc8eMgt+hGcnHN8FjRSOfyJ7ogPl0dN9MDFvv36U8GBM1AP5XZ2mFkU1d+JQeOfOq7DnKCnD+HROLxeOxvVyJq/qi0upCCSVym3bb9jOY9VjLxaG31qTvdqDTH9NXJPrYiFDu2dY1i9TtgG0YX+Bwojfy30f7ea4ajsIcs0mchEB7yjPdmdO1b8h3wvfiFbd/+cBrYm6HhJeLuB3nlsgbZHs1p2/s+chItxsfeYeN2oED+einOTd8GI2aHVvhGFIww+n39tcX6f4IeVIjk59f71+wGzeOA5Wkig/0guhYKROR6WoIEH87msaKbDGBQhzYWP+BBqs+ZMs2XLZryBXbmJ3V1gmpQE9QRzBqhG/nkOk28Welv/9+zzeilhFpS3NfZzZma3tISKp89eP1JxWuJonjQ7EfALrrk7NEpW8rW8pATLkDlknkW59TD4bKbKBSuASWQW2y1PQQGGwkP1Hnk3/bI7iU1ympIYp/SkFtKfPBYBHjLZt61Wxg+Ir77IpPU7Rbou1ChJJkXvviVkTkSGZ7hoDFTbwYDd9UZNnvmAXcr89l+J+ZfMLL/xV/9L9pYT182mglEaZdmHXiR4lN+QJyyxswgyBdnu3UTZ/rsbpS5AW0N3YeZhrLdVo2A3ysrAzWCGAQoT1+o7DMK/8dNwx2fUKPg+kWZdE8xBJa87npQN/hmTciwcAFPxEN45XsT7RckT5bDHd9Kf6cPf6zsDKzL6QYyqO4D/IxvkeDWY0qUlqYZwZOrEecp2CsI6lkQsXkZp4TyOWrHWTI7c91zHyEGwuEQ39A2EQQDTK8QKTGyLRVbCMRXXqWf8hD+BmTxi2MOVL8B3zmXMYrj9EgNOO+6y9sKQ/IdT1A52SUmFR41d8BhU6mrsN6HOqHKpGU2KwxAekMEcEHrYNePHK+lvt3H7o/IMwEOQCI+KFLCVzfhA/6su6bXILwlTEa8rAeq/NTkY+lMYhMYxamV3eQQ7T5zfpi/xXAqv8zm/YfIPRMyXsf+5SdwqeIwjZF6Gf7EFGF8WmE3qxBF4MIKBHxJKbc/ePuWP52lfY/5EZ1v2FRpHLUWolkZeVeT5c+iRa8WL5+6FaPWhzVWV0enFOPnuYhzeAYNME+nfy1iE2sqz09UJzK45Cw5t6ou2rioAzakY2MwSYO2jRwB9XASxaQGlvmp/X8IhjlhGyNhP5sIqEhnWMuzeZYpl02VKAWqWHPe+ZRszKWsYE0cnSybGpsg5vzYyT+71nub5rUTNZZkC4a0XWusw9NY/ZZ/nif4sqafvEwqCdFYUMloiRtRkU930HjES3n1qmcuvRYa2quvOpm8ossd/lWcf/PyddIB3jt0f0ZiAV0S/ha35slAgVsg6RVJozAND8cvPl8tOmdiocPYThmEG+qGgSAeAem9M4wvYfxa+gNjlFfO2j5liNdLr5+5ygO1YwavjT2j/mZ66D8+alawlAP6kDflakfWe7XGN0IvE0JM0jSlwYnOg/eK4/o9KwAAA=",
        stock: 70,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },

    // ========== STATIONERY ==========
    {
        name: "Ballpoint Pen Pack",
        description: "Pack of 10 blue ink pens",
        category: "stationery",
        subcategory: "pens",
        price: 50,
        imageUrl: "https://th.bing.com/th/id/OIP.cDIgcyzbhAu-mfhbNs2jugHaG1?w=223&h=206&c=7&r=0&o=7&pid=1.7&rm=3",
        stock: 200,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "HB Pencils Pack",
        description: "Pack of 12 HB pencils with eraser",
        category: "stationery",
        subcategory: "pencils",
        price: 40,
        imageUrl: "data:image/webp;base64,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",
        stock: 150,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "A5 Spiral Notebook",
        description: "100 pages ruled notebook",
        category: "stationery",
        subcategory: "notebooks",
        price: 60,
        imageUrl: "https://image.made-in-china.com/202f0j00inkvWGwdPmbI/Wholesale-Custom-Business-School-Planner-A5-PU-Leather-Thermal-Binding-Diary-Notebook.webp",
        stock: 120,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Engineering Mathematics Textbook",
        description: "Complete guide for engineering students",
        category: "stationery",
        subcategory: "textbooks",
        price: 350,
        imageUrl: "https://th.bing.com/th/id/OIP.hQ0dtJg7nbIGesyzPbQh-gHaJ4?w=184&h=245&c=7&r=0&o=7&pid=1.7&rm=3",
        stock: 30,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Sticky Notes Pad",
        description: "3x3 inch sticky notes, 100 sheets",
        category: "stationery",
        subcategory: "sticky-notes",
        price: 35,
        imageUrl: "https://image.made-in-china.com/202f0j00TuCqKcysrSrL/High-Quality-Animal-Shape-Sticky-Memo-Pad.webp",
        stock: 100,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Highlighter Set",
        description: "Set of 4 fluorescent highlighters",
        category: "stationery",
        subcategory: "highlighters",
        price: 45,
        imageUrl: "https://static2.jetpens.com/images/a/000/106/106715.jpg?q=90&s=48bab3f5a56e25fdcd123be928fe24b4",
        stock: 80,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Expanding File Folder",
        description: "13 pocket expanding file organizer",
        category: "stationery",
        subcategory: "files-folders",
        price: 90,
        imageUrl: "https://th.bing.com/th/id/OIP.hr4hA--BFeaL4CvUF9z25AHaHa?w=198&h=198&c=7&r=0&o=7&pid=1.7&rm=3",
        stock: 60,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Scientific Calculator",
        description: "FX-991ES plus scientific calculator",
        category: "stationery",
        subcategory: "calculators",
        price: 450,
        imageUrl: "https://th.bing.com/th/id/OIP.XgLS-gZ8qy95BoLF4GfwaAHaHa?w=175&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
        stock: 40,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Geometry Box",
        description: "Compass, ruler, protractor set",
        category: "stationery",
        subcategory: "geometry-sets",
        price: 80,
        imageUrl: "https://tse2.mm.bing.net/th/id/OIP.jH6wbFv0e6TAGNLPFre7FgHaHk?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        stock: 70,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },

    // ========== FOOD & SNACKS ==========
    {
        name: "Lays Potato Chips",
        description: "Classic salted, 50g pack",
        category: "food",
        subcategory: "chips",
        price: 25,
        imageUrl: "data:image/webp;base64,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",
        stock: 100,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Oreo Biscuits",
        description: "Chocolate sandwich cookies, 80g",
        category: "food",
        subcategory: "biscuits",
        price: 15,
        imageUrl: "https://tse2.mm.bing.net/th/id/OIP.eAQ5mqrI8TuEvtk-4knZ3AHaEO?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        stock: 150,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Instant Cup Noodles",
        description: "Chicken flavor instant noodles",
        category: "food",
        subcategory: "instant-noodles",
        price: 20,
        imageUrl: "https://m.media-amazon.com/images/I/81sX1TP9kLL._SL1500_.jpg",
        stock: 200,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Snickers Bar",
        description: "Peanut, caramel, nougat, 50g",
        category: "food",
        subcategory: "chocolates",
        price: 30,
        imageUrl: "https://www.snickers.co.uk/sites/g/files/fnmzdf751/files/migrate-product-files/xfjmorcx0s9wo5pz4hn1.png",
        stock: 80,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Coca Cola",
        description: "Classic soda, 330ml can",
        category: "food",
        subcategory: "soft-drinks",
        price: 20,
        imageUrl: "data:image/webp;base64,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",
        stock: 200,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Mineral Water",
        description: "500ml bottled water",
        category: "food",
        subcategory: "water-bottles",
        price: 10,
        imageUrl: "https://thumbs.dreamstime.com/b/natural-mineral-water-bottle-drinking-spring-67002932.jpg",
        stock: 300,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Instant Coffee",
        description: "3-in-1 coffee sachets, pack of 10",
        category: "food",
        subcategory: "coffee",
        price: 40,
        imageUrl: "data:image/webp;base64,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",
        stock: 100,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Red Bull Energy Drink",
        description: "250ml energy drink",
        category: "food",
        subcategory: "energy-drinks",
        price: 50,
        imageUrl: "data:image/webp;base64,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",
        stock: 60,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },

    // ========== PERSONAL CARE ==========
    {
        name: "Colgate Toothpaste",
        description: "100g fluoride toothpaste",
        category: "personalCare",
        subcategory: "toothpaste",
        price: 45,
        imageUrl: "https://thumbs.dreamstime.com/z/composition-colgate-toothpastes-poznan-pol-jul-colgate-toothpastes-brand-oral-hygiene-products-manufactured-american-286954218.jpg",
        stock: 80,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Soft Toothbrush",
        description: "Medium bristle toothbrush",
        category: "personalCare",
        subcategory: "toothbrush",
        price: 20,
        imageUrl: "https://www.kitchenerdentistlancaster.com/wp-content/uploads/2017/05/Electric-Toothbrushes-vs-Manual-Toothbrushes-Lancaster-Dental-Your-Kitchener-Dentist.jpg",
        stock: 100,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Dove Soap",
        description: "75g moisturizing soap bar",
        category: "personalCare",
        subcategory: "soap",
        price: 35,
        imageUrl: "https://m.media-amazon.com/images/I/81xEgjEmPML.jpg",
        stock: 120,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Shampoo Sachet",
        description: "Sun silk shampoo, 10ml sachet",
        category: "personalCare",
        subcategory: "shampoo",
        price: 5,
        imageUrl: "https://th.bing.com/th/id/R.8c1066fe4a47ac12486165fdff73f7ab?rik=WmuAw3w7%2flxczQ&riu=http%3a%2f%2fwww.allpackchina.com%2fwp-content%2fuploads%2f2024%2f01%2fSachets.jpg&ehk=YY2ec31mLjiZeCI3pXKULuOO8v9QT1XvjlSFDcU2OEk%3d&risl=&pid=ImgRaw&r=0",
        stock: 200,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Body Lotion",
        description: "50ml moisturizing lotion",
        category: "personalCare",
        subcategory: "lotion",
        price: 55,
        imageUrl: "https://media.allure.com/photos/62797d941ff5de4a97e2e214/16:9/w_2580,c_limit/5-08%20best%20body%20lotions.jpg?mbid=social_retweet",
        stock: 60,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Face Towel",
        description: "Soft cotton face towel",
        category: "personalCare",
        subcategory: "towels",
        price: 70,
        imageUrl: "https://www.gosupps.com/media/catalog/product/cache/25/image/1500x/040ec09b1e35df139433887a97daa66f/7/1/71Pfv7sMwuS._AC_SL1500_.jpg",
        stock: 50,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Tissue Paper",
        description: "Pack of 10 tissue papers",
        category: "personalCare",
        subcategory: "tissue-paper",
        price: 30,
        imageUrl: "https://tse4.mm.bing.net/th/id/OIP.dBuTkSnO53l7UEr7UnZJogHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        stock: 150,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Sanitary Pads",
        description: "Pack of 10 sanitary pads",
        category: "personalCare",
        subcategory: "sanitary-pads",
        price: 60,
        imageUrl: "https://kasha-assets-production.s3.amazonaws.com/rw/uploads/2017/11/DSC_6966-1.jpg",
        stock: 100,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Cotton Socks",
        description: "Pair of cotton casual socks",
        category: "personalCare",
        subcategory: "socks",
        price: 40,
        imageUrl: "https://i.etsystatic.com/38045112/r/il/21e588/4270502099/il_800x800.4270502099_m8aq.jpg",
        stock: 80,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },

    // ========== DORM ESSENTIALS ==========
    {
        name: "Single Bedsheet",
        description: "Cotton bedsheet for single bed",
        category: "dormEssentials",
        subcategory: "bedsheets",
        price: 250,
        imageUrl: "https://tse1.mm.bing.net/th/id/OIP.YgW1zxmSkla272ruDXI1SAHaIb?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        stock: 40,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Warm Blanket",
        description: "Fleece blanket for cold nights",
        category: "dormEssentials",
        subcategory: "blankets",
        price: 350,
        imageUrl: "https://shinysofas.co.uk/cdn/shop/files/Purple_9d4512b4-f1af-4e78-bf0a-ac93f6a123e2_530x@2x.png?v=1695301233",
        stock: 30,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Clothes Hangers",
        description: "Pack of 10 plastic hangers",
        category: "dormEssentials",
        subcategory: "hangers",
        price: 60,
        imageUrl: "https://tse1.mm.bing.net/th/id/OIP.IYI7WOeyQOkjXy5Hj0XizAHaE9?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        stock: 100,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Broom and Dustpan",
        description: "Dorm cleaning set",
        category: "dormEssentials",
        subcategory: "broom",
        price: 120,
        imageUrl: "https://i5.walmartimages.com/seo/Broom-Dustpan-Dustpan-Combo-Set-Long-Handle-Set-Home-Lobby-Office-Comb-Indoor-Out_0e2d8e8f-2e57-4b07-ad6e-ee42ea8062e9.059abfd2ede88bae1934018c650fe5c4.jpeg",
        stock: 40,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Laundry Detergent",
        description: "500g washing powder",
        category: "dormEssentials",
        subcategory: "detergent",
        price: 80,
        imageUrl: "https://m.media-amazon.com/images/I/41IAz50STSL._AC_.jpg",
        stock: 60,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },

    // ========== HEALTH & MEDICAL ==========
    {
        name: "Disposable Face Mask",
        description: "Pack of 10 disposable masks",
        category: "health",
        subcategory: "face-masks",
        price: 40,
        imageUrl: "https://media.bizj.us/view/img/11844047/818-face-mask*1200xx1200-675-0-0.jpg",
        stock: 200,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "First Aid Kit",
        description: "Compact first aid kit for emergencies",
        category: "health",
        subcategory: "first-aid-kits",
        price: 180,
        imageUrl: "https://tse4.mm.bing.net/th/id/OIP.iGSAfpKu3LVIjktvEDvxWQHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        stock: 30,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    },
    {
        name: "Hand Sanitizer",
        description: "50ml alcohol-based sanitizer",
        category: "health",
        subcategory: "hand-sanitizer",
        price: 35,
        imageUrl: "https://www.cdc.gov/clean-hands/media/images/2024/04/Untitled-design-31.png",
        stock: 150,
        availableCampuses: ["4kilo", "5kilo", "6kilo"]
    }
];

async function seedProducts() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to database');
        
        const vendor = await Vendor.findOne();
        if (!vendor) {
            console.log('❌ No vendor found. Please create a vendor first.');
            process.exit(1);
        }
        
        console.log(`📦 Using vendor: ${vendor.businessName}`);
        
        // Clear existing products
        await Product.deleteMany();
        console.log('🗑️ Cleared existing products');
        
        // Add products with vendor ID
        const productsWithVendor = products.map(p => ({
            ...p,
            vendor: vendor._id
        }));
        
        const result = await Product.insertMany(productsWithVendor);
        console.log(`✅ Added ${result.length} products!`);
        
        // Group by category
        const byCategory = result.reduce((acc, p) => {
            acc[p.category] = (acc[p.category] || 0) + 1;
            return acc;
        }, {});
        
        console.log('\n📊 Products by category:');
        Object.entries(byCategory).forEach(([category, count]) => {
            console.log(`   - ${category}: ${count} products`);
        });
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

seedProducts();