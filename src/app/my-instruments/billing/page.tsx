import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

const plans = [
    {
        name: 'Basic',
        price: '$29',
        priceFrequency: '/month',
        description: 'For small teams just getting started.',
        features: [
            'Up to 50 instruments',
            'Basic email reminders',
            'Standard support',
        ],
        cta: 'Choose Basic',
        current: false,
    },
    {
        name: 'Pro',
        price: '$79',
        priceFrequency: '/month',
        description: 'For growing businesses with expanding needs.',
        features: [
            'Up to 250 instruments',
            'Email, SMS & WhatsApp alerts',
            'CSV data import',
            'Priority support',
        ],
        cta: 'Upgrade to Pro',
        current: true,
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        priceFrequency: '',
        description: 'For large organizations with complex requirements.',
        features: [
            'Unlimited instruments',
            'Dedicated account manager',
            'Custom integrations (API)',
            'On-premise deployment option',
        ],
        cta: 'Contact Sales',
        current: false,
    },
];

export default function BillingPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold font-headline md:text-4xl">Pricing Plans</h1>
        <p className="text-muted-foreground max-w-xl mx-auto mt-2">
          Choose the plan that's right for your team. All plans start with a 1-month free trial.
        </p>
      </div>
      
      <div className="grid gap-8 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.name} className={`flex flex-col rounded-xl shadow-lg transition-transform hover:scale-105 ${plan.current ? 'border-primary ring-2 ring-primary' : ''}`}>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-headline">{plan.name}</CardTitle>
               <div className="flex items-baseline justify-center pt-4">
                <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                {plan.priceFrequency && <span className="ml-1 text-sm font-semibold text-muted-foreground">{plan.priceFrequency}</span>}
              </div>
              <CardDescription className="pt-2">{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={plan.current ? 'outline' : 'default'} asChild>
                <Link href="#">{plan.current ? 'Current Plan' : plan.cta}</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
