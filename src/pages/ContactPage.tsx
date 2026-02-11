import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, User, Home, DollarSign, Calendar, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

const steps = [
  { id: 1, title: 'Your Goals', icon: Home },
  { id: 2, title: 'Preferences', icon: DollarSign },
  { id: 3, title: 'Contact Info', icon: User },
  { id: 4, title: 'Schedule', icon: Calendar },
  { id: 5, title: 'Confirmation', icon: Check },
];

export function ContactPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    intent: '',
    priceRange: '',
    bedrooms: '',
    location: '',
    timeline: '',
    name: '',
    email: '',
    phone: '',
    message: '',
    preferredDate: '',
    preferredTime: '',
  });
  
  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };
  
  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const isStepComplete = (step: number) => {
    switch (step) {
      case 1:
        return formData.intent !== '';
      case 2:
        return formData.priceRange !== '' && formData.location !== '';
      case 3:
        return formData.name !== '' && formData.email !== '' && formData.phone !== '';
      case 4:
        return formData.preferredDate !== '' && formData.preferredTime !== '';
      default:
        return false;
    }
  };
  
  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    setCurrentStep(5);
  };
  
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-fluid-3xl font-serif mb-4"
          >
            Let's Find Your Dream Home
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-primary-foreground/80"
          >
            Complete this quick form and our expert agents will be in touch
          </motion.p>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {steps.map((step, idx) => (
              <div key={step.id} className="flex-1 flex items-center">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      currentStep > step.id
                        ? 'bg-accent text-accent-foreground'
                        : currentStep === step.id
                        ? 'bg-primary text-primary-foreground ring-4 ring-accent/30'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs mt-2 text-center hidden sm:block">
                    {step.title}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 transition-colors ${
                      currentStep > step.id ? 'bg-accent' : 'bg-muted'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Form Content */}
        <Card className="p-8">
          <AnimatePresence mode="wait">
            {/* Step 1: Your Goals */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-serif mb-2">What are you looking to do?</h2>
                  <p className="text-muted-foreground">Select your primary goal</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {['Buy', 'Sell', 'Invest'].map(option => (
                    <button
                      key={option}
                      onClick={() => updateFormData('intent', option)}
                      className={`p-6 rounded-lg border-2 transition-all ${
                        formData.intent === option
                          ? 'border-accent bg-accent/10'
                          : 'border-border hover:border-accent/50'
                      }`}
                    >
                      <div className="text-xl font-semibold mb-2">{option}</div>
                      <div className="text-sm text-muted-foreground">
                        {option === 'Buy' && 'Find your dream property'}
                        {option === 'Sell' && 'List your property'}
                        {option === 'Invest' && 'Investment opportunities'}
                      </div>
                    </button>
                  ))}
                </div>
                
                <div>
                  <label className="block mb-2 font-medium">Timeline</label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => updateFormData('timeline', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-md border border-border bg-card focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select timeline</option>
                    <option value="immediate">Immediately</option>
                    <option value="1-3months">1-3 months</option>
                    <option value="3-6months">3-6 months</option>
                    <option value="6+months">6+ months</option>
                    <option value="browsing">Just browsing</option>
                  </select>
                </div>
              </motion.div>
            )}
            
            {/* Step 2: Preferences */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-serif mb-2">Tell us your preferences</h2>
                  <p className="text-muted-foreground">Help us find the perfect match</p>
                </div>
                
                <div>
                  <label className="block mb-2 font-medium">Price Range</label>
                  <select
                    value={formData.priceRange}
                    onChange={(e) => updateFormData('priceRange', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-md border border-border bg-card focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select price range</option>
                    <option value="0-500k">Under $500K</option>
                    <option value="500k-1m">$500K - $1M</option>
                    <option value="1m-2m">$1M - $2M</option>
                    <option value="2m-5m">$2M - $5M</option>
                    <option value="5m+">$5M+</option>
                  </select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 font-medium">Bedrooms</label>
                    <select
                      value={formData.bedrooms}
                      onChange={(e) => updateFormData('bedrooms', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-md border border-border bg-card focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="">Any</option>
                      <option value="1">1+</option>
                      <option value="2">2+</option>
                      <option value="3">3+</option>
                      <option value="4">4+</option>
                      <option value="5">5+</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block mb-2 font-medium">Property Type</label>
                    <select
                      className="w-full px-4 py-2.5 rounded-md border border-border bg-card focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="">Any</option>
                      <option value="single">Single Family</option>
                      <option value="condo">Condo</option>
                      <option value="townhouse">Townhouse</option>
                      <option value="estate">Estate</option>
                    </select>
                  </div>
                </div>
                
                <Input
                  label="Preferred Location"
                  placeholder="City, neighborhood, or zip code"
                  value={formData.location}
                  onChange={(e) => updateFormData('location', e.target.value)}
                />
              </motion.div>
            )}
            
            {/* Step 3: Contact Info */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-serif mb-2">Your contact information</h2>
                  <p className="text-muted-foreground">How can we reach you?</p>
                </div>
                
                <Input
                  label="Full Name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => updateFormData('name', e.target.value)}
                />
                
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                />
                
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="(555) 555-5555"
                  value={formData.phone}
                  onChange={(e) => updateFormData('phone', e.target.value)}
                />
                
                <div>
                  <label className="block mb-2 font-medium">Additional Message (Optional)</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => updateFormData('message', e.target.value)}
                    placeholder="Tell us more about what you're looking for..."
                    className="w-full px-4 py-2.5 rounded-md border border-border bg-card min-h-[120px] focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </motion.div>
            )}
            
            {/* Step 4: Schedule */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-serif mb-2">Schedule a consultation</h2>
                  <p className="text-muted-foreground">When would you like to connect?</p>
                </div>
                
                <Input
                  label="Preferred Date"
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => updateFormData('preferredDate', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
                
                <div>
                  <label className="block mb-2 font-medium">Preferred Time</label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => updateFormData('preferredTime', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-md border border-border bg-card focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select a time</option>
                    <option value="morning">Morning (9AM - 12PM)</option>
                    <option value="afternoon">Afternoon (12PM - 4PM)</option>
                    <option value="evening">Evening (4PM - 7PM)</option>
                  </select>
                </div>
                
                <div className="p-4 bg-accent/10 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <MessageSquare className="w-4 h-4 inline mr-2" />
                    One of our expert agents will reach out to confirm your consultation time
                  </p>
                </div>
              </motion.div>
            )}
            
            {/* Step 5: Confirmation */}
            {currentStep === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-accent/10 rounded-full flex items-center justify-center">
                  <Check className="w-10 h-10 text-accent" />
                </div>
                <h2 className="text-3xl font-serif mb-4">Thank You!</h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-md mx-auto">
                  We've received your information. One of our expert agents will contact you shortly.
                </p>
                <div className="space-y-3">
                  <Button variant="accent" size="lg" onClick={() => window.location.href = '/properties'}>
                    Browse Properties
                  </Button>
                  <br />
                  <Button variant="outline" size="lg" onClick={() => setCurrentStep(1)}>
                    Submit Another Request
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Navigation Buttons */}
          {currentStep < 5 && (
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              <Button
                variant="ghost"
                onClick={prevStep}
                disabled={currentStep === 1}
              >
                Previous
              </Button>
              
              <Button
                variant="accent"
                onClick={currentStep === 4 ? handleSubmit : nextStep}
                disabled={!isStepComplete(currentStep)}
              >
                {currentStep === 4 ? 'Submit' : 'Continue'}
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
