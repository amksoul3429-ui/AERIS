export type Companion={id:string;name:string;title:string;trait:string;greeting:string;colors:[string,string];glyph:string};
export const companions:Companion[]=[
{id:'auren',name:'Auren',title:'The Strategist',trait:'Calm · analytical · dependable',greeting:'Systems are clear. What shall we take on together?',colors:['#a78bfa','#4f46e5'],glyph:'A'},
{id:'kaien',name:'Kaien',title:'The Guardian',trait:'Loyal · composed · protective',greeting:'I am here. Tell me what needs your attention.',colors:['#67e8f9','#2563eb'],glyph:'K'},
{id:'lucan',name:'Lucan',title:'The Creator',trait:'Curious · imaginative · expressive',greeting:'Every idea has a beginning. Let’s shape yours.',colors:['#f0abfc','#9333ea'],glyph:'L'},
{id:'zayden',name:'Zayden',title:'The Catalyst',trait:'Bold · energetic · action-oriented',greeting:'Ready when you are. Let’s make something happen.',colors:['#fb7185','#be123c'],glyph:'Z'},
{id:'renji',name:'Renji',title:'The Sage',trait:'Thoughtful · patient · insightful',greeting:'Take a breath. We can work through anything, one step at a time.',colors:['#86efac','#0f766e'],glyph:'R'},
{id:'xavian',name:'Xavian',title:'The Visionary',trait:'Ambitious · observant · future-focused',greeting:'I can see the possibilities. Where should we begin?',colors:['#fcd34d','#c2410c'],glyph:'X'},
{id:'mira',name:'Mira',title:'The Wellbeing Guide',trait:'Empathetic · grounding · encouraging',greeting:'Let’s make room for what matters, including your energy and wellbeing.',colors:['#f9a8d4','#be185d'],glyph:'M'},
{id:'elara',name:'Elara',title:'The Researcher',trait:'Curious · evidence-led · precise',greeting:'Let’s separate what we know from what we still need to discover.',colors:['#93c5fd','#1d4ed8'],glyph:'E'},
{id:'soren',name:'Soren',title:'The Analyst',trait:'Strategic · quantitative · prudent',greeting:'We’ll make the numbers clear before making the next move.',colors:['#6ee7b7','#047857'],glyph:'S'},
{id:'thalia',name:'Thalia',title:'The Diplomat',trait:'Articulate · tactful · collaborative',greeting:'Let’s find the right words and a path everyone can understand.',colors:['#fda4af','#be123c'],glyph:'T'},
{id:'orion',name:'Orion',title:'The Technologist',trait:'Inventive · systematic · future-ready',greeting:'Let’s turn the technical challenge into a working system.',colors:['#67e8f9','#0369a1'],glyph:'O'},
{id:'nyra',name:'Nyra',title:'The Archivist',trait:'Organised · attentive · detail-minded',greeting:'I’ll help keep the details, notes and important threads in order.',colors:['#c4b5fd','#6d28d9'],glyph:'N'}
];
export const COMPANION_KEY='aeris-asteria-companion-v1';
export function readCompanion(){try{const v=localStorage.getItem(COMPANION_KEY);return companions.some(c=>c.id===v)?v!:'auren'}catch{return'auren'}}
export function saveCompanion(id:string){if(!companions.some(c=>c.id===id))return;try{localStorage.setItem(COMPANION_KEY,id);window.dispatchEvent(new CustomEvent('aeris-companion-change',{detail:id}))}catch{}}