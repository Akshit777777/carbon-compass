'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Alert, AlertDescription } from '../ui/Alert';
import { useFootprintTracker } from '../../hooks/useFootprintTracker';

export function QuickInputForm({ onSuccess }: { onSuccess?: () => void }) {
  const { submitInput, errors } = useFootprintTracker();
  const [formData, setFormData] = useState({
    transport: 'car',
    electricityMonthlyKwh: '',
    gasMonthlyTherms: '',
    diet: 'average',
    waste: 'average',
    weeklyTravelFrequency: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formData,
      electricityMonthlyKwh: formData.electricityMonthlyKwh ? Number(formData.electricityMonthlyKwh) : undefined,
      gasMonthlyTherms: formData.gasMonthlyTherms ? Number(formData.gasMonthlyTherms) : undefined,
      weeklyTravelFrequency: formData.weeklyTravelFrequency ? Number(formData.weeklyTravelFrequency) : undefined,
    };
    const result = submitInput(payload);
    if (result && onSuccess) {
      onSuccess();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Calculate Your Footprint</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {Object.keys(errors).length > 0 && (
            <Alert variant="error">
              <AlertDescription>Please check the form for errors before continuing.</AlertDescription>
            </Alert>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <Select
              name="transport"
              label="Primary Transport"
              value={formData.transport}
              onChange={handleChange}
              options={[
                { label: 'Car (Gasoline/Diesel)', value: 'car' },
                { label: 'Public Transit', value: 'public_transit' },
                { label: 'Walking or Biking', value: 'walking_biking' },
              ]}
              error={errors.transport}
            />

            <Input
              name="weeklyTravelFrequency"
              type="number"
              label="Weekly Travel Distance (miles)"
              hint="Rough estimate of your weekly commute or travel."
              value={formData.weeklyTravelFrequency}
              onChange={handleChange}
              error={errors.weeklyTravelFrequency}
              min={0}
            />

            <Input
              name="electricityMonthlyKwh"
              type="number"
              label="Monthly Electricity (kWh)"
              hint="Check your latest utility bill."
              value={formData.electricityMonthlyKwh}
              onChange={handleChange}
              error={errors.electricityMonthlyKwh}
              min={0}
            />

            <Input
              name="gasMonthlyTherms"
              type="number"
              label="Monthly Gas (Therms)"
              hint="Natural gas or heating fuel."
              value={formData.gasMonthlyTherms}
              onChange={handleChange}
              error={errors.gasMonthlyTherms}
              min={0}
            />

            <Select
              name="diet"
              label="Dietary Preference"
              value={formData.diet}
              onChange={handleChange}
              options={[
                { label: 'Meat Heavy', value: 'meat_heavy' },
                { label: 'Average', value: 'average' },
                { label: 'Vegetarian', value: 'vegetarian' },
                { label: 'Vegan', value: 'vegan' },
              ]}
              error={errors.diet}
            />

            <Select
              name="waste"
              label="Waste & Recycling Habit"
              value={formData.waste}
              onChange={handleChange}
              options={[
                { label: 'High Waste (Little recycling)', value: 'high' },
                { label: 'Average', value: 'average' },
                { label: 'Low Waste (High recycling/compost)', value: 'low' },
              ]}
              error={errors.waste}
            />
          </div>

          <Button type="submit" className="w-full">
            Calculate Impact
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
