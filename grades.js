const general = [
  { title: "Compromiso y convivencia", items: [
    "Asistencia regular a las clases",
    "Puntualidad",
    "Judogi completo, cuidado y cinturón correctamente atado",
    "Higiene personal y del judogi (incluye uñas limpias y cortas)",
    "Compañerismo, colaboración y espíritu de grupo",
    "Respeto, orden, disciplina y cumplimiento de las normas del dojo",
    "Participación y comportamiento en encuentros, talleres, eventos y actividades del club"
  ]}
];

const GOKYO_GROUPS = [
  { title: "Nage waza · 1.er grupo del Gokyō", items: ["De Ashi Barai", "Hiza Guruma", "Sasae Tsurikomi Ashi", "Uki Goshi", "O Goshi", "O Soto Gari", "O Uchi Gari", "Seoi Nage"] },
  { title: "Nage waza · 2.º grupo del Gokyō", items: ["Ko Soto Gari", "Ko Uchi Gari", "Koshi Guruma", "Tsuri Komi Goshi", "Okuri Ashi Barai", "Tai Otoshi", "Harai Goshi", "Uchi Mata"] },
  { title: "Nage waza · 3.er grupo del Gokyō", items: ["Ko Soto Gake", "Tsuri Goshi", "Yoko Otoshi", "Ashi Guruma", "Hane Goshi", "Harai Tsurikomi Ashi", "Tomoe Nage", "Kata Guruma"] },
  { title: "Nage waza · 4.º grupo del Gokyō", items: ["Sumi Gaeshi", "Tani Otoshi", "Hane Makikomi", "Sukui Nage", "Utsuri Goshi", "O Guruma", "Soto Makikomi", "Uki Otoshi"] },
  { title: "Nage waza · 5.º grupo del Gokyō", items: ["O Soto Guruma", "Uki Waza", "Yoko Wakare", "Yoko Guruma", "Ushiro Goshi", "Ura Nage", "Sumi Otoshi", "Yoko Gake"] }
];
const gokyoSections = count => GOKYO_GROUPS.slice(0, count);

const levels = {
  "Blanco Amarillo": {
    age: "6 años", duration: "6 meses con cinto blanco",
    sections: [
      { title: "Rei · saludos", items: ["Ritsu rei (saludo de pie)", "Za rei (saludo de rodillas)"] },
      { title: "Ukemi · caídas", items: ["Ushiro ukemi (hacia atrás)", "Mae ukemi (hacia adelante)", "Yoko ukemi (de costado)", "Zenpō-kaiten-ukemi (voltereta adelante)"] },
      { title: "Kumi kata", items: ["Agarres básicos (kumi kata)"] },
      { title: "Nage waza · proyecciones", items: ["Ō-soto-gari", "Ippon-seoi-nage"] },
      { title: "Osae-komi-waza · inmovilizaciones", items: ["Kesa-gatame", "Tate-shiho-gatame"] },
      { title: "Historia y vocabulario", items: ["Significado de Judo, fundador y país/ciudad de fundación", "Números y vocabulario: sensei, tatami, dojo, kiotsuke, hajime, mate, judoca y judogi"] }
    ]
  },
  "Amarillo": {
    age: "7 años", duration: "6 meses con cinto blanco-amarillo",
    sections: [
      { title: "Rei · saludos", items: ["Ritsu rei (saludo de pie)", "Za rei (saludo de rodillas)"] },
      { title: "Ukemi · caídas", items: ["Ushiro ukemi (hacia atrás)", "Mae ukemi (hacia adelante)", "Yoko ukemi (de costado)", "Zenpō-kaiten-ukemi"] },
      { title: "Kumi kata", items: ["Kumi kata", "Tokui-waza (técnica preferida)"] },
      { title: "Nage waza · proyecciones", items: ["Ō-soto-gari", "Ippon-seoi-nage", "Uki-goshi", "Ō-goshi"] },
      { title: "Osae-komi-waza · inmovilizaciones", items: ["Kesa-gatame", "Tate-shiho-gatame", "Yoko-shiho-gatame", "Kami-shiho-gatame", "Dar vuelta al compañero · forma 1", "Salir de Kesa-gatame · forma 1"] },
      { title: "Historia y vocabulario", items: ["Año de fundación y primera escuela", "Uke, tori, máximas del Judo y nombres de los cintos"] }
    ]
  },
  "Amarillo Naranja": {
    age: "8 años", duration: "1 año con cinto amarillo",
    sections: [
      { title: "Rei y Ukemi", items: ["Ritsu rei (saludo de pie)", "Za rei (saludo de rodillas)", "Ushiro ukemi (hacia atrás)", "Mae ukemi (hacia adelante)", "Yoko ukemi (de costado)", "Zenpō-kaiten-ukemi"] },
      ...gokyoSections(1),
      { title: "Aplicación de pie", items: ["1 Tokui-waza", "1 Renraku-waza", "1 Kaeshi-waza"] },
      { title: "Ne waza · suelo", items: ["Kesa-gatame", "Tate-shiho-gatame", "Yoko-shiho-gatame", "Kami-shiho-gatame", "Dar vuelta al compañero boca abajo · forma 1", "Dar vuelta al compañero boca abajo · forma 2", "Salir de Kesa-gatame · forma 1", "Salir de Tate-shiho-gatame · forma 1"] },
      { title: "Historia y vocabulario", items: ["Año de nacimiento de Jigoro Kano, año en que el Judo se declaró olímpico y año de fundación", "Sore-made", "Etapas del lance: Kuzushi, Tsukuri y Kake"] }
    ]
  },
  "Naranja": {
    age: "9 años", duration: "1 año con cinto amarillo-naranja",
    sections: [
      { title: "Rei y Ukemi", items: ["Ritsu rei (saludo de pie)", "Za rei (saludo de rodillas)", "Ushiro ukemi (hacia atrás)", "Mae ukemi (hacia adelante)", "Yoko ukemi (de costado)", "Zenpō-kaiten-ukemi en movimiento"] },
      ...gokyoSections(1),
      { title: "Nage waza · técnicas adicionales", items: ["Ko Uchi Gari", "Koshi Guruma", "Tai Otoshi", "Tsuri Komi Goshi"] },
      { title: "Aplicación de pie", items: ["1 Tokui-waza", "Renraku-waza · técnica 1", "Renraku-waza · técnica 2", "Kaeshi-waza · técnica 1", "Kaeshi-waza · técnica 2"] },
      { title: "Osae-komi-waza · inmovilizaciones", items: ["Kesa-gatame", "Tate-shiho-gatame", "Yoko-shiho-gatame", "Kami-shiho-gatame"] },
      { title: "Ne waza · suelo", items: ["Dar vuelta al compañero boca abajo · forma 1", "Dar vuelta al compañero boca abajo · forma 2", "Dar vuelta al compañero en la guardia · forma 1", "Dar vuelta al compañero en la guardia · forma 2", "Salir de Kesa-gatame · forma 1", "Salir de Tate-shiho-gatame · forma 1"] },
      { title: "Historia y vocabulario", items: ["Kuzushi (desequilibrios) en pareja", "Shintai (desplazamientos) en pareja"] }
    ]
  },
  "Naranja Verde": {
    age: "10 años", duration: "1 año con cinto naranja",
    sections: [
      { title: "Rei y Ukemi", items: ["Ritsu rei (saludo de pie)", "Za rei (saludo de rodillas)", "Ushiro ukemi (hacia atrás)", "Mae ukemi (hacia adelante)", "Yoko ukemi (de costado)", "Zenpō-kaiten-ukemi en movimiento"] },
      ...gokyoSections(2),
      { title: "Aplicación de pie", items: ["1 Tokui-waza", "Renraku-waza · técnica 1", "Renraku-waza · técnica 2", "Kaeshi-waza · técnica 1", "Kaeshi-waza · técnica 2"] },
      { title: "Osae-komi-waza · inmovilizaciones", items: ["Kesa-gatame", "Tate-shiho-gatame", "Yoko-shiho-gatame", "Kami-shiho-gatame", "Makura-kesa-gatame", "Kata-gatame", "Ushiro-kesa-gatame"] },
      { title: "Ne waza · suelo", items: ["Dar vuelta al compañero boca abajo · forma 1", "Dar vuelta al compañero boca abajo · forma 2", "Dar vuelta al compañero en la guardia · forma 1", "Dar vuelta al compañero en la guardia · forma 2", "Salir de Kesa-gatame · forma 1", "Salir de Tate-shiho-gatame · forma 1"] },
      { title: "Historia y vocabulario", items: ["Shisei (posturas)", "Uchikomi", "Randori", "Shiai"] }
    ]
  },
  "Verde": {
    age: "11 años", duration: "1 año con cinto naranja-verde",
    sections: [
      { title: "Rei y Ukemi", items: ["Ritsu rei (saludo de pie)", "Za rei (saludo de rodillas)", "Ushiro ukemi (hacia atrás)", "Mae ukemi (hacia adelante)", "Yoko ukemi (de costado)", "Zenpō-kaiten-ukemi en movimiento"] },
      ...gokyoSections(2),
      { title: "Nage waza · técnicas adicionales", items: ["Ko Soto Gake", "Tsuri Goshi", "Yoko Otoshi", "Tomoe Nage"] },
      { title: "Aplicación de pie", items: ["1 Tokui-waza", "Renraku-waza · técnica 1", "Renraku-waza · técnica 2", "Kaeshi-waza · técnica 1", "Kaeshi-waza · técnica 2"] },
      { title: "Osae-komi-waza · inmovilizaciones", items: ["Kesa-gatame", "Tate-shiho-gatame", "Yoko-shiho-gatame", "Kami-shiho-gatame", "Makura-kesa-gatame", "Kata-gatame", "Ushiro-kesa-gatame"] },
      { title: "Transición y Ne waza", items: ["1 transición de pie a suelo: Tokui-waza finalizando con una inmovilización", "Dar vuelta al compañero boca abajo · forma 1", "Dar vuelta al compañero boca abajo · forma 2", "Dar vuelta al compañero en la guardia · forma 1", "Dar vuelta al compañero en la guardia · forma 2", "Salir de Kesa-gatame · forma 1", "Salir de Tate-shiho-gatame · forma 1"] },
      { title: "Historia y vocabulario", items: ["Puntajes y reglamentos"] }
    ]
  },
  "Verde Azul": {
    age: "12 años", duration: "1 año con cinto verde",
    sections: [
      { title: "Rei y Ukemi", items: ["Ritsu rei (saludo de pie)", "Za rei (saludo de rodillas)", "Ushiro ukemi (hacia atrás)", "Mae ukemi (hacia adelante)", "Yoko ukemi (de costado)", "Zenpō-kaiten-ukemi en movimiento"] },
      ...gokyoSections(3),
      { title: "Aplicación de pie", items: ["1 Tokui-waza", "Renraku-waza · técnica 1", "Renraku-waza · técnica 2", "Kaeshi-waza · técnica 1", "Kaeshi-waza · técnica 2"] },
      { title: "Osae-komi-waza · inmovilizaciones", items: ["Kesa-gatame", "Tate-shiho-gatame", "Yoko-shiho-gatame", "Kami-shiho-gatame", "Makura-kesa-gatame", "Kata-gatame", "Ushiro-kesa-gatame"] },
      { title: "Ne waza · suelo", items: ["1 Kansetsu-waza", "1 Shime-waza", "Transición de pie a suelo · técnica 1 con Tokui-waza e inmovilización", "Transición de pie a suelo · técnica 2 con Tokui-waza e inmovilización", "Dar vuelta al compañero boca abajo · forma 1", "Dar vuelta al compañero boca abajo · forma 2", "Dar vuelta al compañero en la guardia · forma 1", "Dar vuelta al compañero en la guardia · forma 2", "Salir de Kesa-gatame · forma 1", "Salir de Tate-shiho-gatame · forma 1"] },
      { title: "Historia y vocabulario", items: ["Organización del Judo a nivel nacional e internacional"] }
    ]
  },
  "Azul": {
    age: "13 años", duration: "1 año con cinto verde-azul",
    sections: [
      { title: "Rei y Ukemi", items: ["Ritsu rei (saludo de pie)", "Za rei (saludo de rodillas)", "Ushiro ukemi (hacia atrás)", "Mae ukemi (hacia adelante)", "Yoko ukemi (de costado)", "Zenpō-kaiten-ukemi en movimiento"] },
      ...gokyoSections(4),
      { title: "Aplicación de pie", items: ["1 Tokui-waza", "Renraku-waza · técnica 1", "Renraku-waza · técnica 2", "Kaeshi-waza · técnica 1", "Kaeshi-waza · técnica 2"] },
      { title: "Osae-komi-waza · inmovilizaciones", items: ["Kesa-gatame", "Tate-shiho-gatame", "Yoko-shiho-gatame", "Kami-shiho-gatame", "Makura-kesa-gatame", "Kata-gatame", "Ushiro-kesa-gatame"] },
      { title: "Ne waza · suelo", items: ["Kansetsu-waza · técnica 1", "Kansetsu-waza · técnica 2", "Shime-waza · técnica 1", "Shime-waza · técnica 2", "Salida de Kansetsu-waza · técnica 1", "Salida de Kansetsu-waza · técnica 2", "Salida de Shime-waza · técnica 1", "Salida de Shime-waza · técnica 2", "Defensa y contraataque a entrada del compañero · forma 1 (finaliza en inmovilización)", "Defensa y contraataque a entrada del compañero · forma 2 (finaliza en inmovilización)", "Dar vuelta al compañero boca abajo · forma 1", "Dar vuelta al compañero boca abajo · forma 2", "Dar vuelta al compañero en la guardia · forma 1", "Dar vuelta al compañero en la guardia · forma 2", "Salir de Ne waza · forma 1", "Salir de Ne waza · forma 2"] },
      { title: "Historia y vocabulario", items: ["Objetivos del Randori y del Shiai"] }
    ]
  },
  "Marrón": {
    age: "14 años", duration: "1 año con cinto verde-azul",
    sections: [
      { title: "Rei y Ukemi", items: ["Ritsu rei (saludo de pie)", "Za rei (saludo de rodillas)", "Ushiro ukemi (hacia atrás)", "Mae ukemi (hacia adelante)", "Yoko ukemi (de costado)", "Zenpō-kaiten-ukemi en movimiento"] },
      ...gokyoSections(5),
      { title: "Aplicación de pie", items: ["1 Tokui-waza", "Renraku-waza · técnica 1", "Renraku-waza · técnica 2", "Kaeshi-waza · técnica 1", "Kaeshi-waza · técnica 2"] },
      { title: "Osae-komi-waza · inmovilizaciones", items: ["Kesa-gatame", "Tate-shiho-gatame", "Yoko-shiho-gatame", "Kami-shiho-gatame", "Makura-kesa-gatame", "Kata-gatame", "Ushiro-kesa-gatame"] },
      { title: "Ne waza · suelo", items: ["Kansetsu-waza · técnica 1", "Kansetsu-waza · técnica 2", "Kansetsu-waza · técnica 3", "Shime-waza · técnica 1", "Shime-waza · técnica 2", "Shime-waza · técnica 3", "Salida de Kansetsu-waza · demostración 1", "Salida de Kansetsu-waza · demostración 2", "Salida de Kansetsu-waza · demostración 3", "Salida de Kansetsu-waza · demostración 4", "Salida de Kansetsu-waza · demostración 5", "Salida de Kansetsu-waza · demostración 6", "Salida de Shime-waza · demostración 1", "Salida de Shime-waza · demostración 2", "Salida de Shime-waza · demostración 3", "Salida de Shime-waza · demostración 4", "Salida de Shime-waza · demostración 5", "Salida de Shime-waza · demostración 6", "Transición de pie a suelo · técnica 1 ante Tokui-waza del compañero: inmovilizar y realizar una salida", "Transición de pie a suelo · técnica 2 ante Tokui-waza del compañero: inmovilizar y realizar una salida", "Dar vuelta al compañero boca abajo · forma 1", "Dar vuelta al compañero boca abajo · forma 2", "Dar vuelta al compañero en la guardia · forma 1", "Dar vuelta al compañero en la guardia · forma 2", "Salir de Ne waza · forma 1", "Salir de Ne waza · forma 2"] },
      { title: "Nage no Kata", items: ["Nage no Kata · 1.er grupo", "Nage no Kata · 2.º grupo", "Nage no Kata · 3.er grupo"] },
      { title: "Historia y vocabulario", items: ["Historia y vocabulario del Judo"] }
    ]
  }
};

export const GENERAL_CRITERIA = general;
export const GRADES = Object.fromEntries(Object.entries(levels).map(([name, level]) => [name, {
  ...level,
  sections: [...level.sections, ...general]
}]));
export const RUBRIC = [
  "No lo hace, ni con ayuda, ni sabe el nombre.",
  "Lo hace con ayuda, no sabe el nombre.",
  "Lo hace correctamente, no sabe el nombre.",
  "Sabe el nombre y lo realiza correctamente."
];
