import sharp from 'sharp';
import fs from 'node:fs/promises';
const dest='public/media';
await fs.rm(dest,{recursive:true,force:true});
await fs.mkdir(dest,{recursive:true});
for(const key of ['rain','niche','skylight','bench','corner','sprays','mosaic','hooks','graphite']){
 const src='originals/'+key+'.jpg';
 for(const width of [480,960,1600]){
  await sharp(src).rotate().resize({width,withoutEnlargement:true}).webp({quality:width===1600?88:81}).toFile(dest+'/'+key+'-'+width+'.webp');
  await sharp(src).rotate().resize({width,withoutEnlargement:true}).avif({quality:width===1600?66:55,effort:3}).toFile(dest+'/'+key+'-'+width+'.avif');
 }
}
await sharp('originals/logo.png').trim({threshold:12}).resize(340).webp({lossless:true}).toFile(dest+'/logo.webp');
await sharp('originals/logo.png').extract({left:330,top:260,width:1340,height:930}).resize(96,96,{fit:'contain',background:'white'}).png().toFile(dest+'/icon.png');
