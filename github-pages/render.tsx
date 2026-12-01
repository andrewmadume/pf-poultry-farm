import React from 'react';
import {renderToString} from 'react-dom/server';
import FarmSite from '../app/site';
export function render(path:string){return renderToString(<FarmSite initialPath={path}/>);}
