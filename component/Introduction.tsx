"use client";

import React from 'react';
import Image from 'next/image';
import { useTheme } from '@/component/ThemeContext';
import { useLanguage } from '@/component/LanguageContext';

const Introduction = () => {

  const {fontColor} = useTheme();
  const { strings } = useLanguage();

  return (
    <div className="relative flex flex-col items-center justify-center w-full overflow-hidden text-center z-10 mt-5">
      
        <div className="mb-5">
          <Image 
            src={"/victor-introduce.png"} 
            alt="Imagem de introdução" 
            width={200} 
            height={250} 
            className="object-contain"
            priority
          />
        </div>

      <div className="max-w-2xl mx-auto">
        
        <h2
          className="text-6xl font-extrabold text-transparent bg-clip-text pb-8"
          style={{backgroundColor: fontColor}}
        >
          {strings.title}
        </h2>

        <p
          className="text-xl leading-relaxed mx-8"
        >
          {strings.introParagraph}
        </p>
      </div>

    </div>
  );
};

export default Introduction;