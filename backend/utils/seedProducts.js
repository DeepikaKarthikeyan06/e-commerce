const Product = require('../models/Product');

const skincareProducts = [
  {
    name: 'Hydrating Gentle Face Cleanser',
    brand: 'AuraGlow',
    category: 'Cleanser',
    description: 'A gentle, non-foaming cleanser that removes makeup, dirt, and impurities while maintaining the skin\'s natural moisture barrier. Formulated with ceramides and hyaluronic acid to lock in hydration.',
    ingredients: ['Water', 'Glycerin', 'Cetearyl Alcohol', 'Ceramide NP', 'Ceramide AP', 'Hyaluronic Acid', 'Cholesterol', 'Phytosphingosine'],
    skinType: ['Dry', 'Sensitive', 'Normal', 'Combination'],
    price: 18.99,
    rating: 4.6,
    numReviews: 12,
    stock: 45,
    images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80'],
    usage: 'Wet skin with lukewarm water. Massage cleanser into skin in a gentle, circular motion. Rinse thoroughly and pat dry.'
  },
  {
    name: 'Ceramide Barrier Moisturizer',
    brand: 'SkinTherapy',
    category: 'Moisturizer',
    description: 'An ultra-nourishing, lightweight daily moisturizer that repairs skin barrier damage, locks in moisture for 24 hours, and leaves a silky, non-greasy finish.',
    ingredients: ['Water', 'Caprylic/Capric Triglyceride', 'Glycerin', 'Squalane', 'Ceramide EOP', 'Niacinamide', 'Shea Butter', 'Allantoin'],
    skinType: ['Dry', 'Oily', 'Sensitive', 'Normal', 'Combination'],
    price: 24.50,
    rating: 4.8,
    numReviews: 24,
    stock: 60,
    images: ['https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&w=600&q=80'],
    usage: 'Apply liberally to clean face and neck in the morning and evening, or as needed.'
  },
  {
    name: 'Broad Spectrum SPF 50+ Sunscreen',
    brand: 'SolarShield',
    category: 'Sunscreen',
    description: 'A lightweight, broad-spectrum mineral sunscreen that protects skin against harmful UVA/UVB rays. Dries down completely clear with zero white cast and provides a matte finish.',
    ingredients: ['Zinc Oxide 12%', 'Titanium Dioxide 5%', 'Water', 'Dimethicone', 'Tocopherol (Vitamin E)', 'Green Tea Extract', 'Bisabolol'],
    skinType: ['Oily', 'Sensitive', 'Normal', 'Combination'],
    price: 22.00,
    rating: 4.7,
    numReviews: 18,
    stock: 30,
    images: ['https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80'],
    usage: 'Apply generously to face and neck 15 minutes before sun exposure. Reapply every 2 hours or after swimming/sweating.'
  },
  {
    name: 'Vitamin C 15% Glow Serum',
    brand: 'AuraGlow',
    category: 'Serum',
    description: 'A potent antioxidant serum with 15% Pure L-Ascorbic Acid, Ferulic Acid, and Vitamin E to brighten dark spots, even out skin tone, and combat signs of aging.',
    ingredients: ['Water', 'Ascorbic Acid (Vitamin C)', 'Ethoxydiglycol', 'Ferulic Acid', 'Tocopherol', 'Panthenol', 'Sodium Hyaluronate'],
    skinType: ['Dry', 'Oily', 'Normal', 'Combination'],
    price: 32.99,
    rating: 4.5,
    numReviews: 15,
    stock: 25,
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80'],
    usage: 'In the morning after cleansing, apply 4-5 drops to a dry face, neck, and chest before other skincare products.'
  },
  {
    name: 'Retinol Renewal Night Cream',
    brand: 'SkinTherapy',
    category: 'Night Cream',
    description: 'An advanced overnight treatment infused with 0.5% encapsulated retinol, peptides, and niacinamide to accelerate cell turnover, reduce fine lines, and firm the skin.',
    ingredients: ['Water', 'Glycerin', 'Niacinamide', 'Encapsulated Retinol', 'Acetyl Hexapeptide-8', 'Sodium Hyaluronate', 'Rosehip Oil'],
    skinType: ['Dry', 'Oily', 'Normal', 'Combination'],
    price: 29.50,
    rating: 4.4,
    numReviews: 9,
    stock: 40,
    images: ['https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=600&q=80'],
    usage: 'Apply a dime-sized amount to clean skin at night. Start by using twice a week and gradually increase frequency as tolerated.'
  },
  {
    name: 'Shea Butter Lip Balm',
    brand: 'NourishLip',
    category: 'Lip Balm',
    description: 'A deeply hydrating lip treatment that restores dry, chapped lips. Infused with organic shea butter, coconut oil, and vitamin E for instant soothing comfort and long-lasting shine.',
    ingredients: ['Organic Shea Butter', 'Coconut Oil', 'Beeswax', 'Jojoba Seed Oil', 'Vitamin E Oil', 'Natural Vanilla Flavor'],
    skinType: ['Dry', 'Sensitive', 'Normal', 'Combination'],
    price: 6.50,
    rating: 4.9,
    numReviews: 32,
    stock: 100,
    images: ['https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80'],
    usage: 'Apply to lips as needed throughout the day, especially in dry, cold, or windy conditions.'
  },
  {
    name: 'Balancing BHA Toner',
    brand: 'AuraGlow',
    category: 'Toner',
    description: 'A gentle exfoliating toner formulated with 2% Salicylic Acid (BHA) and Tea Tree oil to unclog pores, control excess oil, and reduce breakouts without drying the skin.',
    ingredients: ['Water', 'Methylpropanediol', 'Salicylic Acid (BHA 2%)', 'Tea Tree Leaf Oil', 'Green Tea Extract', 'Allantoin', 'Licorice Root Extract'],
    skinType: ['Oily', 'Combination'],
    price: 16.99,
    rating: 4.6,
    numReviews: 14,
    stock: 55,
    images: ['https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=600&q=80'],
    usage: 'After cleansing, apply with a cotton pad or pat directly onto the face. Avoid the immediate eye area. Do not rinse.'
  },
  {
    name: 'Purifying Green Clay Mask',
    brand: 'PureClay',
    category: 'Face Mask',
    description: 'A weekly detox mask using French Green Clay and Bentonite to draw out toxins, absorb excess sebum, and minimize pore size while soothing botanical extracts prevent irritation.',
    ingredients: ['Montmorillonite (French Green Clay)', 'Bentonite Clay', 'Water', 'Aloe Vera Leaf Juice', 'Kaolin', 'Chamomile Extract', 'Witch Hazel'],
    skinType: ['Oily', 'Normal', 'Combination'],
    price: 21.00,
    rating: 4.7,
    numReviews: 11,
    stock: 35,
    images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80'],
    usage: 'Apply an even layer to clean face, avoiding eye and lip areas. Leave on for 10-15 minutes until dry. Rinse off with warm water.'
  },
  {
    name: 'Peptide Revitalizing Eye Cream',
    brand: 'SkinTherapy',
    category: 'Eye Cream',
    description: 'A multi-action eye cream targeting dark circles, puffiness, and fine lines. Formulated with caffeine, peptides, and light-reflecting minerals to brighten and tighten the eye area.',
    ingredients: ['Water', 'Glycerin', 'Caffeine', 'Palmitoyl Tripeptide-1', 'Palmitoyl Tetrapeptide-7', 'Squalane', 'Hyaluronic Acid', 'Shea Butter'],
    skinType: ['Dry', 'Oily', 'Sensitive', 'Normal', 'Combination'],
    price: 26.00,
    rating: 4.5,
    numReviews: 20,
    stock: 50,
    images: ['https://images.unsplash.com/photo-1629732047847-50b7ecf0cbf1?auto=format&fit=crop&w=600&q=80'],
    usage: 'Gently pat a small amount around the entire eye area (orbital bone) using your ring finger, morning and night.'
  },
  {
    name: 'Ultra-Smoothing Ceramide Body Lotion',
    brand: 'PureBody',
    category: 'Body Lotion',
    description: 'A non-greasy, fast-absorbing body lotion that delivers intensive hydration to dry, flaky skin. Restores lipids with ceramides and locks in moisture with squalane.',
    ingredients: ['Water', 'Glycerin', 'Mineral Oil', 'Squalane', 'Ceramide NP', 'Caprylic/Capric Triglyceride', 'Cetyl Alcohol', 'Dimethicone'],
    skinType: ['Dry', 'Sensitive', 'Normal', 'Combination'],
    price: 19.50,
    rating: 4.8,
    numReviews: 22,
    stock: 75,
    images: ['https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=600&q=80'],
    usage: 'Apply generously all over the body, especially after showering, to lock in moisture.'
  }
];

const seedProducts = async () => {
  try {
    const User = require('../models/User');
    const Cart = require('../models/Cart');
    const Wishlist = require('../models/Wishlist');

    // Seed Products
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.deleteMany(); // Clean up just in case
      await Product.insertMany(skincareProducts);
      console.log('Skincare products seeded successfully!');
    } else {
      console.log('Database already has products. Skipping product seeding.');
    }

    // Seed Demo Users
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      // Seed Admin
      const admin = await User.create({
        name: 'GlowCart Admin',
        email: 'admin@glowcart.com',
        password: 'adminpassword',
        role: 'admin',
      });
      await Cart.create({ user: admin._id, items: [] });
      await Wishlist.create({ user: admin._id, products: [] });

      // Seed Standard Customer
      const customer = await User.create({
        name: 'Jane Doe',
        email: 'jane@gmail.com',
        password: 'password123',
        role: 'user',
        shippingAddress: {
          address: '123 Honey Lane',
          city: 'Peach City',
          state: 'CA',
          zipCode: '90210',
          country: 'United States',
        },
        contactDetails: {
          phone: '+1 (555) 012-3456',
        },
      });
      await Cart.create({ user: customer._id, items: [] });
      await Wishlist.create({ user: customer._id, products: [] });

      console.log('Demo user accounts seeded successfully!');
    } else {
      console.log('Database already has users. Skipping user seeding.');
    }
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
  }
};

module.exports = seedProducts;
