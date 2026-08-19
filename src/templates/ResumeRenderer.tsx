import React from 'react';
import { ResumeData } from '../types/resume';
import { ClassicTemplate } from './ClassicTemplate';
import { ModernTemplate } from './ModernTemplate';
import { MinimalTemplate } from './MinimalTemplate';
import { ExecutiveTemplate } from './ExecutiveTemplate';

interface ResumeRendererProps {
  data: ResumeData;
}

export const ResumeRenderer: React.FC<ResumeRendererProps> = ({ data }) => {
  const modelo = data.modeloEscolhido || 'classico';

  switch (modelo) {
    case 'moderno':
      return <ModernTemplate data={data} />;
    case 'minimalista':
      return <MinimalTemplate data={data} />;
    case 'executivo':
      return <ExecutiveTemplate data={data} />;
    case 'classico':
    default:
      return <ClassicTemplate data={data} />;
  }
};
