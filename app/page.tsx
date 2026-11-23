'use client'

import { useTheme } from "@/component/ThemeContext";
import { useLanguage } from '@/component/LanguageContext';
import HistoryCard from "@/component/HistoryCard";
import HistoryLine from "@/component/HistoryLine";
import Introduction from "@/component/Introduction";

export default function Home() {

  const {companyImg, companyImgWidth, companyImgHeight, fontColor} = useTheme();
  const { strings } = useLanguage();

  return (
      <div className="flex justify-center items-center m-5 flex-col">

        <Introduction/>

        <HistoryCard 
        subtitle="2012 - 2016..."
        text={strings.card_children_text}
        avatar={"/phases/children.png"}/>

        <HistoryLine text={strings.line_adolescence}/>

        <HistoryCard
        subtitle="2017 - 2019..."
        text={strings.card_teen_text}
        avatar={"/phases/teenager.png"}
        />

        <HistoryLine text={strings.line_college}/>

        <HistoryCard
        subtitle="2020 - 2023..."
        text={strings.card_college_text}
        avatar={"/phases/college.png"}
        />

        <HistoryLine text={strings.line_first_job}/>

        <HistoryCard
        subtitle="2023 - 2024..."
        text={strings.card_first_job_text}
        avatar={"/phases/first-programming-job.png"}
        />

        <HistoryLine text={strings.line_internship}/>

        <HistoryCard
        subtitle="2024 - 2025..."
        text={strings.card_intern_text}
        avatar={"/phases/interning.png"}
        />

        <HistoryLine text={strings.line_maturation}/>

        <HistoryCard
        subtitle={strings.currently_subtitle}
        text={strings.card_currently_text}
        avatar={"/phases/currently.png"}
        />

        <HistoryLine text={strings.line_now}/>

        <div className="flex flex-col items-center justify-center">

            <img
              src={companyImg}
              alt={"Imagem da empresa"}
              width={companyImgWidth}
              height={companyImgHeight}
              className="m-5"
            />

            <p className="font-bold text-center">{strings.current_step}</p>

        </div>

        <div className="mt-10 flex items-center flex-col">
          <a className="font-bold text-center underline" style={{color:fontColor}} target="_blank" href="https://wa.me/5511997817780">(11) 99781-7780</a>
          <p className="font-bold text-center" style={{color:fontColor}}>victordn.araujo@gmail.com</p>
          <a className="font-bold text-center underline" style={{color:fontColor}} target="_blank" href="https://www.linkedin.com/in/vdanviel/">https://www.linkedin.com/in/vdanviel/</a>
        </div>
        

      </div>
  );
}
