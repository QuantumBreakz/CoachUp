const Stripe = require('stripe');
require('dotenv').config();

const stripe = Stripe(process.env.VITE_STRIPE_SECRET_KEY);

const plans = [
  { name: 'Basic', amount: 5900, interval: 'month' },
  { name: 'Standard', amount: 8900, interval: 'month' },
  { name: 'Premium', amount: 12900, interval: 'month' }
];

async function createPrices() {
  console.log("Starting Stripe price creation for POC...");
  
  for (const plan of plans) {
    try {
      const product = await stripe.products.create({
        name: `CoachUp ${plan.name}`,
      });

      const price = await stripe.prices.create({
        product: product.id,
        unit_amount: plan.amount,
        currency: 'usd',
        recurring: { interval: plan.interval },
      });

      console.log(`- Created ${plan.name}: ${price.id}`);
      // Output for the user to copy if needed, but I'll automate the .env update
    } catch (error) {
      console.error(`Error creating ${plan.name}:`, error.message);
    }
  }
}

createPrices();
