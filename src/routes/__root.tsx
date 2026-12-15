import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRootRouteWithContext, HeadContent, Scripts, Outlet } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import {brand,matchingBrand} from '../lib/brand';
import css from '../styles.css?url';
export const Route=createRootRouteWithContext<{queryClient:QueryClient}>()({
head:()=>({meta:[{charSet:'utf-8'},{name:'viewport',content:'width=device-width, initial-scale=1'},{title:matchingBrand?brand.name+' | Estudo, Trabalho e Criatividade':'Papelaria'},{name:'robots',content:'noindex,nofollow'},{name:'description',content:matchingBrand?brand.hero.description:'Materiais para estudo, trabalho e criatividade.'}],links:[{rel:'stylesheet',href:css}]}),
shellComponent:({children}:{children:ReactNode})=><html lang="pt-BR"><head><HeadContent/></head><body>{children}<Scripts/></body></html>,
component:()=>{const {queryClient}=Route.useRouteContext();return <QueryClientProvider client={queryClient}><Outlet/></QueryClientProvider>;}
});