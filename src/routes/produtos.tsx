import {createFileRoute} from '@tanstack/react-router';
import {Site} from '../components/Site';
export const Route=createFileRoute('/produtos')({component:()=> <Site page="produtos"/>});
