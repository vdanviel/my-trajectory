"use client";

import React, { createContext, useContext, useEffect, useMemo, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

type Lang = 'pt' | 'en';

interface LanguageContextType {
  lang: Lang;
  strings: { [key: string]: string };
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function LanguageValuesWrapper({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();
  const languageParam = searchParams.get('language');
  const initialLang: Lang = languageParam === 'en' ? 'en' : 'pt';
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    setLang(initialLang);
  }, [initialLang]);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  const translations = useMemo(() => ({
    pt: {
      title: "Minha trajetória!",
      introParagraph: "Bem-vindo à minha timeline! Este espaço é uma jornada visual pela minha história de vida. Aqui deixo os momentos marcantes, os desafios que enfrentei, as lições que aprendi e, acima de tudo, como superei cada obstáculo para chegar até aqui.",
      line_college: "O sonho da faculdade...",
      line_first_job: "Primeiro emprego...",
      line_internship: "Experiência como suporte técnico...",
      line_second_job: "Mais experiências...",
      line_now: "E agora...",
      card_senac_title: "Onde tudo começou",
      card_college_title: "O sonho da faculdade",
      card_first_job_title: "Primeiro emprego",
      card_intern_title: "Suporte técnico",
      card_second_job_title: "Evolução profissional",
      current_step: "Neste ano, eu sei qual é meu próximo passo!",
      card_second_job_text:"Na minha última experiência profissional, atuei como desenvolvedor Full Stack e referência técnica do time, desenvolvendo do zero o web service central da empresa em Node.js e integrando serviços da AWS. Também destravei a integração de um novo gateway de pagamentos, viabilizando sua entrada em produção e reduzindo em até 60% o tempo de processamento do checkout, que passou a processar cerca de R$ 60 mil mensais em assinaturas. Além disso, automatizei a conciliação de assinaturas, eliminando conferências manuais e reduzindo divergências financeiras. Foi uma experiência marcada por autonomia e participação direta na evolução tecnológica da empresa.",
      card_senac_text: "Meu interesse por tecnologia começou desde a infância, quando sempre tive contato com computadores e aparelhos eletrônicos. Na adolescência, comecei a montar e desmontar computadores, solucionar problemas e consertar equipamentos por curiosidade. Foi esse interesse que me levou a ingressar no curso Técnico em Informática do SENAC. Durante o módulo de programação, tive meu primeiro contato com o desenvolvimento de software e percebi que era aquilo que queria fazer da minha vida. A partir dali, descobri minha paixão pela programação e passei a estudar cada vez mais sobre tecnologia, dando início à minha jornada na área de engenharia de software.",
      card_college_text: "Depois do curso, percebi que queria seguir carreira como programador. Foi então que descobri o curso que faço hoje, e aquilo realmente me fez brilhar os meus olhos. Prestei o vestibular duas vezes, mas não consegui a aprovação. Na terceira tentativa, enfrentei um novo desafio: não tinha dinheiro para pagar a inscrição. Para resolver esse problema decidi vender capas de celular com um vendedor próximo de casa e, após algumas conversas, ele acreditou em mim e comprou as capas pelo valor necessário para que eu pudesse pagar o vestibular. Quando finalmente fui aprovado, a sensação foi indescritível. Foi um momento de muita felicidade e a confirmação de que todo esforço valeu a pena.",
      card_first_job_text: "Minha primeira experiência profissional como desenvolvedor back-end foi um divisor de águas na minha trajetória. Tive a oportunidade de participar do desenvolvimento de um aplicativo completo de RH, que centralizava funcionalidades como folha de pagamento, pagamentos via Pix e registro de ponto dos colaboradores. Foi uma experiência marcante ver soluções desenvolvidas por mim sendo utilizadas no dia a dia de empresas reais. Minha implementação de pagamentos via Pix passou a movimentar cerca de R$ 200 mil mensais em salários, atendendo mais de 1.300 trabalhadores, inclusive de grandes empresas como a Renault. ",
      card_intern_text: "Atuei como suporte técnico diretamente na melhoria de processos internos e nos sistemas em produção. Desenvolvi uma automação em JavaScript que reduziu em 50% o tempo de organização dos cadastros de usuários, criei um painel de atendimento com respostas rápidas que foi adotado como padrão pelo time e implementei a troca automática de perfis de clientes, eliminando um processo manual que podia levar cerca de uma hora. Foi uma experiência importante para meu crescimento técnico, especialmente trabalhando com Linux, Docker e entendendo o impacto que pequenas automações podem gerar no dia a dia de uma equipe.",
      toggle_language: "English",
      toggle_language_aria: "Switch language to English",
      drag_hint: "Clique ou arraste o card",
      next_card: "Próximo",
      previous_card: "Voltar",
      restart: "Ver de novo",
      progress_label: "Progresso",
      company_alt: "Logo da empresa",
      final_kicker: "Próximo capítulo",
      final_card_text: "Chegou a hora de descobrir o próximo passo dessa história."
    },
    en: {
      title: "My journey!",
      introParagraph: "Welcome to my timeline! This space is a visual journey through my life story. Here I share key moments, the challenges I faced, lessons learned, and how I overcame obstacles to get where I am today.",
      line_college: "The college dream...",
      line_first_job: "First job...",
      line_internship: "Technical support experience...",
      line_second_job: "More experiences...",
      line_now: "And now...",
      card_senac_title: "Where it all started",
      card_college_title: "The college dream",
      card_first_job_title: "First job",
      card_intern_title: "Technical support",
      card_second_job_title: "Professional growth",
      current_step: "This year, I know what my next step is!",
      card_second_job_text:"In my most recent professional role, I served as a Full Stack Developer and technical lead for the team, building the company’s core web service from the ground up using Node.js and integrating various AWS services. I also unblocked the integration of a new payment gateway, enabling its deployment to production and reducing checkout processing time by up to 60%; this system went on to handle approximately R$ 60,000 per month in subscriptions. Furthermore, I automated subscription reconciliation, eliminating the need for manual checks and reducing financial discrepancies. It was an experience defined by a high degree of autonomy and direct involvement in the company’s technological evolution.",
      card_senac_text: "My interest in technology began in childhood, as I was constantly exposed to computers and electronic devices. As a teenager, I started assembling and disassembling computers, troubleshooting issues, and repairing equipments. All out of curiosity. This interest led me to enroll in a technical course in IT at SENAC. During the programming module, I had my first encounter with software engineering and realized that this was what I wanted to do with my life. From that point on, I discovered a passion for programming and began to study technology more deeply, marking the start of my journey in the field of software engineering.",
      card_college_text: "After my studies, I realized I wanted to pursue a career as a programmer. That's when I discovered the course I'm taking today, and it really made me excited. I took the university entrance exam twice without success. On the third attempt I faced a new challenge: I didn't have the money to pay for the application fee. To solve this problem I decided to sell phone cases with a nearby vendor and, after some conversations, he believed in me and bought the cases for the amount I needed to pay the fee. When I was finally accepted, the feeling was indescribable. It was a moment of great happiness and the confirmation that all the effort was worth it.",
      card_first_job_text: "My first professional experience as a back-end developer was a turning point in my career. I had the opportunity to contribute to the development of a comprehensive HR application that centralized functions such as payroll, Pix-based payments, and employee time tracking. It was a significant experience to see solutions I had developed being used in the daily operations of real-world companies. My implementation of Pix-based payments facilitated the processing of approximately R$ 200,000 in monthly salaries, serving over 1,300 workers—including those at major companies like Renault.",
      card_intern_text: "I worked in a technical support role, focusing directly on improving internal processes and production systems. I developed an automation in JavaScript that reduced the time required to organize user records by 50%, created a support dashboard featuring quick-response templates—which the team subsequently adopted as a standard—and implemented an automated system for switching between customer profiles, eliminating a manual process that could take up to an hour. This experience was significant for my technical growth, particularly through my work with Linux and Docker, and by gaining an understanding of the impact that small-scale automations can have on a team's daily operations.",
      toggle_language: "Português",
      toggle_language_aria: "Mudar idioma para português",
      drag_hint: "Click or drag the card",
      next_card: "Next",
      previous_card: "Back",
      restart: "See again",
      progress_label: "Progress",
      company_alt: "Company logo",
      final_kicker: "Next chapter",
      final_card_text: "It is time to discover the next step in this story."
    }
  }), []);

  const value: LanguageContextType = useMemo(() => ({
    lang,
    strings: translations[lang],
    toggleLanguage: () => setLang((prev) => (prev === 'pt' ? 'en' : 'pt')),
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
