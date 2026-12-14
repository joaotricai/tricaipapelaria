import {createFileRoute} from '@tanstack/react-router';
import {Site} from '../components/Site';
export const Route=createFileRoute('/sobre')({component:()=> <Site page="sobre"/>});
