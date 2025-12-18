import React from 'react';
import { Check } from 'lucide-react';

const CheckoutSteps = ({ currentStep }) => {
    const steps = [
        { number: 1, title: 'Address' },
        { number: 2, title: 'Payment' },
        { number: 3, title: 'Review' },
    ];

    return (
        <div className="flex items-center justify-center mb-8">
            {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                    <div className={`relative flex flex-col items-center ${index !== steps.length - 1 ? 'w-full' : ''}`}>

                        <div className={`
              w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-colors duration-300 z-10
              ${currentStep > step.number
                                ? 'bg-primary border-primary text-white'
                                : currentStep === step.number
                                    ? 'bg-white border-primary text-primary'
                                    : 'bg-white border-gray-300 text-gray-400'}
            `}>
                            {currentStep > step.number ? <Check className="w-5 h-5" /> : step.number}
                        </div>

                        <span className={`
              absolute top-12 text-xs font-medium whitespace-nowrap
              ${currentStep >= step.number ? 'text-primary' : 'text-gray-400'}
            `}>
                            {step.title}
                        </span>

                    </div>

                    {index !== steps.length - 1 && (
                        <div className={`
              h-1 w-12 sm:w-24 lg:w-32 mx-2 rounded
              ${currentStep > step.number ? 'bg-primary' : 'bg-gray-200'}
            `}></div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default CheckoutSteps;
