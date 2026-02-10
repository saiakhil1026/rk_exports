import { useEffect, useRef, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Phone, Mail, ChevronRight, Home, Flame } from 'lucide-react';
import { products } from '@/data/products';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { countryCodes } from '@/data/countryCodes';

const weightUnits = ["Ton", "Kg", "Quintal", "Lb"];

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const product = products.find((p) => p.id === Number(id));
    const formRef = useRef<HTMLDivElement>(null);

    const [selectedCountryCode, setSelectedCountryCode] = useState(countryCodes[0].code);
    const [selectedUnit, setSelectedUnit] = useState(weightUnits[0]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        qty: '',
        purpose: 'Reselling',
        details: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handlePurposeChange = (value: string) => {
        setFormData(prev => ({ ...prev, purpose: value }));
    };

    const handleRequestCall = () => {
        window.location.href = 'tel:+917388988111';
    };

    const handleEnquirySubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const message = `*New Product Enquiry*\n\n*Product:* ${product?.name} Dried Red Chilli\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Mobile:* ${selectedCountryCode} ${formData.mobile}\n*Quantity:* ${formData.qty} ${selectedUnit}\n*Purpose:* ${formData.purpose}\n*Details:* ${formData.details}`;

        const whatsappUrl = `https://wa.me/917388988111?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    const scrollToForm = () => {
        formRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    if (!product) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-serif text-foreground mb-4">Product Not Found</h2>
                    <Button onClick={() => navigate('/')}>Return Home</Button>
                </div>
            </div>
        );
    }

    // Find the selected country object to display flag
    const selectedCountry = countryCodes.find(c => c.code === selectedCountryCode);

    return (
        <div className="min-h-screen bg-background text-foreground font-sans">
            <Navigation />

            {/* Breadcrumbs */}
            <div className="bg-muted/30 py-4 mt-28 border-b border-border/40">
                <div className="container mx-auto px-6">
                    <div className="flex items-center text-sm text-muted-foreground">
                        <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
                            <Home size={14} /> Home
                        </Link>
                        <ChevronRight size={14} className="mx-2" />
                        <span className="hover:text-primary transition-colors cursor-pointer">Products</span>
                        <ChevronRight size={14} className="mx-2" />
                        <span className="hover:text-primary transition-colors cursor-pointer">Dried Red Chilli</span>
                        <ChevronRight size={14} className="mx-2" />
                        <span className="text-primary font-medium">{product.name} Driven Red Chilli</span>
                    </div>
                </div>
            </div>

            <main className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">

                    {/* Product Image Section */}
                    <div className="space-y-6">
                        <div className="relative aspect-square overflow-hidden rounded-2xl border border-secondary/20 shadow-2xl bg-charcoal">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 cursor-zoom-in"
                            />
                            <div className="absolute top-4 right-4">
                                <Button size="icon" variant="secondary" className="rounded-full bg-background/80 backdrop-blur-sm border-secondary/20">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /><path d="M11 8v6" /><path d="M8 11h6" /></svg>
                                </Button>
                            </div>
                        </div>
                        {/* Disclaimer or Additional Standard Info */}
                        <div className="bg-secondary/5 rounded-xl p-6 border border-secondary/10">
                            <h4 className="font-serif text-lg mb-2 text-primary">Why Choose Us?</h4>
                            <ul className="space-y-2">
                                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                                    <Check size={16} className="text-secondary mt-0.5" />
                                    <span>Direct procurement from farmers ensuring best prices.</span>
                                </li>
                                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                                    <Check size={16} className="text-secondary mt-0.5" />
                                    <span>State-of-the-art processing and packing facilities.</span>
                                </li>
                                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                                    <Check size={16} className="text-secondary mt-0.5" />
                                    <span>Strict quality control checks for consistent quality.</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Product Info Section */}
                    <div>
                        <div className="mb-2">
                            <span className="text-secondary text-sm font-medium tracking-wider uppercase border-b border-secondary pb-1">Premium Grade</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-4 mt-4">
                            {product.name} Dried Red Chilli
                        </h1>

                        <div className="flex items-end gap-3 mb-6">
                            <div className="space-y-1">
                                <p className="text-3xl font-medium text-primary">₹ {product.price} <span className="text-lg text-muted-foreground font-normal">/ Kilogram</span></p>
                                <p className="text-sm text-muted-foreground">{product.moq} (MOQ)</p>
                            </div>
                        </div>

                        {/* Quick Specs Grid */}
                        <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-8 p-6 bg-secondary/5 rounded-xl border border-secondary/10">
                            <div>
                                <h4 className="text-xs uppercase text-muted-foreground tracking-wider mb-1">Business Type</h4>
                                <p className="text-sm font-medium text-foreground">{product.details.businessType}</p>
                            </div>
                            <div>
                                <h4 className="text-xs uppercase text-muted-foreground tracking-wider mb-1">Cultivation Type</h4>
                                <p className="text-sm font-medium text-foreground">{product.details.cultivationType}</p>
                            </div>
                            <div>
                                <h4 className="text-xs uppercase text-muted-foreground tracking-wider mb-1">Color</h4>
                                <p className="text-sm font-medium text-foreground">{product.details.color}</p>
                            </div>
                            <div>
                                <h4 className="text-xs uppercase text-muted-foreground tracking-wider mb-1">Usage</h4>
                                <p className="text-sm font-medium text-foreground">{product.details.usage}</p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 mb-10">
                            <Button size="lg" onClick={handleRequestCall} className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 h-12 text-base w-full sm:w-auto">
                                <Phone size={18} /> Request to Call
                            </Button>
                            <Button size="lg" variant="outline" onClick={scrollToForm} className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground gap-2 h-12 text-base w-full sm:w-auto">
                                <Mail size={18} /> Send Enquiry
                            </Button>
                        </div>

                        {/* Product Description */}
                        <div className="mb-10">
                            <h3 className="font-serif text-2xl mb-4 text-foreground">Product Description</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {product.description} Our {product.name} chilli is sourced directly from the finest farms in {product.origin}.
                                Known for its distinct flavor profile and vibrant color, it is processed under strict hygienic conditions
                                to retain its natural aroma and nutritional value.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Detailed Specifications Table */}
                <div className="mb-16">
                    <div className="bg-background rounded-xl border border-border/50 overflow-hidden">
                        <div className="px-6 py-4 bg-muted/20 border-b border-border/50">
                            <h3 className="font-serif text-2xl text-foreground">Product Details</h3>
                        </div>
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                                {/* Left Column */}
                                <div className="space-y-4">
                                    <div className="flex justify-between border-b border-border/30 pb-2">
                                        <span className="text-muted-foreground">Variety</span>
                                        <span className="font-medium text-foreground">{product.details.variety}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-border/30 pb-2">
                                        <span className="text-muted-foreground">Drying Process</span>
                                        <span className="font-medium text-foreground">{product.details.dryingProcess}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-border/30 pb-2">
                                        <span className="text-muted-foreground">Crop</span>
                                        <span className="font-medium text-foreground">{product.details.crop}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-border/30 pb-2">
                                        <span className="text-muted-foreground">Asta Color Value</span>
                                        <span className="font-medium text-foreground">{product.details.astaColorValue}</span>
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className="space-y-4">
                                    <div className="flex justify-between border-b border-border/30 pb-2">
                                        <span className="text-muted-foreground">Packaging Type</span>
                                        <span className="font-medium text-foreground">{product.details.packagingType}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-border/30 pb-2">
                                        <span className="text-muted-foreground">Country of Origin</span>
                                        <span className="font-medium text-foreground">{product.details.countryOfOrigin}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-border/30 pb-2">
                                        <span className="text-muted-foreground">Size</span>
                                        <span className="font-medium text-foreground">{product.details.size}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-border/30 pb-2">
                                        <span className="text-muted-foreground">Pungency</span>
                                        <span className="font-medium text-foreground">{product.details.pungency}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Call to Action Banner inside Table area */}
                        <div className="bg-secondary/10 p-6 flex items-center justify-center">
                            <Button onClick={scrollToForm} className="bg-secondary hover:bg-secondary/80 text-secondary-foreground font-medium">
                                Yes! I am interested
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Enquiry Form Section */}
                <div ref={formRef} className="bg-charcoal rounded-2xl p-8 md:p-12 mb-20 border border-secondary/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>

                    <div className="relative z-10 max-w-4xl mx-auto">
                        <div className="text-center mb-10">
                            <h3 className="font-serif text-3xl md:text-4xl mb-4">
                                Looking for "<span className="text-secondary">{product.name} Driven Red Chilli</span>" ?
                            </h3>
                        </div>

                        <form className="space-y-6" onSubmit={handleEnquirySubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm text-muted-foreground ml-1">Name</label>
                                    <Input id="name" value={formData.name} onChange={handleInputChange} placeholder="Name" required className="bg-background/50 border-border/50 h-12" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm text-muted-foreground ml-1">Email</label>
                                    <Input id="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="Email" required className="bg-background/50 border-border/50 h-12" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="mobile" className="text-sm text-muted-foreground ml-1">Mobile No.</label>
                                    <div className="flex gap-2">
                                        <Select value={selectedCountryCode} onValueChange={setSelectedCountryCode}>
                                            <SelectTrigger className="w-[100px] bg-background/50 border-border/50 h-12 px-2">
                                                <SelectValue>
                                                    <span className="flex items-center gap-1">
                                                        {selectedCountry?.flag} {selectedCountry?.code}
                                                    </span>
                                                </SelectValue>
                                            </SelectTrigger>
                                            <SelectContent>
                                                {countryCodes.map((c) => (
                                                    <SelectItem key={c.code} value={c.code}>
                                                        <span className="flex items-center gap-2">
                                                            <span>{c.flag}</span>
                                                            <span>{c.country} ({c.code})</span>
                                                        </span>
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <Input id="mobile" value={formData.mobile} onChange={handleInputChange} placeholder="Enter Mobile No." required className="bg-background/50 border-border/50 h-12 flex-1" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="qty" className="text-sm text-muted-foreground ml-1">Quantity</label>
                                    <div className="flex gap-2">
                                        <Input id="qty" value={formData.qty} onChange={handleInputChange} placeholder="Estimated Quantity" required className="bg-background/50 border-border/50 h-12 flex-1" />
                                        <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                                            <SelectTrigger className="w-[110px] bg-background/50 border-border/50 h-12">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {weightUnits.map((unit) => (
                                                    <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-muted-foreground ml-1">Purpose of Requirement</label>
                                <div className="flex gap-6 pt-2">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="purpose"
                                            checked={formData.purpose === 'Reselling'}
                                            onChange={() => handlePurposeChange('Reselling')}
                                            className="accent-primary w-4 h-4"
                                        />
                                        <span className="text-sm text-foreground">Reselling</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="purpose"
                                            checked={formData.purpose === 'End Use'}
                                            onChange={() => handlePurposeChange('End Use')}
                                            className="accent-primary w-4 h-4"
                                        />
                                        <span className="text-sm text-foreground">End Use</span>
                                    </label>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="details" className="text-sm text-muted-foreground ml-1">Requirement Details</label>
                                <Textarea
                                    id="details"
                                    value={formData.details}
                                    onChange={handleInputChange}
                                    placeholder="I am interested. Kindly send the quotation for the same."
                                    className="bg-background/50 border-border/50 min-h-[100px]"
                                />
                            </div>

                            <div className="flex justify-center pt-4">
                                <Button type="submit" size="lg" className="w-full md:w-auto px-12 h-12 text-lg">Send Enquiry</Button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Explore More Products */}
                <div>
                    <div className="text-center mb-10">
                        <h3 className="font-serif text-3xl text-foreground">Explore More Products</h3>
                        <div className="w-24 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {products.filter(p => p.id !== product.id).slice(0, 4).map((relatedProduct) => (
                            <Link key={relatedProduct.id} to={`/product/${relatedProduct.id}`} className="group block">
                                <div className="bg-background rounded-xl border border-border/40 overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                                    <div className="aspect-[4/3] overflow-hidden relative">
                                        <img
                                            src={relatedProduct.image}
                                            alt={relatedProduct.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                                    </div>
                                    <div className="p-4 flex flex-col flex-grow text-center">
                                        <h4 className="font-serif text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                                            {relatedProduct.name} Dried Red Chilli
                                        </h4>
                                        <div className="mt-auto pt-3">
                                            <Button variant="outline" size="sm" className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">
                                                Get Best Quote
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

            </main>
            <Footer />
        </div>
    );
};

export default ProductDetail;
