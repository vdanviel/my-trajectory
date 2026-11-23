"use client";

import React, { createContext, useContext, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

interface LanguageContextType {
  lang: 'pt' | 'en';
  strings: { [key: string]: string };
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function LanguageValuesWrapper({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();
  const languageParam = searchParams.get('language');
  const lang: 'pt' | 'en' = languageParam === 'en' ? 'en' : 'pt';

  const translations = useMemo(() => ({
    pt: {
      title: "Minha trajetória!",
      introParagraph: "Bem-vindo à minha timeline! Este espaço é uma jornada visual pela minha história de vida. Aqui deixo os momentos marcantes, os desafios que enfrentei, as lições que aprendi e, acima de tudo, como superei cada obstáculo para chegar até aqui.",
      line_adolescence: "Na minha adolescência...",
      line_college: "O sonho da faculdade...",
      line_first_job: "Primeiro emprego...",
      line_internship: "Experiência com estágio...",
      line_maturation: "Amadurecimento...",
      line_now: "E agora...",
      currently_subtitle: "Ano de 2026...",
      current_step: "Já sei qual é o meu próximo passo!",
      card_children_text: "Minha curiosidade pela tecnologia começou cedo. Lembro da satisfação que sentia ao resolver um problema no computador da família ou instalar um mod novo em um jogo. Aquela facilidade natural com o digital me deu a certeza, ainda criança, de que esse era o meu mundo.",
      card_teen_text: "Na adolescência, essa curiosidade virou estudo. Ganhei meu primeiro desktop e, em vez de apenas usar, eu queria entender como ele funcionava por dentro. Montar e desmontar aquele PC foi minha primeira grande escola de lógica e paciência.",
      card_college_text: "Depois de cursar Técnico em Informática no SENAC, percebi que queria seguir carreira como programador. Foi então que descobri o curso que faço hoje, e aquilo realmente me fez brilhar os meus olhos. Prestei o vestibular duas vezes, mas não consegui a aprovação. Na terceira tentativa, enfrentei um novo desafio: não tinha dinheiro para pagar a inscrição. Para resolver esse problema decidi vender capas de celular com um vendedor próximo de casa e, após algumas conversas, ele acreditou em mim e comprou as capas pelo valor necessário para que eu pudesse pagar o vestibular. Quando finalmente fui aprovado, a sensação foi indescritível. Foi um momento de muita felicidade e a confirmação de que todo esforço valeu a pena.",
      card_first_job_text: "Depois de diversos projetos de software pessoais finalizados e minha curiosidade alimentada me senti preparado para trabalhar. E o meu primeiro emprego como back-end foi um divisor de águas. Senti um frio na barriga ao ver meu código sendo usado em sistemas reais de RH. Aprendi que programar é, acima de tudo, ouvir as pessoas e transformar necessidades em soluções que facilitem a vida delas.",
      card_intern_text: "Ingressei no meu primeiro estágio. Lá eu entendi o peso da responsabilidade ao lidar com sistemas usados por milhares de pessoas. Foi um período de muito crescimento técnico com Linux e Docker, mas também de aprender a ouvir feedbacks com humildade e foco total em quem está do outro lado da tela.",
      card_currently_text: "Trabalho como desenvolvedor de software PJ, desenvolvendo e mantendo aplicações com PHP e JavaScript, criando novas funcionalidades e integrações com serviços externos, principalmente na área de pagamentos e assinaturas. Gosto de aprender coisas novas, explorar tecnologias e descobrir como a inteligência artificial pode ser usada para resolver problemas do dia a dia."
    },
    en: {
      title: "My journey!",
      introParagraph: "Welcome to my timeline! This space is a visual journey through my life story. Here I share key moments, the challenges I faced, lessons learned, and how I overcame obstacles to get where I am today.",
      line_adolescence: "In my teenage years...",
      line_college: "The college dream...",
      line_first_job: "First job...",
      line_internship: "Internship experience...",
      line_now: "And now...",
      line_maturation: "Maturation...",
      currently_subtitle: "The year of 2026...",
      current_step: "I know what my next step is!",
      card_children_text: "My curiosity for technology started early. I remember the satisfaction I felt fixing a problem on the family computer or installing a new mod in a game. That natural ease with digital things made me certain, even as a child, that this was my world.",
      card_teen_text: "In my teenage years that curiosity turned into study. I got my first desktop and instead of just using it I wanted to understand how it worked inside. Taking that PC apart and putting it back together was my first great school of logic and patience.",
      card_college_text: "After studying for a Technical degree in IT at SENAC, I realized I wanted to pursue a career as a programmer. That's when I discovered the course I'm taking today, and it really made me excited. I took the university entrance exam twice without success. On the third attempt I faced a new challenge: I didn't have the money to pay for the application fee. To solve this problem I decided to sell phone cases with a nearby vendor and, after some conversations, he believed in me and bought the cases for the amount I needed to pay the fee. When I was finally accepted, the feeling was indescribable. It was a moment of great happiness and the confirmation that all the effort was worth it.",
      card_first_job_text: "After finishing several personal software projects and feeding my curiosity I felt ready to work. My first job as a back-end developer was a turning point. I felt butterflies seeing my code used in real HR systems. I learned that programming is, above all, listening to people and turning needs into solutions that make their lives easier.",
      card_intern_text: "I started my first internship. There I understood the weight of responsibility when dealing with systems used by thousands of people. It was a period of great technical growth with Linux and Docker, but also learning to take feedback with humility and full focus on the person on the other side of the screen.",
      card_currently_text: "I work as a freelance software developer, building and maintaining applications with PHP and JavaScript, developing new features, and integrating external services, mainly focused on payment solutions and subscription systems. I enjoy learning new things, exploring new technologies, and discovering how AI can be used to solve real-world problems."
    }
  }), []);

  const value: LanguageContextType = useMemo(() => ({
    lang,
    strings: translations[lang]
  }), [lang, translations]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <LanguageValuesWrapper>
        {children}
      </LanguageValuesWrapper>
    </Suspense>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}
