import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { Site } from './App';

export const render = () => renderToString(<StaticRouter location="/"><Site /></StaticRouter>);
