/* EDIT THIS FILE to change text, skills, tools, services, projects and contact details. No other file needs touching. */
/* A project is one slot(...) line. Copy a line to add another. Add images: images:["assets/images/graphic-design/my-poster.jpg", ...] (first image is the cover). Videos: video:"assets/videos/x.mp4" or embed:"https://www.youtube.com/embed/ID". A slot with no images or video stays hidden from visitors until you add some. */
const slot=(title,o={})=>{const p={title,client:"",objective:"",role:"",tools:"",process:"",outcome:"",images:[],video:"",embed:"",...o};p.placeholder=!(p.images.length||p.video||p.embed);return p};
/* Google Drive helpers: share the file as "Anyone with the link", then use img("FILE_ID") in images:[...] or embed:vid("FILE_ID"). FILE_ID is the part of the link between /d/ and /view. */
const img=id=>"https://drive.google.com/thumbnail?id="+id+"&sz=w1600",vid=id=>"https://drive.google.com/file/d/"+id+"/preview",slides=id=>"https://docs.google.com/presentation/d/"+id+"/embed?start=false&loop=false&delayms=3000";
window.SITE={
name:"Aisha Isaacs",title:"Digital Marketing & Creative Professional",
motto:"Creativity with purpose. Strategy with direction.",
hero:{headline:"Your creative marketing professional",intro:"I'm a digital marketing graduate who designs the content, researches the audience and plans the campaign, so every post, poster and page has a reason to exist."},
about:{
paragraphs:["I'm Aisha, a Digital Marketing graduate with experience in marketing coordination, graphic design and digital content.","I combine creativity with strategy to help brands build their online presence, create engaging content and stay organised."],
offers:[
{t:"Digital Marketing",d:"Content strategy, social media and campaign planning."},
{t:"Graphic Design",d:"Branded visuals and promotional materials."},
{t:"SEO & Analytics",d:"Search optimisation, performance tracking and reporting."},
{t:"Marketing Coordination",d:"Newsletters, events, scheduling and administration."}],
journey:[
{t:"BCom Digital Marketing",o:"MANCOSA",d:"Coursework and examinations completed in 2026. Final transcript pending."},
{t:"Marketing & Administrative Coordinator",o:"InspHired",d:"Currently coordinating marketing activities, campaigns, newsletters and events."},
{t:"Freelance Designer & Digital Marketer",o:"MMG Scaffolding (2025 to present)",d:"Creating promotional designs and supporting digital marketing activities."},
{t:"Social Media Content Curator",o:"Naidoo Wellness (2026)",d:"Content research, social media curation, video editing and workshop promotions."}],
certs:["HubSpot SEO","Google Analytics","Google Ads Search","ALX Virtual Assistant"]},
skills:[
{group:"Creative and design",items:["Graphic Design","Visual Communication","Brand Identity Design","Social Media Graphics","Marketing Collateral","Layout and Composition","Content Creation","Motion Graphics","Short-Form Video Editing","Visual Storytelling","UI/UX Basics"]},
{group:"Digital marketing",items:["Social Media Management","Social Media Strategy","Content Planning","SEO","Keyword Research","Google Analytics","Google Search Ads","Meta Advertising","Digital Marketing Research","Audience Research","Marketing Coordination","Email Marketing","Campaign Reporting","HTML Basics (email and landing pages)"]},
{group:"Administration and coordination",items:["Digital Research","Calendar Management","Email Management","Scheduling","Data Capturing","Organisation and Documentation","Marketing Administration","Microsoft Office and Google Workspace","Event Coordination","Vendor Coordination","Executive Reporting"]}],
/* level: "hands-on" = practical experience, anything else = training / developing. Adjust to be accurate. logo: put a file in assets/logos/ and set e.g. "assets/logos/canva.svg"; until then a monogram shows. */
tools:[
{group:"Design",items:[{name:"Canva",level:"hands-on",logo:"assets/logos/canva.svg"},{name:"Adobe Express",level:"hands-on",logo:""},{name:"GIMP",level:"hands-on",logo:"assets/logos/gimp.svg"},{name:"Inkscape",level:"hands-on",logo:"assets/logos/inkscape.svg"}]},
{group:"Video and motion",items:[{name:"Adobe Premiere Pro",level:"developing",logo:"assets/logos/adobe-premiere-pro.svg"},{name:"DaVinci Resolve",level:"developing",logo:"assets/logos/davinci-resolve.svg"},{name:"CapCut",level:"hands-on",logo:""}]},
{group:"Marketing and analytics",items:[{name:"Buffer",level:"hands-on",logo:"assets/logos/buffer.svg"},{name:"Meta Business Suite",level:"hands-on",logo:"assets/logos/meta-business-suite.svg"},{name:"Google Analytics",level:"hands-on",logo:"assets/logos/google-analytics.svg"},{name:"Google Ads",level:"hands-on",logo:"assets/logos/google-ads.svg"},{name:"HubSpot",level:"hands-on",logo:"assets/logos/hubspot.svg"},{name:"Mailchimp",level:"hands-on",logo:"assets/logos/mailchimp.svg"},{name:"Constant Contact",level:"hands-on",logo:""}]},
{group:"Productivity",items:[{name:"Microsoft Excel",level:"hands-on",logo:"assets/logos/microsoft-excel.svg"},{name:"Microsoft 365",level:"hands-on",logo:"assets/logos/microsoft-365.svg"},{name:"Google Workspace",level:"hands-on",logo:"assets/logos/google-workspace.svg"},{name:"Trello",level:"hands-on",logo:"assets/logos/trello.svg"},{name:"Asana",level:"hands-on",logo:"assets/logos/asana.svg"},{name:"Slack",level:"hands-on",logo:"assets/logos/slack.svg"},{name:"Zoom",level:"hands-on",logo:"assets/logos/zoom.svg"},{name:"Sage / Pastel",level:"hands-on",logo:"assets/logos/sage-pastel.svg"}]}],
services:[
{name:"Social Media Management",text:"Planned, consistent posting and community upkeep that keeps your brand visible and on message."},
{name:"Graphic Design",text:"Posters, flyers, ads and social graphics that are clear, on brand and built for the platform."},
{name:"Brand Identity and Marketing Collateral",text:"Logos, colour and type systems, and the materials that make a business look like one business."},
{name:"Content Creation",text:"Visuals and copy shaped around what your audience actually responds to."},
{name:"Motion Graphics and Video Editing",text:"Short promos, reels and animated ads that earn attention in a crowded feed."},
{name:"Digital Marketing Support",text:"Practical help across channels so campaigns keep moving and nothing falls through."},
{name:"SEO Research and Optimisation",text:"Keyword research and on-page improvements that help the right people find you."},
{name:"Digital Marketing Research",text:"Competitor, platform and trend research that turns into clear next steps."},
{name:"Email Marketing Support",text:"Newsletter layouts and campaign emails that are easy to read and easy to act on."},
{name:"Marketing Coordination",text:"Schedules, files and follow-ups organised so your team can focus on the work."},
{name:"Campaign Planning and Creative Support",text:"Ideas, calendars and creative direction that tie a campaign's message to its goal."}],
portfolio:[
{id:"graphic-design",label:"Graphic Design",frame:"plain",intro:"Posters, social graphics, flyers and promotional designs.",projects:[slot("Graphic Design 1",{images:[img("1_CJn38nQ-JmHfANXzPsZVTlHEe5fv30h")]}),slot("Graphic Design 2",{images:[img("11VcLh887eDTwBytqAFDWpzdWVyzeyLZ5")]}),slot("Graphic Design 3",{images:[img("1Xa8Z2mQih9hqWDRYQr73sr4yKK8efVI-")]})]},
{id:"brand-identity",label:"Brand Identity",frame:"brand",intro:"Logos, colour, typography, guidelines and mockups, one presentation per brand.",projects:[slot("Brand Pack 1",{images:[img("1bgH9m6JvhU3hocmC72ClvZYHkbzu-U5o")]}),slot("Brand Pack 2",{images:[img("1vIDyo6SgfF5SzYWJJWxJDRazkkQEUABK")]})]},
{id:"motion-video",label:"Motion and Video",frame:"video",intro:"Motion graphics, promo videos, social videos, animated ads and edits.",projects:[slot("Motion Graphic 1",{embed:vid("1CrZwgUU3_y52jzE71_gO52lRcHJk9AHx")})]},
{id:"social-media",label:"Social Media",frame:"phone",intro:"Feeds, posts, reels, calendars and campaigns.",projects:[slot("Social Media 1",{device:"instagram-profile",client:"NaidooWellness"}),slot("Social Media 2",{device:"instagram-post"}),slot("Social Media 3",{device:"reel"}),slot("Social Media 4",{device:"facebook-post"}),slot("Social Media 5",{device:"linkedin-post"}),slot("Social Media 6",{device:"campaign"})]},
{id:"campaigns",label:"Campaigns",frame:"plain",intro:"Campaign planning and creative work, from idea to finished content.",projects:[slot("Campaign 1",{embed:slides("1P6iDpHYlLdsAVM49Rx83NkGOEFErQN_jjSl_ZuaZKPU")})]}],
contact:{email:"aishaisaacs33@gmail.com",phone:"0728218664",phoneIntl:"+27728218664",linkedin:"https://www.linkedin.com/in/aishaisaacs",formEndpoint:"",
cta:"Hiring, starting a project or just curious about my work? Send me a message and I'll reply as soon as I can."}};
