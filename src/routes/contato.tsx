import {createFileRoute} from '@tanstack/react-router';
import {Site} from '../components/Site';
export const Route=createFileRoute('/contato')({component:()=> <Site page="contato"/>});
