import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { motion } from 'framer-motion';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';

interface FormData {
  industry: string;
  goal: string;
  audience: string;
  style: string;
  logo: string;
  tagline: string;
  interests: string;
  language: string;
}

const WebhookCampaignWizard = () => {
  const navigate = useNavigate();
  const { control, handleSubmit } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    try {
      const user = firebase.auth().currentUser;
      if (!user) throw new Error('User not logged in');
      const uid = user.uid;

      const response = await fetch('https://your-n8n-domain/webhook/admint-create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, uid })
      });

      const result = await response.json();

      if (!result || !result.image || !result.headline || !result.caption) {
        throw new Error('Invalid response from automation workflow');
      }

      localStorage.setItem('campaign_preview', JSON.stringify(result));
      navigate('/preview');
    } catch (error) {
      console.error('Webhook submission failed:', error);
      alert('Something went wrong while creating the campaign.');
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="wizard-container p-4">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 max-w-xl mx-auto">
        <Controller name="industry" control={control} render={({ field }) => (
          <input {...field} placeholder="Industry" className="input" />
        )} />

        <Controller name="goal" control={control} render={({ field }) => (
          <input {...field} placeholder="Campaign Goal" className="input" />
        )} />

        <Controller name="audience" control={control} render={({ field }) => (
          <input {...field} placeholder="Target Audience" className="input" />
        )} />

        <Controller name="style" control={control} render={({ field }) => (
          <input {...field} placeholder="Design Style" className="input" />
        )} />

        <Controller name="logo" control={control} render={({ field }) => (
          <input {...field} placeholder="Logo URL" className="input" />
        )} />

        <Controller name="tagline" control={control} render={({ field }) => (
          <input {...field} placeholder="Tagline" className="input" />
        )} />

        <Controller name="interests" control={control} render={({ field }) => (
          <input {...field} placeholder="User Interests" className="input" />
        )} />

        <Controller name="language" control={control} render={({ field }) => (
          <select {...field} className="input">
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="ta">Tamil</option>
          </select>
        )} />

        <button type="submit" className="btn-primary mt-4">Submit Campaign</button>
      </form>
    </motion.div>
  );
};

export default WebhookCampaignWizard;
