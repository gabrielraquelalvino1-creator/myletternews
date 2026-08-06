import React from 'react';
import { BackgroundCustomizer } from './BackgroundCustomizer';
import { BackgroundConfig } from '../types';

interface Props {
  config?: BackgroundConfig;
  onChange: (newConfig: BackgroundConfig) => void;
}

export const BackgroundGallery: React.FC<Props> = (props) => {
  return <BackgroundCustomizer {...props} />;
};
