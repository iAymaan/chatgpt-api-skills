'use strict';
// Data is explicitly compressed on disk so static hosting never has to serve
// giant HTML documents. Also accept a server-decoded JSON response.
window.readKitArchive=async function readKitArchive(url){
 const response=await fetch(url);
 if(!response.ok)throw new Error('Data unavailable ('+response.status+')');
 const bytes=new Uint8Array(await response.arrayBuffer());
 let text;
 if(bytes[0]===0x1f&&bytes[1]===0x8b){
  if(typeof DecompressionStream!=='function')throw new Error('This browser does not support gzip data');
  text=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
 }else{text=new TextDecoder().decode(bytes);}
 return JSON.parse(text);
};
