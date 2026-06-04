import { DollarSign } from 'lucide-react';
import { useState } from 'react';

export function Budget() {
  // Estado para el budget seleccionado por el usuario
  const [budget, setBudget] = useState(2000);

  // Budget mínimo permitido
  const MIN_BUDGET = 2000;

  // Función para manejar el cambio del budget
  const handleBudgetChange = (value: string) => {
    const numValue = parseInt(value) || MIN_BUDGET;
    // No permitir valores menores a 2000
    if (numValue >= MIN_BUDGET) {
      setBudget(numValue);
    } else {
      setBudget(MIN_BUDGET);
    }
  };

  // Opciones de budget predefinidas
  const budgetOptions = [
    { value: 2000, label: '$2,000 - $5,000' },
    { value: 5000, label: '$5,000 - $10,000' },
    { value: 10000, label: '$10,000 - $20,000' },
    { value: 20000, label: '$20,000+' }
  ];

  /* CÓDIGO DE CALCULADORA ANTERIOR (COMENTADO)
  const [selectedType, setSelectedType] = useState('corporate');
  const [duration, setDuration] = useState('1-2');
  const [postProduction, setPostProduction] = useState('basic');

  const projectTypes = [
    { value: 'corporate', label: 'Corporate Video', basePrice: 3000 },
    { value: 'event', label: 'Event Coverage', basePrice: 2500 },
    { value: 'commercial', label: 'Commercial/Brand', basePrice: 5000 },
    { value: 'motion', label: 'Motion Graphics', basePrice: 2000 }
  ];

  const durationOptions = [
    { value: '1-2', label: '1-2 minutes', multiplier: 1 },
    { value: '3-5', label: '3-5 minutes', multiplier: 1.5 },
    { value: '5+', label: '5+ minutes', multiplier: 2 }
  ];

  const postOptions = [
    { value: 'basic', label: 'Basic Edit', multiplier: 1 },
    { value: 'standard', label: 'Color Grade + Audio', multiplier: 1.3 },
    { value: 'premium', label: 'Full Post + Motion Graphics', multiplier: 1.8 }
  ];

  const calculateEstimate = () => {
    const basePrice = projectTypes.find(t => t.value === selectedType)?.basePrice || 2000;
    const durationMult = durationOptions.find(d => d.value === duration)?.multiplier || 1;
    const postMult = postOptions.find(p => p.value === postProduction)?.multiplier || 1;

    const estimate = basePrice * durationMult * postMult;
    const min = Math.floor(estimate * 0.85);
    const max = Math.floor(estimate * 1.15);

    return { min, max };
  };

  const { min, max } = calculateEstimate();
  */

  return (
    <section id="budget" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-[#FF3B30]/10 border border-[#FF3B30]/30 rounded-full">
            <span className="text-sm tracking-wide text-[#FF3B30]">PRESUPUESTO</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-white mb-6">
            What is your budget range?
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Choose your budget range
          </p>
        </div>

        {/* Budget Selector */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-b from-white/5 to-white/[0.02] border border-white/10 rounded-lg p-8">
            <div className="flex items-center gap-3 mb-8">
              <DollarSign className="w-6 h-6 text-[#FF3B30]" />
              <h3 className="text-2xl text-white">Choose your budget range</h3>
            </div>

            <div className="space-y-6 mb-8">
              {/* Opciones de Budget Predefinidas */}
              <div>
                <label className="block text-white mb-4 text-lg">Budget range </label>
                <div className="grid grid-cols-2 gap-4">
                  {budgetOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setBudget(option.value)}
                      className={`py-4 px-6 rounded-lg transition-all duration-300 ${
                        budget === option.value
                          ? 'bg-[#FF3B30] text-white shadow-lg shadow-[#FF3B30]/50'
                          : 'bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-[#FF3B30]/50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input de Budget Personalizado */}
              <div>
                <label className="block text-white mb-4 text-lg">O Custom amount </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">$</span>
                  <input
                    type="number"
                    min={MIN_BUDGET}
                    value={budget}
                    onChange={(e) => handleBudgetChange(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-4 pl-10 pr-4 text-white text-xl focus:outline-none focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/50 transition-all"
                    placeholder="2000"
                  />
                </div>
                <p className="text-gray-500 text-sm mt-2">
                  Minimum amount: ${MIN_BUDGET.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Budget Display */}
            <div className="border-t border-white/10 pt-8">
              <div className="flex items-center justify-center gap-2 mb-4">
                <DollarSign className="w-8 h-8 text-[#FF3B30]" />
                <span className="text-gray-400 text-lg">Selected budget</span>
              </div>
              <div className="text-center">
                <div className="text-6xl text-white mb-4">
                  ${budget.toLocaleString()}
                </div>
                <p className="text-gray-400">
                  We will reach out to create your personalized quote
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 text-center">
              <button className="px-8 py-4 bg-[#FF3B30] text-white hover:bg-[#E63428] transition-all duration-300 rounded-lg shadow-lg shadow-[#FF3B30]/30 hover:shadow-[#FF3B30]/50">
                Request a Detailed Quote
              </button>
            </div>
          </div>

          {/* Disclaimer */}
          <p className="text-center text-gray-500 text-sm mt-6">
            Contact us to receive a personalized proposal tailored to your specific needs.
          </p>
        </div>
      </div>
    </section>
  );
}
