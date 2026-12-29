import {readFileSync,writeFileSync,cpSync,mkdirSync} from 'node:fs';
const domain = 'https://powerad-international.vercel.app';
const html = readFileSync('index.html','utf8');
const pages = {
 home:['Advertising and media in Abuja','PowerAD International brings together outdoor media, creative design and content production in Abuja and northern Nigeria.'],
 about:['About the agency','Meet our Abuja team and learn about the agency’s mission, regional reach and outdoor advertising experience.'],
 services:['Our services','Compare media, graphic design, print production, events and creative training services.'],
 media:['Media','Plan an outdoor campaign or a brand activation in Nigeria. Explore six outdoor media formats.'],
 designs:['Designs','Get a quote for a brand identity, campaign graphics or printed materials.'],
 'creative-hub':['Creative Hub','Enquire about creative collaboration, shared workspace, training and content production in Abuja.'],
 partnerships:['Delivery partnerships','Work with PowerAD on regional programmes or introduce your local delivery team.'],
 insights:['Insights','Practical guides for planning, designing and delivering advertising campaigns.'],
 'brief-guide':['Writing a campaign brief','Specify the audience, locations, dates and objectives of an outdoor campaign.'],
 'artwork-guide':['Preparing artwork for print','Check artwork specifications, legibility and approvals before print production.'],
 'format-guide':['Billboards or bus shelters?','Choose a placement based on viewing distance, time and the audience journey.'],
 work:['Our work','Explore selected PowerAD campaign credits and a gallery of illustrative AdVia creative concepts.'],
 products:['Products','Browse our outdoor advertising formats and meet the AdVia PowerAD marketplace.'],
 platforms:['Outdoor advertising formats','Compare six advertising formats from billboard sites to transit and signage.'],
 advia:['AdVia PowerAD','Watch the marketplace demo and explore options for advertisers and media owners.'],
 contact:['Contact us','Reach PowerAD in Wuse II, Abuja, or prepare an enquiry for the team.'],
 privacy:['Website privacy','Learn how the website handles campaign drafts and reel preferences.']
};
mkdirSync('dist',{recursive:true});
for(const file of ['assets','styles.css','site.js','reel.js']) cpSync(file,'dist/'+file,{recursive:true});
const urls=[];
for(const [key,[title,desc]] of Object.entries(pages)){
 const path=key==='home'?'':key;
 const url=domain+'/'+path;
 urls.push(url);
 const meta='<title>'+title+' | PowerAD International</title><meta name="description" content="'+desc+'"><link rel="canonical" href="'+url+'"><meta property="og:title" content="'+title+' | PowerAD International"><meta property="og:description" content="'+desc+'"><meta property="og:image" content="'+domain+'/assets/gateway.jpg"><meta property="og:url" content="'+url+'">';
 const doc=html.replace(/<meta name="description".*?>/,'').replace(/<title>.*?<\/title>/,meta).replaceAll('href="#','href="/').replaceAll('href="/home"','href="/"').replaceAll('src="assets/','src="/assets/');
 writeFileSync('dist/'+(path||'index')+'.html',doc);
}
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+domain+'/sitemap.xml\n');
writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+u+'</loc></url>').join('')+'</urlset>');
