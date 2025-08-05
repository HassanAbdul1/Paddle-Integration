import React, { useState } from 'react';

export default function PreAnalysisQuestionnaire() {
  const [formData, setFormData] = useState({
    subscriptionsCount: '',
    subscriptionSpend: '',
    subscriptionsOwned: [],
    subscriptionsMostUsed: '',
    subscriptionsEnjoyed: '',
    foodDeliveryFrequency: '',
    foodDeliverySpend: '',
    shoppingFrequency: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prev) => {
      const updated = checked
        ? [...prev.subscriptionsOwned, value]
        : prev.subscriptionsOwned.filter((item) => item !== value);
      return { ...prev, subscriptionsOwned: updated };
    });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.subscriptionsCount) newErrors.subscriptionsCount = 'Required';
    if (!formData.subscriptionSpend) newErrors.subscriptionSpend = 'Required';
    if (!formData.subscriptionsMostUsed) newErrors.subscriptionsMostUsed = 'Required';
    if (!formData.subscriptionsEnjoyed) newErrors.subscriptionsEnjoyed = 'Required';
    if (!formData.foodDeliveryFrequency) newErrors.foodDeliveryFrequency = 'Required';
    if (!formData.foodDeliverySpend) newErrors.foodDeliverySpend = 'Required';
    if (!formData.shoppingFrequency) newErrors.shoppingFrequency = 'Required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Submitted Data:', formData);
      // Send data to backend or localStorage here
    }
  };

  const inputClasses = "border border-black ring-1 ring-black p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="w-full max-w-2xl bg-white p-8 rounded shadow space-y-6">
        <h2 className="text-2xl font-bold mb-6 text-center">Pre-Analysis Customer Questionnaire</h2>

        <div>
          <label className="block mb-2 font-medium">How many subscriptions do you currently have?</label>
          <input type="number" name="subscriptionsCount" value={formData.subscriptionsCount} onChange={handleChange} className={inputClasses} />
          {errors.subscriptionsCount && <p className="text-red-600 text-sm">{errors.subscriptionsCount}</p>}
        </div>

        <div>
          <label className="block mb-2 font-medium">What is your total estimated spend on subscriptions (monthly/annually)?</label>
          <input type="text" name="subscriptionSpend" value={formData.subscriptionSpend} onChange={handleChange} className={inputClasses} />
          {errors.subscriptionSpend && <p className="text-red-600 text-sm">{errors.subscriptionSpend}</p>}
        </div>

        <div>
          <label className="block mb-2 font-medium">Which of the following subscriptions do you currently have?</label>
          <div className="space-y-2 pl-2">
            <label className="block"><input type="checkbox" value="Netflix" onChange={handleCheckboxChange} className="mr-2" /> Netflix</label>
            <label className="block"><input type="checkbox" value="Spotify" onChange={handleCheckboxChange} className="mr-2" /> Spotify</label>
            <label className="block"><input type="checkbox" value="Hulu" onChange={handleCheckboxChange} className="mr-2" /> Hulu</label>
          </div>
        </div>

        <div>
          <label className="block mb-2 font-medium">What subscriptions do you use most frequently?</label>
          <input type="text" name="subscriptionsMostUsed" value={formData.subscriptionsMostUsed} onChange={handleChange} className={inputClasses} />
          {errors.subscriptionsMostUsed && <p className="text-red-600 text-sm">{errors.subscriptionsMostUsed}</p>}
        </div>

        <div>
          <label className="block mb-2 font-medium">Which subscriptions do you enjoy the most?</label>
          <input type="text" name="subscriptionsEnjoyed" value={formData.subscriptionsEnjoyed} onChange={handleChange} className={inputClasses} />
          {errors.subscriptionsEnjoyed && <p className="text-red-600 text-sm">{errors.subscriptionsEnjoyed}</p>}
        </div>

        <div>
          <label className="block mb-2 font-medium">How often do you eat out or order food delivery in a typical week?</label>
          <select name="foodDeliveryFrequency" value={formData.foodDeliveryFrequency} onChange={handleChange} className={inputClasses}>
            <option value="">Select</option>
            <option value="Never">Never</option>
            <option value="1-2x">1–2x</option>
            <option value="3-4x">3–4x</option>
            <option value="5+ times">5+ times</option>
          </select>
          {errors.foodDeliveryFrequency && <p className="text-red-600 text-sm">{errors.foodDeliveryFrequency}</p>}
        </div>

        <div>
          <label className="block mb-2 font-medium">How much do you estimate you spend each month on food delivery and dining out?</label>
          <input type="text" name="foodDeliverySpend" value={formData.foodDeliverySpend} onChange={handleChange} className={inputClasses} />
          {errors.foodDeliverySpend && <p className="text-red-600 text-sm">{errors.foodDeliverySpend}</p>}
        </div>

        <div>
          <label className="block mb-2 font-medium">How often do you shop online (e.g., Amazon, clothing, electronics)?</label>
          <select name="shoppingFrequency" value={formData.shoppingFrequency} onChange={handleChange} className={inputClasses}>
            <option value="">Select</option>
            <option value="Never">Never</option>
            <option value="1-2x/month">1–2x/month</option>
            <option value="Weekly">Weekly</option>
            <option value="Multiple times/week">Multiple times/week</option>
          </select>
          {errors.shoppingFrequency && <p className="text-red-600 text-sm">{errors.shoppingFrequency}</p>}
        </div>

        <div className="text-center">
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Submit</button>
        </div>
      </form>
    </div>
  );
}
