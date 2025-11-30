import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  FilePlus, Bell, ShieldCheck, BarChart, Check, Zap, Sliders, FileText,
  Clock, XCircle, Search, GitBranch, ArrowRight, Star, HardHat,
  Building, BookUser, Bot, UserCheck, Activity, BrainCircuit,
  Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MessageSquare, Briefcase, Award
} from 'lucide-react';
import Image from 'next/image';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Logo } from '@/components/logo';
// Dummy components for missing icons
const Users = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m9 5.197a6 6 0 01-3.172-11.134l-2.623-2.623a4 4 0 00-5.656 5.656l2.623 2.623A6 6 0 0115 21z" /></svg>;
const Cloud = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999A5.002 5.002 0 1012 3a5.002 5.002 0 00-4.999 5.001A4.004 4.004 0 003 15z" /></svg>;
const CalendarDays = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;


const problems = [
  { icon: <Clock className="h-6 w-6 text-destructive" />, text: 'Hard to track calibration dates' },
  { icon: <XCircle className="h-6 w-6 text-destructive" />, text: 'Certificates get lost or damaged' },
  { icon: <Search className="h-6 w-6 text-destructive" />, text: 'No centralized tool database' },
  { icon: <FileText className="h-6 w-6 text-destructive" />, text: 'Audit preparation is stressful' },
  { icon: <GitBranch className="h-6 w-6 text-destructive" />, text: 'Agency delays create confusion' },
];

const solutions = [
  { icon: <Bell className="h-6 w-6 text-primary" />, text: 'Automated reminders' },
  { icon: <ShieldCheck className="h-6 w-6 text-primary" />, text: 'Digital certificate vault' },
  { icon: <Sliders className="h-6 w-6 text-primary" />, text: 'Complete tool history' },
  { icon: <Zap className="h-6 w-6 text-primary" />, text: 'Real-time status updates' },
  { icon: <Briefcase className="h-6 w-6 text-primary" />, text: 'Agency communication tracking' },
];

const clientFeatures = [
    { title: 'Tool Inventory Management', icon: <HardHat /> },
    { title: 'Calibration Tracking', icon: <Activity /> },
    { title: 'Expiry Alerts', icon: <Bell /> },
    { title: 'Certificate Upload & Storage', icon: <FilePlus /> },
    { title: 'Real-Time Agency Status', icon: <Clock /> },
    { title: 'Multi-User Access', icon: <Users /> },
    { title: 'Cloud Backup', icon: <Cloud /> },
];

const adminFeatures = [
    { title: 'Customer Dashboard', icon: <Building /> },
    { title: 'Agency Dashboard', icon: <Briefcase /> },
    { title: 'Calibration Scheduling', icon: <CalendarDays /> },
    { title: 'Automated Reminders', icon: <Bot /> },
    { title: 'Assign Tools to Agency', icon: <UserCheck /> },
    { title: 'NABL Status Tracking', icon: <Award /> },
    { title: 'Reporting & Analytics', icon: <BrainCircuit /> },
];

const howItWorksSteps = [
    { step: 1, title: 'Add Tools to CalibMate', description: 'Easily add your instruments and their calibration requirements into our secure system.' },
    { step: 2, title: 'We Track Due Dates', description: 'Our system automatically monitors all calibration schedules and upcoming expiry dates.' },
    { step: 3, title: 'Agency is Assigned', description: 'Based on your needs, a certified agency is automatically assigned for the job.' },
    { step: 4, title: 'Certificates Get Uploaded', description: 'Once calibration is complete, the agency uploads the digital certificate directly to your vault.' },
    { step: 5, title: 'Stay Audit-Ready', description: 'Access complete, up-to-date records anytime, ensuring you are always prepared for audits.' },
];

const testimonials = [
  { quote: "CalibMate reduced our audit stress by 80%. The automated reminders are a lifesaver. Highly recommended for any manufacturing unit.", author: "Ravi Sharma, Quality Manager", company: "Apex Auto Parts" },
  { quote: "Finally, a single platform to manage all our instruments and their certificates. The interface is clean and very easy to use.", author: "Priya Singh, Lab Head", company: "Delta Pharmaceuticals" },
  { quote: "The real-time tracking of our tools with the calibration agency is a game-changer. No more follow-up calls and emails.", author: "Ankit Patel, Operations Head", company: "Surya Engineering Works" }
];

const blogPosts = [
  { title: "Why Calibration Tracking Matters for MSMEs", date: "July 15, 2024", image: "https://picsum.photos/seed/blog1/400/250" },
  { title: "How to Choose the Right NABL-Accredited Calibration Agency", date: "July 10, 2024", image: "https://picsum.photos/seed/blog2/400/250" },
  { title: "How to Stay Audit Ready, Every Single Month", date: "July 5, 2024", image: "https://picsum.photos/seed/blog3/400/250" }
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <Link href="#features" className="text-muted-foreground/80 transition-colors hover:text-foreground">Features</Link>
            <Link href="#pricing" className="text-muted-foreground/80 transition-colors hover:text-foreground">Pricing</Link>
            <Link href="#about" className="text-muted-foreground/80 transition-colors hover:text-foreground">About</Link>
            <Link href="/login" className="text-muted-foreground/80 transition-colors hover:text-foreground">Login</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white py-20 md:py-32">
          <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 md:grid-cols-2">
            <div className="space-y-6 text-center md:text-left">
              <h1 className="font-headline text-4xl font-bold tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
                CalibMate – India's Smart Calibration Management System
              </h1>
              <p className="mx-auto max-w-xl text-lg text-muted-foreground md:mx-0">
                “Track, Manage, Maintain. 100% Compliance Made Easy.”
              </p>
              <div className="flex justify-center gap-4 md:justify-start">
                <Button size="lg" asChild>
                  <Link href="/signup">Get Started</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-black">
                  <Link href="#contact">Book Demo</Link>
                </Button>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-lg">
              <Image
                src="https://picsum.photos/seed/dashboard-ui/600/400"
                alt="CalibMate Dashboard Illustration"
                width={600}
                height={400}
                className="rounded-lg shadow-2xl"
                data-ai-hint="saas dashboard illustration"
              />
            </div>
          </div>
        </section>

        {/* Problem & Solution Section */}
        <section className="py-20">
          <div className="container mx-auto max-w-5xl px-4">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
              <div className="space-y-4 rounded-lg border bg-card p-6">
                <h3 className="text-center font-headline text-2xl font-semibold">The Challenge</h3>
                <ul className="space-y-3">
                  {problems.map(p => <li key={p.text} className="flex items-center gap-3"><span className="flex-shrink-0">{p.icon}</span> {p.text}</li>)}
                </ul>
              </div>
              <div className="space-y-4 rounded-lg border border-primary/50 bg-card p-6 shadow-lg">
                <h3 className="text-center font-headline text-2xl font-semibold">The CalibMate Solution</h3>
                <ul className="space-y-3">
                  {solutions.map(s => <li key={s.text} className="flex items-center gap-3"><span className="flex-shrink-0">{s.icon}</span> {s.text}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-white py-20">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl font-bold md:text-4xl">A Feature Set for Complete Control</h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">Powerful tools for both clients and administrators to streamline calibration management.</p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <Card className="flex flex-col">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">For Clients</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 grid grid-cols-2 gap-6">
                  {clientFeatures.map(f => (
                    <div key={f.title} className="flex items-start gap-3">
                      <span className="mt-1 flex-shrink-0 text-primary">{f.icon}</span>
                      <p className="font-medium">{f.title}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card className="flex flex-col">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">For Admin</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 grid grid-cols-2 gap-6">
                  {adminFeatures.map(f => (
                    <div key={f.title} className="flex items-start gap-3">
                      <span className="mt-1 flex-shrink-0 text-primary">{f.icon}</span>
                      <p className="font-medium">{f.title}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Pricing Plans Section */}
        <section id="pricing" className="py-20">
            <div className="container mx-auto max-w-7xl px-4">
                <div className="text-center mb-12">
                    <h2 className="font-headline text-3xl font-bold md:text-4xl">Flexible Plans for Every Business</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">Choose the right plan to manage your calibration needs efficiently.</p>
                </div>
                <div className="grid gap-8 lg:grid-cols-3">
                    <Card className="flex flex-col">
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">Basic</CardTitle>
                            <CardDescription>For businesses managing calibration in-house.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-4">
                            <ul className="space-y-3 text-muted-foreground">
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> Tool reminders only</li>
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> Customer handles calibration</li>
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> Manual certificate upload</li>
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> Basic dashboard</li>
                            </ul>
                        </CardContent>
                        <CardFooter><Button className="w-full" variant="outline">Get Quotation</Button></CardFooter>
                    </Card>
                    <Card className="flex flex-col border-primary ring-2 ring-primary">
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">Pro</CardTitle>
                            <CardDescription>Complete, end-to-end calibration management.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-4">
                            <ul className="space-y-3 text-muted-foreground">
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> Full calibration management</li>
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> Agency coordination</li>
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> Certificate collection & upload</li>
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> Pickup/Drop tracking</li>
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> Real-time status</li>
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> Automated documentation</li>
                            </ul>
                        </CardContent>
                        <CardFooter><Button className="w-full">Get Quotation</Button></CardFooter>
                    </Card>
                    <Card className="flex flex-col">
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">Enterprise</CardTitle>
                            <CardDescription>For large-scale, custom requirements.</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-4">
                            <ul className="space-y-3 text-muted-foreground">
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> Advanced analytics</li>
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> API access</li>
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> Multiple user roles</li>
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> Large tool data handling</li>
                                <li className="flex items-center gap-3"><Check className="h-5 w-5 text-green-500" /> Dedicated support</li>
                            </ul>
                        </CardContent>
                        <CardFooter><Button className="w-full" variant="outline">Get Quotation</Button></CardFooter>
                    </Card>
                </div>
            </div>
        </section>

        {/* How It Works Section */}
        <section className="bg-white py-20">
            <div className="container mx-auto max-w-5xl px-4">
                <div className="text-center mb-12">
                    <h2 className="font-headline text-3xl font-bold md:text-4xl">How It Works</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">A simple, transparent process to keep you compliant.</p>
                </div>
                <div className="relative">
                    <div className="absolute left-1/2 top-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true"></div>
                    {howItWorksSteps.map((item, index) => (
                        <div key={item.step} className="relative flex items-start group mb-12">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg z-10">{item.step}</div>
                            <div className="ml-8">
                                <h4 className="font-headline text-xl font-semibold">{item.title}</h4>
                                <p className="mt-1 text-muted-foreground">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Calibration Agency Section */}
        <section className="py-20">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl font-bold md:text-4xl">Our Network of Certified Agencies</h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">We partner with NABL-accredited agencies to ensure the highest quality of service.</p>
            </div>
            <Card>
              <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center">
                    <Building className="w-8 h-8 text-gray-400"/>
                  </div>
                  <div>
                    <h4 className="font-semibold">Precision Labs Pvt. Ltd.</h4>
                    <p className="text-sm text-muted-foreground">NABL No: C-1234 (Valid till: 2025-12-31)</p>
                    <p className="text-sm text-muted-foreground">Services: Mechanical, Electro-Technical</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center">
                     <Building className="w-8 h-8 text-gray-400"/>
                  </div>
                  <div>
                    <h4 className="font-semibold">Accurate Measurements Inc.</h4>
                    <p className="text-sm text-muted-foreground">NABL No: C-5678 (Valid till: 2026-06-30)</p>
                    <p className="text-sm text-muted-foreground">Services: Thermal, Fluid Flow</p>
                  </div>
                </div>
                 <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center">
                     <Building className="w-8 h-8 text-gray-400"/>
                  </div>
                  <div>
                    <h4 className="font-semibold">Quantum Metrology</h4>
                    <p className="text-sm text-muted-foreground">NABL No: C-9012 (Valid till: 2025-08-15)</p>
                    <p className="text-sm text-muted-foreground">Services: Optical, Dimensional</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="bg-white py-20">
          <div className="container mx-auto max-w-5xl px-4 text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">About CalibMate</h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="text-left">
                <h4 className="font-semibold text-xl text-primary">Our Mission</h4>
                <p className="mt-2 text-muted-foreground">“CalibMate aims to simplify calibration and compliance management for every Indian business using automation and cloud technology.”</p>
              </div>
              <div className="text-left">
                <h4 className="font-semibold text-xl text-primary">Our Vision</h4>
                <p className="mt-2 text-muted-foreground">“To be India’s most trusted calibration management platform and build long-term relationships with industries.”</p>
              </div>
            </div>
            <p className="mt-8 max-w-3xl mx-auto text-muted-foreground">We are committed to building long-term trust through data security, transparency, and a relentless focus on customer success. We handle your calibration records so you can focus on your core business.</p>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl font-bold md:text-4xl">Trusted by Industries Across India</h2>
            </div>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {testimonials.map((t, i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <div className="flex mb-2">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />)}
                    </div>
                    <p className="text-muted-foreground">"{t.quote}"</p>
                    <p className="mt-4 font-semibold">{t.author}</p>
                    <p className="text-sm text-muted-foreground">{t.company}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* Blog Section */}
        <section className="bg-white py-20">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl font-bold md:text-4xl">Insights & News</h2>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {blogPosts.map(p => (
                <Card key={p.title} className="overflow-hidden">
                  <Image src={p.image} alt={p.title} width={400} height={250} className="w-full h-48 object-cover" data-ai-hint="corporate blog post" />
                  <CardContent className="p-6">
                    <p className="text-sm text-muted-foreground">{p.date}</p>
                    <h4 className="mt-2 font-semibold text-lg">{p.title}</h4>
                    <Link href="#" className="mt-4 inline-flex items-center text-primary font-semibold">Read More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20">
          <div className="container mx-auto max-w-5xl px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl font-bold md:text-4xl">Get in Touch</h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">Have questions? We're here to help. Book a demo or send us a message.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <Card>
                <CardHeader><CardTitle>Send us a Message</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2"><Label htmlFor="name">Name</Label><Input id="name" placeholder="Your Name" /></div>
                    <div className="space-y-2"><Label htmlFor="company">Company</Label><Input id="company" placeholder="Your Company Name" /></div>
                  </div>
                  <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="you@example.com" /></div>
                  <div className="space-y-2"><Label htmlFor="phone">Phone</Label><Input id="phone" type="tel" placeholder="Your Phone Number" /></div>
                  <div className="space-y-2"><Label htmlFor="message">Message</Label><Textarea id="message" placeholder="How can we help you?" /></div>
                  <Button className="w-full">Send Message</Button>
                </CardContent>
              </Card>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 mt-1 text-primary"/>
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <a href="mailto:support@calibmate.in" className="text-muted-foreground hover:text-primary">support@calibmate.in</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 mt-1 text-primary"/>
                  <div>
                    <h4 className="font-semibold">Phone</h4>
                    <p className="text-muted-foreground">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MessageSquare className="h-6 w-6 mt-1 text-primary"/>
                  <div>
                    <h4 className="font-semibold">WhatsApp</h4>
                    <p className="text-muted-foreground">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Building className="h-6 w-6 mt-1 text-primary"/>
                  <div>
                    <h4 className="font-semibold">Address</h4>
                    <p className="text-muted-foreground">123 Business Hub, Andheri (E),<br/>Mumbai, Maharashtra 400069</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white">
        <div className="container mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-8 px-4 py-12">
          <div>
            <h3 className="font-semibold font-headline">About</h3>
            <ul className="mt-4 space-y-3">
              <li><Link href="#about" className="text-gray-400 hover:text-white">About CalibMate</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white">Careers</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold font-headline">Legal</h3>
            <ul className="mt-4 space-y-3">
              <li><Link href="#" className="text-gray-400 hover:text-white">Privacy Policy</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white">Terms & Conditions</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold font-headline">Contact</h3>
            <ul className="mt-4 space-y-3">
              <li><a href="mailto:support@calibmate.in" className="text-gray-400 hover:text-white">support@calibmate.in</a></li>
              <li><p className="text-gray-400">+91 98765 43210</p></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold font-headline">Connect</h3>
            <div className="mt-4 flex items-center space-x-4">
              <Link href="#" className="text-gray-400 hover:text-white"><Twitter className="h-5 w-5" /></Link>
              <Link href="https://linkedin.com/in/calibmate" className="text-gray-400 hover:text-white"><Linkedin className="h-5 w-5" /></Link>
              <Link href="https://instagram.com/calibmate" className="text-gray-400 hover:text-white"><Instagram className="h-5 w-5" /></Link>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 py-6">
          <div className="container mx-auto max-w-7xl px-4 text-sm text-gray-500 text-center md:text-left">
            <p>© {new Date().getFullYear()} CalibMate. All rights reserved.</p>
            <p>GST: [Your GST Number] | Business Reg: [Your Registration Number]</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
