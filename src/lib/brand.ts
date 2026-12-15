// Identidade por projeto. Não contém credenciais nem dados de acesso.
export const brand={
 name:'Papyrus Papelaria',shortName:'papyrus',descriptor:'PAPELARIA',initial:'p.',
 city:'Rio Claro',region:'SP',address:'Rua 8, 2129 — Santana, Rio Claro/SP',
 slug:'papyrus-rio-claro',demo:true,demoPhone:'5519999323790',logo:'',year:2027,
 colors:{ink:'#172b45',primary:'#304a89',paper:'#f8f5ee',accent:'#f6ba61',soft:'#d9e5d6'},
 hero:{eyebrow:'Papelaria em Rio Claro',title:'O papel das',accent:'grandes ideias.',description:'Do primeiro traço aos projetos do dia a dia. Materiais para estudar, organizar, trabalhar e criar — com um jeito mais simples de encontrar o que você precisa.'},
 reviews:[] as {name:string;text:string;stars:number}[],
 demoReviews:[
 {name:'Cliente ilustrativo 01',text:'Adorei a variedade de materiais para organizar minha rotina. A experiência de escolher pelo site ficou muito prática.',stars:5},
 {name:'Cliente ilustrativo 02',text:'Gostei de poder pesquisar os materiais antes de conversar com a papelaria.',stars:5},
 {name:'Cliente ilustrativo 03',text:'Uma apresentação bonita e fácil de navegar. Encontrei rapidamente o que precisava.',stars:5},
 {name:'Cliente ilustrativo 04',text:'O orçamento de materiais escolares ajudou a planejar melhor os gastos.',stars:5},
 {name:'Cliente ilustrativo 05',text:'Uma forma simples de organizar os materiais de estudo e trabalho.',stars:5}
 ],
 categories:[
 {title:'Estudo',description:'Cadernos, escrita e materiais para a rotina escolar.',icon:'study'},
 {title:'Trabalho',description:'Papéis, pastas e soluções para seu escritório.',icon:'work'},
 {title:'Criatividade',description:'Cores, materiais artísticos e novas possibilidades.',icon:'art'},
 {title:'Organização',description:'Acessórios para deixar a rotina mais prática.',icon:'organize'}
 ]
};
export const configuredSlug=import.meta.env.VITE_STORE_SLUG||brand.slug;
export const matchingBrand=configuredSlug===brand.slug;
