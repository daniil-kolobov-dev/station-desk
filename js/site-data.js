import station from '../station.json' with {type:'json'};
export {station};
export const getFacts=()=>structuredClone(station);
export const typical=({shift})=>{const s=station.shifts.find(x=>x.shift===shift);return s?{...structuredClone(s),label:station.label,region:station.region,sample:station.sample,updated:station.updated}:{ok:false,reason:'No data for that shift.'};};
const schema=(properties,required=Object.keys(properties))=>({type:'object',properties,required,additionalProperties:false});
export const shiftSchema={type:'string',enum:station.shifts.map(s=>s.shift)};
export function registerReads(registry,bridge=false){for(const [name,description,inputSchema,execute] of [
 ['get_station_facts','Read public station identity, dated tips, coverage and sample status.',schema({}),getFacts],
 ['typical_block','Read typical route mileage quartiles, overrun, report count and date for a shift; preserve the sample label.',schema({shift:shiftSchema}),typical],
])registry.register({name,description,inputSchema,execute,effect:'read',...(bridge?{availability:'bridge',callerOrigins:['*']}:{} )});}
