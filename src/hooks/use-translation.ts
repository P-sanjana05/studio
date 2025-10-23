'use client';

import { TranslationContext } from '@/contexts/TranslationContext';
import { useContext } from 'react';

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
