import {createFileRoute} from '@tanstack/react-router';
import {Site} from '../components/Site';
export const Route=createFileRoute('/')({component:()=> <Site page="inicio"/>});
