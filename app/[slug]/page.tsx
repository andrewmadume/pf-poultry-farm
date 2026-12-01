import FarmSite from '../site';
const names:Record<string,string>={about:'About Us',products:'Our Products',farming:'Poultry Farming',wholesale:'Wholesale Supply',gallery:'Gallery',quote:'Request a Quote',contact:'Contact Us',admin:'Administration'};
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return {title:(names[slug]||'Page not found')+' | PF Poultry Farm, Nyanga',description:'PF Poultry Farm in Nyanga, Zimbabwe. '+(names[slug]||'Poultry, eggs, hatching and day-old chicks')+'. Wholesale and retail enquiries welcome.',robots:slug==='admin'?{index:false,follow:false}:undefined};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return <FarmSite initialPath={'/'+slug}/>}
