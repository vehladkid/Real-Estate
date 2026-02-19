import React, { useState } from 'react';
import { Calculator, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';

const ROICalculator = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [values, setValues] = useState({
    propertyValue: '',
    downPayment: '',
    loanTerm: '20',
    interestRate: '8.5',
    rentalIncome: '',
    appreciation: '7'
  });

  const [results, setResults] = useState(null);

  const calculateROI = () => {
    const propertyValue = parseFloat(values.propertyValue) || 0;
    const downPayment = parseFloat(values.downPayment) || 0;
    const loanAmount = propertyValue - downPayment;
    const loanTerm = parseFloat(values.loanTerm) || 20;
    const interestRate = parseFloat(values.interestRate) / 100 / 12;
    const months = loanTerm * 12;
    const rentalIncome = parseFloat(values.rentalIncome) || 0;
    const appreciation = parseFloat(values.appreciation) / 100;

    // Monthly EMI calculation
    const emi = (loanAmount * interestRate * Math.pow(1 + interestRate, months)) /
      (Math.pow(1 + interestRate, months) - 1);

    // Annual calculations
    const annualEMI = emi * 12;
    const annualRentalIncome = rentalIncome * 12;
    const netAnnualCashFlow = annualRentalIncome - annualEMI;

    // Property value after appreciation
    const futureValue = propertyValue * Math.pow(1 + appreciation, loanTerm);
    const capitalGains = futureValue - propertyValue;

    // ROI calculations
    const totalInvestment = downPayment;
    const totalReturns = capitalGains + (netAnnualCashFlow * loanTerm);
    const roi = ((totalReturns / totalInvestment) * 100).toFixed(2);

    setResults({
      emi: emi.toFixed(0),
      annualEMI: annualEMI.toFixed(0),
      annualRentalIncome: annualRentalIncome.toFixed(0),
      netAnnualCashFlow: netAnnualCashFlow.toFixed(0),
      futureValue: futureValue.toFixed(0),
      capitalGains: capitalGains.toFixed(0),
      roi: roi
    });
  };

  const handleChange = (e) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value
    });
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button className="inline-flex items-center gap-2 px-10 py-3.5 bg-white/10 backdrop-blur-sm text-white text-[12px] font-sans font-medium tracking-luxury uppercase rounded-full border border-white/20 hover:bg-white/20 transition-all duration-500">
          <Calculator size={16} />
          ROI Calculator
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-luxury-white border border-luxury-cream-dark">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl font-light text-luxury-charcoal flex items-center gap-3">
            <TrendingUp className="text-luxury-gold" size={24} />
            Investment ROI Calculator
          </DialogTitle>
          <DialogDescription className="font-sans text-luxury-charcoal/50 text-sm">
            Calculate your potential returns on real estate investment
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
          {/* Input Section */}
          <div className="space-y-5">
            {[
              { id: 'propertyValue', label: 'Property Value (₹)', placeholder: '50000000' },
              { id: 'downPayment', label: 'Down Payment (₹)', placeholder: '10000000' },
              { id: 'loanTerm', label: 'Loan Term (Years)', placeholder: '20' },
              { id: 'interestRate', label: 'Interest Rate (%)', placeholder: '8.5', step: '0.1' },
              { id: 'rentalIncome', label: 'Monthly Rental Income (₹)', placeholder: '100000' },
              { id: 'appreciation', label: 'Annual Appreciation (%)', placeholder: '7', step: '0.1' },
            ].map((field) => (
              <div key={field.id}>
                <Label htmlFor={field.id} className="text-[11px] font-sans font-semibold text-luxury-charcoal/50 tracking-luxury uppercase">
                  {field.label}
                </Label>
                <Input
                  id={field.id}
                  name={field.id}
                  type="number"
                  step={field.step}
                  value={values[field.id]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="mt-1 border-luxury-cream-dark focus:border-luxury-gold focus:ring-luxury-gold/20 font-sans text-sm"
                />
              </div>
            ))}

            <Button
              onClick={calculateROI}
              className="w-full bg-luxury-charcoal hover:bg-luxury-charcoal-light text-white font-sans text-[12px] tracking-luxury uppercase py-6"
            >
              Calculate Returns
            </Button>
          </div>

          {/* Results Section */}
          <div>
            {results ? (
              <div className="bg-luxury-cream rounded-sm p-6 border border-luxury-cream-dark">
                <h3 className="font-serif text-xl font-light text-luxury-charcoal mb-6">Investment Summary</h3>

                <div className="space-y-3">
                  {[
                    { label: 'Monthly EMI', value: formatCurrency(results.emi), color: '' },
                    { label: 'Annual Rental Income', value: formatCurrency(results.annualRentalIncome), color: 'text-emerald-600' },
                    { label: 'Net Annual Cash Flow', value: formatCurrency(results.netAnnualCashFlow), color: parseFloat(results.netAnnualCashFlow) >= 0 ? 'text-emerald-600' : 'text-red-600' },
                    { label: 'Future Property Value', value: formatCurrency(results.futureValue), color: '' },
                    { label: 'Capital Gains', value: formatCurrency(results.capitalGains), color: 'text-emerald-600' },
                  ].map((item) => (
                    <div key={item.label} className="bg-luxury-white px-4 py-3 border border-luxury-cream-dark">
                      <div className="text-[10px] font-sans tracking-luxury uppercase text-luxury-charcoal/40 mb-1">{item.label}</div>
                      <div className={`font-serif text-xl font-light ${item.color || 'text-luxury-charcoal'}`}>{item.value}</div>
                    </div>
                  ))}

                  <div className="bg-luxury-charcoal p-4 mt-4">
                    <div className="text-[10px] font-sans tracking-luxury uppercase text-luxury-gold/60 mb-1">Total ROI</div>
                    <div className="font-serif text-3xl font-light text-luxury-gold">{results.roi}%</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full bg-luxury-cream border border-luxury-cream-dark rounded-sm p-8">
                <div className="text-center text-luxury-charcoal/30">
                  <Calculator size={48} className="mx-auto mb-4" />
                  <p className="font-sans text-sm">Enter property details to calculate ROI</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ROICalculator;
