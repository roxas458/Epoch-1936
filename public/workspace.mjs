import {workspaceHeading} from './strategic-interface.mjs';
import {renderNational} from './national-ui.mjs';
import {renderGovernment} from './government-ui.mjs';
import {renderIndustry} from './industry-ui.mjs';
import {renderContent} from './content-ui.mjs';
import {renderScenario} from './scenario-ui.mjs';
import {renderMultiplayer} from './multiplayer-ui.mjs';
import {renderLiving} from './living-ui.mjs';
import {renderPolitics} from './politics-ui.mjs';
import {renderEconomy} from './economy-ui.mjs';
import {renderRegions} from './regions-ui.mjs';
import {renderDiplomacy} from './diplomacy-ui.mjs';
const panels=new Map([
['overview',(p,c)=>renderNational(p,c)],['politics',(p,c)=>renderGovernment(p,'politics',c)],['government',(p,c)=>renderGovernment(p,'government',c)],['industry',renderIndustry],['science',renderContent],['scenarios',renderScenario],['multiplayer',renderMultiplayer],['news',renderLiving],['elections',renderPolitics],...['economy','trade','society'].map(t=>[t,(p,c)=>renderEconomy(p,t,c)]),['regions',renderRegions],...['diplomacy','league'].map(t=>[t,(p,c)=>renderDiplomacy(p,t,c)])]);
export const workspaceTabs=()=>[...panels.keys()];
export function renderWorkspace(p,tab,context){const fn=panels.get(tab);if(!fn)throw Error('Неизвестная вкладка: '+tab);p.append(workspaceHeading(tab));const result=fn(p,context);for(const archive of p.querySelectorAll(':scope > .economic-archive'))p.append(archive);return result}
