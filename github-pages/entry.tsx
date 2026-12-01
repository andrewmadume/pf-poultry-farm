import React from 'react';
import {hydrateRoot} from 'react-dom/client';
import FarmSite from '../app/site';
import {routePath} from '../app/runtime';
import '../app/globals.css';
hydrateRoot(document.getElementById('root')!,<FarmSite initialPath={routePath(location.pathname)}/>);
