const SNAPSHOT = "2026-09-29";
const VENUES = [
{
  "id": "riverside",
  "name": "Riverside Theatres",
  "area": "Parramatta",
  "region": "西区",
  "address": "Corner Church & Market Streets, Parramatta NSW",
  "url": "https://riversideparramatta.com.au/your-visit/getting-to-riverside-theatres/",
  "programme": "https://riversideparramatta.com.au/",
  "note": "原址与 PHIVE 是不同场馆；请按剧目实际地址前往。官网仍公布原址演出，重建安排以官网为准。"
},
{
  "id": "phive",
  "name": "PHIVE — Riverside Live at PHIVE",
  "area": "Parramatta",
  "region": "西区",
  "address": "5 Parramatta Square, Parramatta NSW",
  "url": "https://riversideparramatta.com.au/your-visit/getting-to-live-at-phive/",
  "programme": "https://riversideparramatta.com.au/",
  "note": "PHIVE 内的黑匣子剧场，承接 Riverside Live at PHIVE 节目；不是 Riverside 原址。"
},
{
  "id": "coliseum",
  "name": "Coliseum Theatre",
  "area": "Rooty Hill",
  "region": "西区",
  "address": "33 Railway Street, Rooty Hill NSW 2766",
  "url": "https://coliseumtheatre.com.au/",
  "programme": "https://coliseumtheatre.com.au/whats-on/",
  "note": "West HQ 内的大型剧场，涵盖巡演音乐剧、舞蹈及家庭制作。"
},
{
  "id": "kxt",
  "name": "KXT on Broadway",
  "area": "Ultimo",
  "region": "市区与东区",
  "address": "181 Broadway, Ultimo NSW",
  "url": "https://www.kingsxtheatre.com/",
  "programme": "https://www.kingsxtheatre.com/",
  "note": "bAKEHOUSE 的独立剧场；主舞台与 KXT Underground 节目须按具体演出区分。"
},
  {
    "id": "lyric",
    "name": "Sydney Lyric",
    "area": "Pyrmont",
    "region": "市区与东区",
    "address": "55 Pirrama Road, Pyrmont NSW",
    "url": "https://www.sydneylyric.com.au/visit/getting-here",
    "programme": "https://www.sydneylyric.com.au/",
    "note": "主要音乐剧及大型巡演场馆。已录入部分节目，完整排期见官方节目。"
  },
  {
    "id": "capitol",
    "name": "Capitol Theatre",
    "area": "Haymarket",
    "region": "市区与东区",
    "address": "13 Campbell Street, Haymarket NSW",
    "url": "https://www.capitoltheatre.com.au/visit/getting-here",
    "programme": "https://www.capitoltheatre.com.au/",
    "note": "大型音乐剧、芭蕾及巡演场馆。已录入部分节目，完整排期见官方节目。"
  },
  {
    "id": "hayes",
    "name": "Hayes Theatre",
    "area": "Elizabeth Bay",
    "region": "市区与东区",
    "address": "19 Greenknowe Avenue, Elizabeth Bay NSW 2011",
    "url": "https://hayestheatre.com.au/getting-here/",
    "programme": "https://hayestheatre.com.au/",
    "note": "音乐剧与 cabaret；每部制作独立核对售票入口。"
  },
  {
    "id": "belvoir",
    "name": "Belvoir St Theatre",
    "area": "Surry Hills",
    "region": "市区与东区",
    "address": "25 Belvoir Street, Surry Hills NSW 2010",
    "url": "https://belvoir.com.au/",
    "programme": "https://belvoir.com.au/",
    "note": "包含 Upstairs 和 Downstairs 两个演出空间；Griffin 的部分制作也在这里演出。"
  },
  {
    "id": "ensemble",
    "name": "Ensemble Theatre",
    "area": "Kirribilli",
    "region": "北岸",
    "address": "78 McDougall Street, Kirribilli NSW 2061",
    "url": "https://www.ensemble.com.au/about/",
    "programme": "https://www.ensemble.com.au/",
    "note": "以话剧为主，演出页面提供单场日历。"
  },
  {
    "id": "neilson",
    "name": "Neilson Studio",
    "area": "Dawes Point",
    "region": "市区与东区",
    "address": "Wharf 4/5, 15 Hickson Road, Dawes Point NSW 2000",
    "url": "https://www.sydneydancecompany.com/performance/sydney-fringe-festival/",
    "programme": "https://www.sydneydancecompany.com/",
    "note": "Sydney Dance Company 的演出空间，与 Bell Shakespeare 的 Neilson Nutshell 是不同场馆。"
  },
  {
    "id": "opera",
    "name": "Sydney Opera House",
    "area": "Bennelong Point",
    "region": "市区与东区",
    "address": "Bennelong Point, Sydney NSW 2000",
    "url": "https://www.sydneyoperahouse.com/",
    "programme": "https://www.sydneyoperahouse.com/whats-on",
    "note": "多厅场馆，具体演出厅以每场节目为准。"
  },
  {
    "id": "concourse",
    "name": "The Concourse",
    "area": "Chatswood",
    "region": "北岸",
    "address": "409 Victoria Avenue, Chatswood NSW 2067",
    "url": "https://www.theconcourse.com.au/visit/",
    "programme": "https://www.theconcourse.com.au/",
    "note": "主舞台与 The Lounge 分开标注；社区剧团是重要节目来源。"
  },
  {
    "id": "royal",
    "name": "Theatre Royal Sydney",
    "area": "Sydney CBD",
    "region": "市区与东区",
    "address": "108 King Street, Sydney NSW 2000",
    "url": "https://theatreroyalsydney.com/",
    "programme": "https://theatreroyalsydney.com/",
    "note": "音乐剧、话剧及巡演；从剧院官方节目页进入授权售票。"
  },
  {
    "id": "recital",
    "name": "City Recital Hall",
    "area": "Sydney CBD",
    "region": "市区与东区",
    "address": "2 Angel Place, Sydney NSW 2000",
    "url": "https://www.cityrecitalhall.com/",
    "programme": "https://www.cityrecitalhall.com/",
    "note": "除音乐会外，也关注 Pinchgut Opera 等歌剧制作。"
  },
  {
    "id": "newtheatre",
    "name": "New Theatre",
    "area": "Newtown",
    "region": "内西区",
    "address": "542 King Street, Newtown NSW",
    "url": "https://newtheatre.org.au/map-and-transport/",
    "programme": "https://newtheatre.org.au/",
    "note": "Newtown 的独立剧场；逐部核对票价与场次。"
  },
  {
    "id": "carriageworks",
    "name": "Carriageworks",
    "area": "Eveleigh",
    "region": "内南区",
    "address": "245 Wilson Street, Eveleigh NSW",
    "url": "https://carriageworks.com.au/visit/",
    "programme": "https://carriageworks.com.au/",
    "note": "多空间艺术场馆；请按演出详情确认具体厅名。"
  },
  {
    "id": "state",
    "name": "State Theatre",
    "area": "Sydney CBD",
    "region": "市区与东区",
    "address": "49 Market Street, Sydney NSW 2000",
    "url": "https://www.statetheatre.com.au/",
    "programme": "https://www.statetheatre.com.au/show-calendar/",
    "note": "1929 年开业的音乐剧、话剧、舞蹈与喜剧场馆；官方授权 Ticketmaster 售票。"
  },
  {
    "id": "roslynpacker",
    "name": "Roslyn Packer Theatre",
    "area": "Walsh Bay",
    "region": "市区与东区",
    "address": "22 Hickson Road, Walsh Bay NSW 2000",
    "url": "https://www.sydneytheatre.com.au/your-visit/roslyn-packer-theatre",
    "programme": "https://www.sydneytheatre.com.au/whats-on/venues/roslyn-packer-theatre",
    "note": "悉尼剧院公司（STC）最大的场馆，896 座；除自身季目外也承接舞蹈、喜剧与巡演。"
  },
  {
    "id": "foundry",
    "name": "Foundry Theatre",
    "area": "Pyrmont",
    "region": "市区与东区",
    "address": "55 Pirrama Road, Pyrmont NSW 2009",
    "url": "https://www.foundrytheatre.com.au/",
    "programme": "https://www.foundrytheatre.com.au/",
    "note": "位于 Sydney Lyric 内的小剧场；音乐剧、话剧、喜剧与现场音乐。"
  },
  {
    "id": "teatro",
    "name": "Teatro at the Italian Forum",
    "area": "Leichhardt",
    "region": "内西区",
    "address": "Shop 30A/23 Norton Street, Leichhardt NSW 2040",
    "url": "https://teatroitalianforum.com.au/",
    "programme": "https://teatroitalianforum.com.au/whats-on",
    "note": "莱卡特 300 座专业音乐剧场，2025 年启用，是内西区音乐剧的新据点。"
  },
  {
    "id": "factory",
    "name": "Factory Theatre",
    "area": "Marrickville",
    "region": "内西区",
    "address": "105 Victoria Road, Marrickville NSW 2204",
    "url": "https://www.factorytheatre.com.au/",
    "programme": "https://www.factorytheatre.com.au/event",
    "note": "内西区多功能演出场馆，含多个空间；音乐剧、喜剧、歌舞与现场音乐。"
  },
  {
    "id": "comedystore",
    "name": "The Comedy Store",
    "area": "Moore Park",
    "region": "市区与东区",
    "address": "Building 207/122 Lang Road, The Entertainment Quarter, Moore Park NSW 2021",
    "url": "https://www.comedystore.com.au/",
    "programme": "https://www.comedystore.com.au/",
    "note": "1981 年开办的单口喜剧俱乐部，位于 Entertainment Quarter。"
  },
  {
    "id": "qtopia",
    "name": "Qtopia Sydney",
    "area": "Darlinghurst",
    "region": "市区与东区",
    "address": "301 Forbes Street, Darlinghurst NSW 2010",
    "url": "https://qtopiasydney.com.au/",
    "programme": "https://qtopiasydney.com.au/",
    "note": "酷儿历史与文化中心，内设 The Substation 等表演空间。"
  },
  {
    "id": "darlingquarter",
    "name": "Darling Quarter Theatre",
    "area": "Sydney CBD",
    "region": "市区与东区",
    "address": "Shop 3/1-25 Harbour Street, Sydney NSW 2000",
    "url": "https://www.darlingquartertheatre.com.au/",
    "programme": "https://www.darlingquartertheatre.com.au/",
    "note": "达令港区的剧场，常演喜剧、卡巴莱、音乐与亲子演出。"
  },
  {
    "id": "fools",
    "name": "Fool's Paradise (Entertainment Quarter)",
    "area": "Moore Park",
    "region": "市区与东区",
    "address": "Entertainment Quarter, 122 Lang Road, Moore Park NSW 2021",
    "url": "https://www.entertainmentquarter.com.au/",
    "programme": "https://sydneyfringe.com/fools-paradise",
    "note": "Sydney Fringe 的杂技与卡巴莱主场地，含 The Virago 与 The Bunker 两个空间。"
  },
  {
    "id": "newtownhotel",
    "name": "Newtown Hotel",
    "area": "Newtown",
    "region": "内西区",
    "address": "174 King Street, Newtown NSW 2042",
    "url": "https://newtownhotel.com.au/",
    "programme": "https://newtownhotel.com.au/",
    "note": "1887 年营业至今的酒吧，楼上与地下空间常演喜剧与歌舞。"
  },
  {
    "id": "chippo",
    "name": "The Chippo Hotel",
    "area": "Chippendale",
    "region": "内南区",
    "address": "87-91 Abercrombie Street, Chippendale NSW 2008",
    "url": "https://www.thechippohotel.com.au/",
    "programme": "https://www.thechippohotel.com.au/",
    "note": "Chippendale 的现场音乐与喜剧酒吧。"
  },
  {
    "id": "fringeontherocks",
    "name": "Fringe on The Rocks",
    "area": "The Rocks",
    "region": "市区与东区",
    "address": "6-8 Atherden Street, The Rocks NSW 2000",
    "url": "https://sydneyfringe.com/",
    "programme": "https://sydneyfringe.com/whats-on/",
    "note": "Sydney Fringe 在岩石区的旗舰场地，含多个楼层空间（另有 47 George Street）。"
  },
  {
    "id": "erskineville",
    "name": "Erskineville Town Hall",
    "area": "Erskineville",
    "region": "内西区",
    "address": "104 Erskineville Road, Erskineville NSW 2043",
    "url": "https://www.cityofsydney.nsw.gov.au/landmarks/erskineville-town-hall",
    "programme": "https://sydneyfringe.com/emerging-artist-share-house/",
    "note": "悉尼市议会市政厅；Fringe 期间作为新兴艺术家共享空间，含 The Spare Room、The Living Room 等房间。"
  },
  {
    "id": "marrickville",
    "name": "Marrickville Town Hall",
    "area": "Marrickville",
    "region": "内西区",
    "address": "303 Marrickville Road, Marrickville NSW 2204",
    "url": "https://www.innerwest.nsw.gov.au/town-halls-100-people/marrickville-town-hall",
    "programme": "https://sydneyfringe.com/",
    "note": "内西区议会市政厅；Fringe 的卡巴莱主场地，含 The Chambers 与 The Safe Room。"
  },
  {
    "id": "improv",
    "name": "Improv Theatre Sydney",
    "area": "Alexandria",
    "region": "内南区",
    "address": "44-54 Botany Road, Alexandria NSW 2015",
    "url": "https://improvtheatresydney.com.au/",
    "programme": "https://improvtheatresydney.com.au/",
    "note": "悉尼第一座专门即兴剧场，2014 年起运营。"
  },
  {
    "id": "eternity",
    "name": "Eternity Playhouse",
    "area": "Darlinghurst",
    "region": "市区与东区",
    "address": "39 Burton Street, Darlinghurst NSW 2010",
    "url": "https://www.cityofsydney.nsw.gov.au/hireable-indoor-spaces/eternity-playhouse",
    "programme": "https://sydneyfringe.com/",
    "note": "由 1884 年浸信会教堂改建的剧场；Fringe 期间作为 Off Broadway Hub。"
  },
  {
    "id": "barrelbelow",
    "name": "Barrel Below",
    "area": "Sydney CBD",
    "region": "市区与东区",
    "address": "115 Clarence Street, Sydney NSW 2000",
    "url": "https://sydneyfringe.com/",
    "programme": "https://tickets.sydneyfringe.com/Venues",
    "note": "Clarence Street 的地下演出空间；Fringe 期间作为 Multicultural Comedy Hub。"
  },
  {
    "id": "pact",
    "name": "PACT Centre for Emerging Artists",
    "area": "Erskineville",
    "region": "内西区",
    "address": "107 Railway Parade, Erskineville NSW 2043",
    "url": "https://www.pact.net.au/",
    "programme": "https://www.pact.net.au/",
    "note": "澳大利亚最早的新兴艺术家中心，含剧场与画廊空间。"
  },
  {
    "id": "potterylane",
    "name": "Pottery Lane Performance Space",
    "area": "Lane Cove",
    "region": "北岸",
    "address": "1 Pottery Lane, Lane Cove NSW 2066",
    "url": "https://www.lanecove.nsw.gov.au/Services/Facilities-for-Hire/Indoor-Venue-Hire/Lane-Cove-Community-Hub-Pottery-Lane-Performance-Space",
    "programme": "https://sydneyfringe.com/lane-cove-festival/",
    "note": "Lane Cove 市议会的演出空间，Fringe 期间举办 Lane Cove Festival。"
  },
  {
    "id": "pyt",
    "name": "PYT Fairfield",
    "area": "Fairfield",
    "region": "西区",
    "address": "Fairfield School of Arts, 19 Harris Street, Fairfield NSW 2165",
    "url": "https://pyt.com.au/",
    "programme": "https://pyt.com.au/",
    "note": "西悉尼的青年剧团与 Fairfield School of Arts 剧场。"
  },
  {
    "id": "studioone",
    "name": "Studio One (UNSW)",
    "area": "Kensington",
    "region": "市区与东区",
    "address": "Gate 2, High Street, Kensington NSW 2033",
    "url": "https://www.unsw.edu.au/arts-design-architecture/our-schools/arts-media/engage-with-us/esme-timbery-creative-practice-lab/venues-hires",
    "programme": "https://sydneyfringe.com/the-lab-unsw/",
    "note": "新南威尔士大学艺术与媒体学院的实验剧场；Fringe 期间作为 The Lab。"
  },
  {
    "id": "sydneyevent",
    "name": "Sydney Event Centre",
    "area": "Pyrmont",
    "region": "市区与东区",
    "address": "80 Pyrmont Street, Pyrmont NSW 2009",
    "url": "https://www.eventcentresydney.com.au/",
    "programme": "https://www.eventcentresydney.com.au/",
    "note": "Foundation Theatres 运营的商业演出场馆，位于 The Star Sydney。"
  },
  {
    "id": "shepherd21",
    "name": "21 Shepherd",
    "area": "Marrickville",
    "region": "内西区",
    "address": "21 Shepherd Street, Marrickville NSW 2204",
    "url": "https://livingroomtheatre.org/",
    "programme": "https://livingroomtheatre.org/",
    "note": "Livingroom Theatre 的独立演出空间，面向音乐、舞蹈与剧场。"
  },
  {
    "id": "chippen",
    "name": "Chippen St Theatre",
    "area": "Chippendale",
    "region": "内南区",
    "address": "Level 1, 45 Chippen Street, Chippendale NSW 2008",
    "url": "https://www.sydneyeisteddfod.com.au/",
    "programme": "https://www.sydneyeisteddfod.com.au/",
    "note": "悉尼 Eisteddfod 的剧场，靠近 Central 与 Redfern 车站。"
  },
  {
    "id": "drillhall",
    "name": "The Drill Hall",
    "area": "Darlinghurst",
    "region": "市区与东区",
    "address": "1C New Beach Road, Darlinghurst NSW 2011",
    "url": "https://criticalpath.org.au/",
    "programme": "https://criticalpath.org.au/",
    "note": "Woollahra 市议会所有、Critical Path 租赁的舞蹈研究场馆。"
  },
  {
    "id": "escac",
    "name": "East Sydney Community and Arts Centre",
    "area": "Darlinghurst",
    "region": "市区与东区",
    "address": "34-40 Burton Street, Darlinghurst NSW 2010",
    "url": "https://www.cityofsydney.nsw.gov.au/hireable-indoor-spaces/lower-hall-east-sydney-community-and-arts-centre",
    "programme": "https://brandx.org.au/about/our-venues/east-sydney-community-and-arts-centre-escac/",
    "note": "原 Heffron Hall，由 Brand X 与悉尼市议会运营的两层艺术空间。"
  },
  {
    "id": "flightpath",
    "name": "Flight Path Theatre",
    "area": "Marrickville",
    "region": "内西区",
    "address": "9b/142 Addison Road, Marrickville NSW 2204",
    "url": "https://www.flightpaththeatre.org/",
    "programme": "https://www.flightpaththeatre.org/",
    "note": "位于 Addison Road 社区中心的剧场，前身为旧教学楼。"
  },
  {
    "id": "pridecentre",
    "name": "Inner West Pride Centre",
    "area": "Newtown",
    "region": "内西区",
    "address": "1A Bedford Street, Newtown NSW 2042",
    "url": "https://www.innerwest.nsw.gov.au/lgbtq/inner-west-pride-centre",
    "programme": "https://www.innerwest.nsw.gov.au/lgbtq/inner-west-pride-centre",
    "note": "由 Newtown 市政厅改建的 LGBTQIA+ 中心，设有 Pride Hall。"
  },
  {
    "id": "low302",
    "name": "Low 302",
    "area": "Darlinghurst",
    "region": "市区与东区",
    "address": "302 Crown Street, Darlinghurst NSW 2010",
    "url": "https://low302.com.au/",
    "programme": "https://low302.com.au/",
    "note": "Crown Street 上的小型现场演出酒吧，常演卡巴莱与喜剧。"
  },
  {
    "id": "seandollys",
    "name": "Sean & Dolly's",
    "area": "Woolloomooloo",
    "region": "市区与东区",
    "address": "Basement, 220 William Street, Woolloomooloo NSW 2011",
    "url": "https://seananddollys.com/",
    "programme": "https://seananddollys.com/",
    "note": "William Street 地下层的钢琴酒吧，主打卡巴莱。"
  },
  {
    "id": "zenith",
    "name": "Zenith Theatre",
    "area": "Chatswood",
    "region": "北岸",
    "address": "Cnr McIntosh Street & Railway Street, Chatswood NSW 2067",
    "url": "https://www.zeniththeatre.com.au/",
    "programme": "https://www.zeniththeatre.com.au/",
    "note": "Willoughby 市议会运营的剧院与会议中心，位于 Chatswood。"
  },
  {
    "id": "actorspulse",
    "name": "The Actors Pulse Playhouse",
    "area": "Redfern",
    "region": "内南区",
    "address": "103 Regent Street, Redfern NSW 2016",
    "url": "https://www.theactorspulse.com.au/",
    "programme": "https://www.theactorspulse.com.au/",
    "note": "表演学校的 45 座剧场，楼上即 The Actors Pulse 工作室。"
  },
  {
    "id": "greektheatre",
    "name": "The Greek Theatre at Addi Road",
    "area": "Marrickville",
    "region": "内西区",
    "address": "Addison Road Community Centre, 142 Addison Road, Marrickville NSW 2204",
    "url": "https://www.hellenicarttheatre.com/",
    "programme": "https://sydneyfringe.com/",
    "note": "Addison Road 社区中心内由历史建筑改建的剧场，Hellenic Art Theatre 驻地。"
  },
  {
    "id": "oldfitz",
    "name": "Old Fitz Theatre",
    "area": "Woolloomooloo",
    "region": "市区与东区",
    "address": "129 Dowling Street, Woolloomooloo NSW 2011",
    "url": "https://www.oldfitztheatre.com.au/",
    "programme": "https://www.oldfitztheatre.com.au/",
    "note": "Old Fitzroy 酒店内的酒吧剧场，悉尼独立戏剧的重要据点。"
  },
  {
    "id": "pbc",
    "name": "Petersham Bowling Club",
    "area": "Petersham",
    "region": "内西区",
    "address": "77 Brighton Street, Petersham NSW 2049",
    "url": "https://www.thepbc.org.au/",
    "programme": "https://www.thepbc.org.au/",
    "note": "社区所有的保龄球俱乐部，常设现场音乐与小型演出。"
  },
  {
    "id": "flowstudios",
    "name": "Flow Studios",
    "area": "Camperdown",
    "region": "内西区",
    "address": "57 Denison Street, Camperdown NSW 2050",
    "url": "https://sydneyfringe.com/",
    "programme": "https://sydneyfringe.com/",
    "note": "Camperdown 的小型剧场与工作室空间。"
  },
  {
    "id": "nautistudios",
    "name": "Nauti Studios",
    "area": "Forest Lodge",
    "region": "内西区",
    "address": "189B St Johns Road, Forest Lodge NSW 2037",
    "url": "https://nautistudios.com.au/",
    "programme": "https://nautistudios.com.au/",
    "note": "工业仓库改建的创意工作室群，设有多个活动空间。"
  },
  {
    "id": "vaucluse",
    "name": "Vaucluse House",
    "area": "Vaucluse",
    "region": "市区与东区",
    "address": "69A Wentworth Road, Vaucluse NSW 2030",
    "url": "https://mhnsw.au/visit-us/vaucluse-house/",
    "programme": "https://mhnsw.au/visit-us/vaucluse-house/",
    "note": "新州历史博物馆管理的 19 世纪宅邸，园内偶尔举办演出。"
  },
  {
    "id": "woollahralibrary",
    "name": "Woollahra Library at Double Bay",
    "area": "Double Bay",
    "region": "市区与东区",
    "address": "Level 1, 451 New South Head Road, Double Bay NSW 2028",
    "url": "https://www.woollahra.nsw.gov.au/Library/Visit-Us/Double-Bay-Library",
    "programme": "https://www.woollahra.nsw.gov.au/Library",
    "note": "Woollahra 市议会图书馆，兼作小型演出与讲座场地。"
  },
  {
    "id": "lanecovecivic",
    "name": "Lane Cove Civic Centre",
    "area": "Lane Cove",
    "region": "北岸",
    "address": "48 Longueville Road, Lane Cove NSW 2066",
    "url": "https://www.lanecove.nsw.gov.au/Services/Facilities-for-Hire/Indoor-Venue-Hire/Civic-Centre-Cove-Room",
    "programme": "https://www.lanecove.nsw.gov.au/Community/Events-and-Festivals/Lane-Cove-Festival-2026",
    "note": "Lane Cove 市议会市民中心，Cove Room 可作演出与讲座场地。"
  },
  {
    "id": "canopy",
    "name": "The Canopy",
    "area": "Lane Cove",
    "region": "北岸",
    "address": "2 Rosenthal Avenue, Lane Cove NSW 2066",
    "url": "https://www.lanecove.nsw.gov.au/",
    "programme": "https://www.lanecove.nsw.gov.au/Community/Events-and-Festivals/Lane-Cove-Festival-2026",
    "note": "Rosenthal 停车场之上的露天舞台，Lane Cove Festival 主场地。"
  },
  {
    "id": "paddorsl",
    "name": "Paddo RSL",
    "area": "Paddington",
    "region": "市区与东区",
    "address": "220-232 Oxford Street, Paddington NSW 2021",
    "url": "https://paddorsl.com.au/",
    "programme": "https://paddorsl.com.au/",
    "note": "Oxford Street 上的退伍军人俱乐部，常办喜剧与音乐演出。"
  },
  {
    "id": "lansdowne",
    "name": "The Lansdowne Hotel",
    "area": "Chippendale",
    "region": "内南区",
    "address": "2-6 City Road, Chippendale NSW 2008",
    "url": "https://thelansdownepub.com.au/",
    "programme": "https://thelansdownepub.com.au/",
    "note": "悉尼老牌现场音乐酒吧，设有 300 人演出厅。"
  },
  {
    "id": "campbellstchurch",
    "name": "Campbell St Presbyterian Church",
    "area": "Balmain",
    "region": "内西区",
    "address": "7 Campbell Street, Balmain NSW 2041",
    "url": "https://www.campbellstreetchurch.com.au/",
    "programme": "https://www.campbellstreetchurch.com.au/",
    "note": "Balmain 的教堂，以管风琴与古典音乐会演出为主。"
  },
  {
    "id": "machinehall",
    "name": "Machine Hall",
    "area": "Sydney CBD",
    "region": "市区与东区",
    "address": "183 Clarence Street, Sydney NSW 2000",
    "url": "https://machinehall.com.au/",
    "programme": "https://machinehall.com.au/",
    "note": "由百年变电站改建的活动与演出空间，含多个厅。"
  },
  {
    "id": "churchststudios",
    "name": "Church Street Studios",
    "area": "Camperdown",
    "region": "内西区",
    "address": "62-68 Church Street, Camperdown NSW 2050",
    "url": "https://www.churchstreetstudios.com.au/",
    "programme": "https://www.churchstreetstudios.com.au/gigs",
    "note": "60 座的小型现场音乐空间，只在周末演出，不设酒吧。"
  },
  {
    "id": "vinechurch",
    "name": "Vine Church",
    "area": "Surry Hills",
    "region": "市区与东区",
    "address": "200 Albion Street, Surry Hills NSW 2010",
    "url": "https://vinechurch.com.au/venuehire/",
    "programme": "https://vinechurch.com.au/venuehire/",
    "note": "Surry Hills 的教堂，礼堂可租作演出与活动场地。"
  },
  {
    "id": "bryanbrown",
    "name": "Bryan Brown Theatre",
    "area": "Bankstown",
    "region": "西区",
    "address": "80 Rickard Road, Bankstown NSW 2200",
    "url": "https://bryanbrowntheatre.cbcity.nsw.gov.au/contact-us",
    "programme": "https://bryanbrowntheatre.cbcity.nsw.gov.au/contact-us",
    "note": "社区制作演出场馆；具体节目与入场信息请查官方页面。"
  },
  {
    "id": "rockdaletownhall",
    "name": "Rockdale Town Hall",
    "area": "Rockdale",
    "region": "南区",
    "address": "448 Princes Highway, Rockdale NSW 2216",
    "url": "https://www.rockdalemusicalsociety.com/",
    "programme": "https://www.rockdalemusicalsociety.com/",
    "note": "社区制作演出场馆；具体节目与入场信息请查官方页面。"
  },
  {
    "id": "smithauditorium",
    "name": "Smith Auditorium (Shore)",
    "area": "North Sydney",
    "region": "北岸",
    "address": "Shore School, Blue Street, North Sydney NSW 2060",
    "url": "https://www.gsosydney.com.au/booking.html",
    "programme": "https://www.gsosydney.com.au/booking.html",
    "note": "社区制作演出场馆；具体节目与入场信息请查官方页面。"
  },
  {
    "id": "petershamtownhall",
    "name": "Petersham Town Hall",
    "area": "Petersham",
    "region": "内西区",
    "address": "107 Crystal Street, Petersham NSW 2049",
    "url": "https://www.innerwesttheatre.com.au/productions/catch-me-if-you-can-2026",
    "programme": "https://www.innerwesttheatre.com.au/productions/catch-me-if-you-can-2026",
    "note": "社区制作演出场馆；具体节目与入场信息请查官方页面。"
  },
  {
    "id": "pioneer",
    "name": "Pioneer Theatre",
    "area": "Castle Hill",
    "region": "西区",
    "address": "Level 1, 12–14 Pennant Street, Castle Hill NSW 2154",
    "url": "https://www.pioneertheatre.com.au/contact",
    "programme": "https://www.pioneertheatre.com.au/contact",
    "note": "社区制作演出场馆；具体节目与入场信息请查官方页面。"
  },
  {
    "id": "pavilioncastlehill",
    "name": "Pavilion Theatre",
    "area": "Castle Hill",
    "region": "西区",
    "address": "Castle Hill Showground, Doran Drive, Castle Hill NSW 2154",
    "url": "https://paviliontheatre.org.au/the-audience/",
    "programme": "https://paviliontheatre.org.au/the-audience/",
    "note": "社区制作演出场馆；具体节目与入场信息请查官方页面。"
  },
  {
    "id": "genesian",
    "name": "Genesian Theatre",
    "area": "Rozelle",
    "region": "内西区",
    "address": "2B Gordon Street, Rozelle NSW 2039",
    "url": "https://genesiantheatre.com.au/events/yerma/",
    "programme": "https://genesiantheatre.com.au/events/yerma/",
    "note": "社区制作演出场馆；具体节目与入场信息请查官方页面。"
  },
  {
    "id": "clubryde",
    "name": "Hunters Hill Theatre at Club Ryde",
    "area": "Ryde",
    "region": "北岸",
    "address": "Level 2, Club Ryde Ex, 728 Victoria Road, Ryde NSW 2112",
    "url": "https://www.huntershilltheatre.com.au/contact-us",
    "programme": "https://www.huntershilltheatre.com.au/contact-us",
    "note": "社区制作演出场馆；具体节目与入场信息请查官方页面。"
  },
  {
    "id": "latviantheatre",
    "name": "Latvian Theatre",
    "area": "Strathfield",
    "region": "内西区",
    "address": "32 Parnell Street, Strathfield NSW 2135",
    "url": "https://strathfieldmusicalsociety.com.au",
    "programme": "https://strathfieldmusicalsociety.com.au",
    "note": "社区制作演出场馆；具体节目与入场信息请查官方页面。"
  },
  {
    "id": "northnarrabeen",
    "name": "North Narrabeen Community Centre",
    "area": "North Narrabeen",
    "region": "北岸",
    "address": "2–10 Woorarra Avenue, North Narrabeen NSW 2101",
    "url": "https://elanoraplayers.com.au/",
    "programme": "https://elanoraplayers.com.au/",
    "note": "社区制作演出场馆；具体节目与入场信息请查官方页面。"
  },
  {
    "id": "thecube",
    "name": "The CUBE",
    "area": "Campbelltown",
    "region": "西区",
    "address": "20–22 Camden Road, Campbelltown NSW 2560",
    "url": "https://www.ctgi.org.au/take-a-bow",
    "programme": "https://www.ctgi.org.au/take-a-bow",
    "note": "社区制作演出场馆；具体节目与入场信息请查官方页面。"
  },
  {
    "id": "guild",
    "name": "The Guild Theatre",
    "area": "Rockdale",
    "region": "南区",
    "address": "87 Railway Street, Rockdale NSW 2216",
    "url": "https://www.guildtheatre.com.au/",
    "programme": "https://www.guildtheatre.com.au/",
    "note": "社区制作演出场馆；具体节目与入场信息请查官方页面。"
  },
  {
    "id": "chester",
    "name": "Theatre on Chester",
    "area": "Epping",
    "region": "北岸",
    "address": "Corner Chester and Oxford Streets, Epping NSW 2121",
    "url": "https://www.theatreonchester.com.au/",
    "programme": "https://www.theatreonchester.com.au/",
    "note": "社区制作演出场馆；具体节目与入场信息请查官方页面。"
  },
  {
    "id": "engadine",
    "name": "Engadine Community Centre",
    "area": "Engadine",
    "region": "南区",
    "address": "1034–1036 Old Princes Highway, Engadine NSW 2233",
    "url": "https://www.engadinemusicalsociety.com.au/venues.html",
    "programme": "https://www.engadinemusicalsociety.com.au/venues.html",
    "note": "社区制作演出场馆；具体节目与入场信息请查官方页面。"
  },
  {
    "id": "beecroft",
    "name": "Beecroft Community Centre",
    "area": "Beecroft",
    "region": "北岸",
    "address": "109–111 Beecroft Road, Beecroft NSW 2119",
    "url": "https://communitytheatre.com.au/whats-on/rapunzel/",
    "programme": "https://communitytheatre.com.au/whats-on/rapunzel/",
    "note": "社区剧场；请查官方节目与入场指引。"
  },
  {
    "id": "artscronulla",
    "name": "Arts Theatre Cronulla",
    "area": "Cronulla",
    "region": "南区",
    "address": "6 Surf Road, Cronulla NSW 2230",
    "url": "https://www.artstheatrecronulla.com.au/",
    "programme": "https://www.artstheatrecronulla.com.au/",
    "note": "社区剧场；请查官方节目与入场指引。"
  }
];
const SHOWS = [
  {
    "id": "shawshank",
    "title": "The Shawshank Redemption",
    "aliases": [
      "肖申克的救赎",
      "肖申克的救贖"
    ],
    "genre": "话剧",
    "scale": "商业巡演",
    "venue": "royal",
    "company": "Impresario Productions",
    "start": "2027-01-02",
    "end": "2027-01-31",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "2 小时 10 分钟，含 20 分钟中场",
    "desc": "安迪含冤入狱，在肖申克结识了狱友瑞德。监狱长企图利用他的才干，安迪则悄悄酝酿着一项计划。欧文·奥尼尔和戴夫·约翰斯将斯蒂芬·金的中篇小说改编成舞台剧。",
    "source": "https://theatreroyalsydney.com/shows/the-shawshank-redemption/",
    "booking": "https://ticket.theatreroyalsydney.com/en/buyingflow/tickets/220/",
    "bookingLabel": "剧院官方购票",
    "access": "含成人内容、粗俗语言、烟雾、香烟、枪械描绘及局部裸露。",
    "image": "https://theatreroyalsydney.com/wp-content/uploads/2026/07/The-Shawshank-Redemption-in-Sydney-2027.jpg",
    "imageCredit": "官方宣传图 © Theatre Royal Sydney",
    "imageSource": "https://theatreroyalsydney.com/shows/the-shawshank-redemption/",
    "evidenceUrls": [
      "https://www.shawshanklive.com.au/",
      "https://theatreroyalsydney.com/shows/the-shawshank-redemption/"
    ],
    "sessions": [
      [
        "2027-01-13",
        "13:00",
        ""
      ],
      [
        "2027-01-28",
        "13:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-25",
    "sessionsComplete": false,
    "schedule": "只列出官方单独注明日期和时间的演出，完整排期请查售票页。"
  },
{
  "id": "spamalot-coliseum",
  "title": "Monty Python’s Spamalot",
  "venue": "coliseum",
  "genre": "音乐剧",
  "scale": "商业巡演",
  "company": "Monty Python’s Spamalot",
  "start": "2026-10-22",
  "end": "2026-10-25",
  "price": 69.9,
  "priceText": "A$69.9 起",
  "priceNote": "优惠资格及手续费以官方售票页为准。",
  "duration": "约 130 分钟，含中场",
  "desc": "亚瑟王和圆桌骑士踏上寻找圣杯的荒诞旅程，遭遇杀人兔、法国守卫与各式怪人。",
  "source": "https://coliseumtheatre.com.au/whats-on/monty-pythons-spamalot/",
  "booking": "https://coliseumtheatre.com.au/whats-on/monty-pythons-spamalot/",
  "bookingLabel": "前往官方售票",
  "schedule": "已录入官网明确公布的场次；购票及变更请核对官方。",
  "access": "无障碍安排及内容提示请查看官方。",
  "sessions": [
    [
      "2026-10-22",
      "13:00",
      ""
    ],
    [
      "2026-10-22",
      "19:30",
      ""
    ],
    [
      "2026-10-23",
      "19:30",
      ""
    ],
    [
      "2026-10-24",
      "14:00",
      ""
    ],
    [
      "2026-10-24",
      "19:30",
      ""
    ],
    [
      "2026-10-25",
      "11:00",
      ""
    ],
    [
      "2026-10-25",
      "16:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "verifiedAt": "2026-09-27",
  "image": "https://coliseumtheatre.com.au/wp-content/uploads/2026/06/Spamalot_Coliseum-Theatre_Event-Hero-Homepage-Carousel_1920x1080.png",
  "imageCredit": "官方演出宣传图"
},
{
  "id": "nutcracker-ice-coliseum",
  "title": "The Nutcracker on Ice",
  "venue": "coliseum",
  "genre": "舞蹈",
  "scale": "商业巡演",
  "company": "The Imperial Ice Stars",
  "start": "2026-12-10",
  "end": "2026-12-20",
  "price": null,
  "priceText": "查看官方票价",
  "priceNote": "优惠资格及手续费以官方售票页为准。",
  "duration": "约 140 分钟，含中场",
  "desc": "Clara 收到的木制胡桃夹子活了过来，带她走进雪花之国与糖果王国。这段童话以冰上舞蹈演绎。",
  "source": "https://coliseumtheatre.com.au/whats-on/the-nutcracker-on-ice/",
  "booking": "https://coliseumtheatre.com.au/whats-on/the-nutcracker-on-ice/",
  "bookingLabel": "前往官方售票",
  "schedule": "已录入官网明确公布的场次；购票及变更请核对官方。",
  "access": "无障碍安排及内容提示请查看官方。",
  "sessions": [
    [
      "2026-12-10",
      "19:00",
      ""
    ],
    [
      "2026-12-11",
      "19:30",
      ""
    ],
    [
      "2026-12-12",
      "14:00",
      ""
    ],
    [
      "2026-12-12",
      "19:30",
      ""
    ],
    [
      "2026-12-13",
      "13:00",
      ""
    ],
    [
      "2026-12-13",
      "18:00",
      ""
    ],
    [
      "2026-12-15",
      "19:00",
      ""
    ],
    [
      "2026-12-16",
      "19:00",
      ""
    ],
    [
      "2026-12-17",
      "19:30",
      ""
    ],
    [
      "2026-12-18",
      "19:30",
      ""
    ],
    [
      "2026-12-19",
      "14:00",
      ""
    ],
    [
      "2026-12-19",
      "19:30",
      ""
    ],
    [
      "2026-12-20",
      "13:00",
      ""
    ],
    [
      "2026-12-20",
      "18:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "verifiedAt": "2026-09-27",
  "image": "https://coliseumtheatre.com.au/wp-content/uploads/2026/07/Nutcracker-1920x1080-2.jpg",
  "imageCredit": "官方演出宣传图"
},
{
  "id": "fiji-untold-coliseum",
  "title": "Fiji Untold",
  "venue": "coliseum",
  "genre": "舞蹈",
  "scale": "商业巡演",
  "company": "VOU Dance Fiji",
  "start": "2026-11-28",
  "end": "2026-11-28",
  "price": null,
  "priceText": "查看官方票价",
  "priceNote": "优惠资格及手续费以官方售票页为准。",
  "duration": "约 90 分钟",
  "desc": "被排斥的 Lagi 进入神秘地下世界，遇到变形的鬣蜥精灵与章鱼神。太平洋传说通过舞蹈、鼓乐和肢体戏剧展开。",
  "source": "https://coliseumtheatre.com.au/whats-on/fiji-untold/",
  "booking": "https://coliseumtheatre.com.au/whats-on/fiji-untold/",
  "bookingLabel": "前往官方售票",
  "schedule": "已录入官网明确公布的场次；购票及变更请核对官方。",
  "access": "无障碍安排及内容提示请查看官方。",
  "sessions": [
    [
      "2026-11-28",
      "19:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "verifiedAt": "2026-09-27",
  "image": "https://coliseumtheatre.com.au/wp-content/uploads/2026/09/Fiji-Untold-1920x1080-1.jpg",
  "imageCredit": "官方演出宣传图"
},
{
  "id": "santa-bubbles-coliseum",
  "title": "Santa’s Christmas Bubble Spectacular",
  "venue": "coliseum",
  "genre": "亲子剧",
  "scale": "商业巡演",
  "company": "Dr. Bubbles & Milkshake",
  "start": "2026-12-04",
  "end": "2026-12-05",
  "price": null,
  "priceText": "查看官方票价",
  "priceNote": "优惠资格及手续费以官方售票页为准。",
  "duration": "约 60 分钟",
  "desc": "泡泡艺术家 Dr. Bubbles 与 Milkshake 用泡泡幻术、喜剧和视觉效果营造圣诞世界，圣诞老人夫妇也加入庆典。",
  "source": "https://coliseumtheatre.com.au/whats-on/santas-christmas-bubble-spectacular/",
  "booking": "https://coliseumtheatre.com.au/whats-on/santas-christmas-bubble-spectacular/",
  "bookingLabel": "前往官方售票",
  "schedule": "已录入官网明确公布的场次；购票及变更请核对官方。",
  "access": "无障碍安排及内容提示请查看官方。",
  "sessions": [
    [
      "2026-12-04",
      "19:00",
      ""
    ],
    [
      "2026-12-05",
      "10:30",
      ""
    ],
    [
      "2026-12-05",
      "13:00",
      ""
    ],
    [
      "2026-12-05",
      "16:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "verifiedAt": "2026-09-27",
  "image": "https://coliseumtheatre.com.au/wp-content/uploads/2026/09/SCBSS-1920x1080-1.jpg",
  "imageCredit": "官方演出宣传图"
},
{
  "id": "green-sheep-riverside",
  "title": "Where Is The Green Sheep?",
  "venue": "riverside",
  "genre": "亲子剧",
  "scale": "专业制作",
  "company": "Riverside Presents",
  "start": "2026-10-07",
  "end": "2026-10-16",
  "price": 39,
  "priceText": "A$39 起",
  "priceNote": "常规票 A$39；四张及以上团购 A$32，另有 A$7.95 交易费。",
  "duration": "约 45 分钟",
  "desc": "三位农夫寻找躲起来的绿绵羊，途中遇到颜色和习性各异的羊。木偶和动画将 Mem Fox 与 Judy Horacek 的绘本带上舞台。",
  "source": "https://riversideparramatta.com.au/whats-on/where-is-the-green-sheep/",
  "booking": "https://riversideparramatta.com.au/whats-on/where-is-the-green-sheep/",
  "bookingLabel": "前往官方售票",
  "schedule": "演期已核实，完整逐场时间请查看官方售票日历。",
  "access": "无障碍安排及内容提示请查看官方。",
  "sessions": [
    [
      "2026-10-07",
      "10:15",
      "Relaxed performance"
    ]
  ],
  "sessionsComplete": false,
  "verifiedAt": "2026-09-27",
  "image": "https://riversideparramatta.com.au/wp-content/uploads/2025/09/3555-MB25GS-4738-%C2%A9-Robert-Catto-974x548.jpg",
  "imageCredit": "官方演出宣传图"
},
{
  "id": "western-line-phive",
  "title": "The Western Line",
  "venue": "phive",
  "genre": "话剧",
  "scale": "专业制作",
  "company": "National Theatre of Parramatta",
  "start": "2026-11-25",
  "end": "2026-11-28",
  "price": 25,
  "priceText": "A$25 起",
  "priceNote": "优惠资格及手续费以官方售票页为准。",
  "duration": "约 90 分钟",
  "desc": "一名男子乘火车从 Circular Quay 前往西悉尼。沿途遇见的旅客与萨摩亚祖先的记忆交织，展开关于迁徙、身份和归属的探索。",
  "source": "https://riversideparramatta.com.au/whats-on/the-western-line/",
  "booking": "https://riversideparramatta.com.au/whats-on/the-western-line/",
  "bookingLabel": "前往官方售票",
  "schedule": "演期已核实，完整逐场时间请查看官方售票日历。",
  "access": "无障碍安排及内容提示请查看官方。",
  "sessions": [],
  "sessionsComplete": false,
  "verifiedAt": "2026-09-27",
  "image": "https://riversideparramatta.com.au/wp-content/uploads/2026/08/Riverside_NTofP_Lockoff_2_B.png",
  "imageCredit": "官方演出宣传图"
},
{
  "id": "ruins-phive",
  "title": "Ruins / أطلال",
  "venue": "phive",
  "genre": "话剧",
  "scale": "专业制作",
  "company": "Clockfire Theatre / Rare Earth Creative / National Theatre of Parramatta",
  "start": "2026-12-02",
  "end": "2026-12-05",
  "price": 25,
  "priceText": "A$25 起",
  "priceNote": "优惠资格及手续费以官方售票页为准。",
  "duration": "约 90 分钟",
  "desc": "父亲去世后，Amelia Alissa 前往黎巴嫩。个人与跨世代记忆在肢体戏剧、音乐和视觉叙事中交织，追问失落、文化传承与家的意义。",
  "source": "https://riversideparramatta.com.au/whats-on/ruins/",
  "booking": "https://riversideparramatta.com.au/whats-on/ruins/",
  "bookingLabel": "前往官方售票",
  "schedule": "演期已核实，完整逐场时间请查看官方售票日历。",
  "access": "无障碍安排及内容提示请查看官方。",
  "sessions": [],
  "sessionsComplete": false,
  "verifiedAt": "2026-09-27",
  "image": "https://riversideparramatta.com.au/wp-content/uploads/2026/08/Ruins_WebGallery_760x560-760x548.jpg",
  "imageCredit": "官方演出宣传图"
},
{
  "id": "tartuffe-kxt",
  "title": "Tartuffe",
  "venue": "kxt",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "RAUS",
  "start": "2026-10-02",
  "end": "2026-10-17",
  "price": null,
  "priceText": "查看官方票价",
  "priceNote": "优惠资格及手续费以官方售票页为准。",
  "duration": "查看官方",
  "desc": "一个悲伤的女家长和破裂的家庭遇上一名声称能带来救赎的男人。莫里哀经典的当代改编揭开魅力、权力、信仰与控制的纠葛。",
  "source": "https://www.kingsxtheatre.com/tartuffe",
  "booking": "https://events.humanitix.com/tartuffe",
  "bookingLabel": "前往官方售票",
  "schedule": "已录入官网明确公布的场次；购票及变更请核对官方。",
  "access": "无障碍安排及内容提示请查看官方。",
  "sessions": [
    [
      "2026-10-02",
      "19:30",
      ""
    ],
    [
      "2026-10-03",
      "19:30",
      ""
    ],
    [
      "2026-10-04",
      "17:00",
      ""
    ],
    [
      "2026-10-06",
      "19:30",
      ""
    ],
    [
      "2026-10-07",
      "19:30",
      ""
    ],
    [
      "2026-10-08",
      "19:30",
      ""
    ],
    [
      "2026-10-09",
      "19:30",
      ""
    ],
    [
      "2026-10-10",
      "19:30",
      ""
    ],
    [
      "2026-10-11",
      "17:00",
      ""
    ],
    [
      "2026-10-13",
      "19:30",
      ""
    ],
    [
      "2026-10-14",
      "19:30",
      ""
    ],
    [
      "2026-10-15",
      "19:30",
      ""
    ],
    [
      "2026-10-16",
      "19:30",
      ""
    ],
    [
      "2026-10-17",
      "19:30",
      ""
    ]
  ],
  "sessionsComplete": true,
  "verifiedAt": "2026-09-27",
  "image": "https://images.squarespace-cdn.com/content/v1/562b0be5e4b016f977a80f88/71d89838-d387-4a89-b02f-692c8a3e48c2/Tartuffe%2BLandscape%2B%28Humanitix%29.png",
  "imageCredit": "官方演出宣传图"
},
  {
    "id": "how-to-succeed",
    "title": "How to Succeed in Business Without Really Trying",
    "genre": "音乐剧",
    "scale": "独立制作",
    "venue": "hayes",
    "company": "LPD Productions / Hayes Theatre Co",
    "start": "2026-08-28",
    "end": "2026-09-27",
    "price": 89,
    "priceText": "A$89–105 · 常规成人票",
    "priceNote": "官网另列预演全价 A$75；预演是否仍有场次、优惠资格及手续费请查官方。",
    "duration": "约 2 小时 50 分钟，含中场",
    "desc": "一名擦窗工利用一本职场指南步步晋升。这部讽刺音乐剧以办公室野心与人际关系为题。",
    "source": "https://hayestheatre.com.au/event/how-to-succeed-in-business-without-really-trying/",
    "booking": "https://boxoffice.hayestheatre.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S210|RINT|VHTC|G~/WEBPAGES/EntaWebShow/ShowPerformance.aspx&colour=A7ECA7",
    "bookingLabel": "前往官方售票",
    "schedule": "周三至周六 19:30；周四 13:00；周六 13:30；周日 14:00。官网另列 8 月 29 日和 9 月 3 日无午场、9 月 1 日加场；未据此推算总场次。",
    "access": "轮椅席；包含成人主题、烟雾及闪光效果。",
    "sessions": [],
    "sessionsComplete": false,
    "verifiedAt": "2026-09-20",
    "image": "http://hayestheatre.com.au/wp-content/uploads/2025/09/HTS-Web-Banner-2026-Artworks.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "tigers",
    "title": "We Are The Tigers",
    "genre": "音乐剧",
    "scale": "独立制作",
    "venue": "hayes",
    "company": "Cheers Productions / Hayes Theatre Co",
    "start": "2026-10-09",
    "end": "2026-11-08",
    "price": 69,
    "priceText": "A$69–89 · 成人／预演",
    "priceNote": "Under 35 票 A$64 起，有适用场次限制；手续费以官方结账页为准。",
    "duration": "约 2 小时 20 分钟，含中场",
    "desc": "一场啦啦队睡衣派对，突然变成充满秘密的悬疑之夜。流行摇滚音乐剧里的青春、友情与谋杀谜题。",
    "source": "https://hayestheatre.com.au/event/we-are-the-tigers/",
    "booking": "https://boxoffice.hayestheatre.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S211%7CRINT%7CVHTC%7CG~%2FWEBPAGES%2FEntaWebShow%2FShowPerformance.aspx&colour=FDA94F",
    "bookingLabel": "前往官方售票",
    "schedule": "周二 18:30；周三至周六 19:30；周四 13:00；周六 14:00；周日 17:00。10 月 10 日、15 日没有午场。",
    "access": "官网列有轮椅席；建议 15 岁以上。含闪光、舞台烟雾、暴力与粗俗语言。",
    "image": "https://hayestheatre.com.au/wp-content/uploads/2025/09/WATT26_2000x1000_clean.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co",
    "sessions": [],
    "sessionsComplete": false
  },
  {
    "id": "room",
    "title": "A Room with a View",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "space": "Upstairs Theatre",
    "company": "Belvoir",
    "start": "2026-10-03",
    "end": "2026-11-08",
    "price": 58,
    "priceText": "A$58 起 · 预演",
    "priceNote": "成人常规票 A$78–98；学生及其他优惠另有条件。手续费以官方为准。",
    "duration": "官方尚未公布",
    "desc": "改编自 E. M. Forster 的小说。一次佛罗伦萨之旅，改变了 Lucy 对爱情与人生选择的想象。",
    "source": "https://belvoir.com.au/productions/a-room-with-a-view/",
    "booking": "https://my.belvoir.com.au/overview/14656",
    "bookingLabel": "前往官方售票",
    "schedule": "已录入官网前 6 个面向公众的场次；完整日历请查看官方。10 月 7 日为受邀开幕场，不列入可购票场次。",
    "access": "内容提示及无障碍安排请查官方页面。",
    "image": "https://belvoir.com.au/wp-content/uploads/2025/08/Belvoir-2026_Room-with-a-View_web.jpg",
    "imageCredit": "官方宣传图 © Belvoir",
    "sessions": [
      [
        "2026-10-03",
        "19:30",
        "预演"
      ],
      [
        "2026-10-04",
        "18:30",
        "预演"
      ],
      [
        "2026-10-06",
        "19:30",
        "预演"
      ],
      [
        "2026-10-08",
        "19:30",
        ""
      ],
      [
        "2026-10-09",
        "19:30",
        "Queer Night"
      ],
      [
        "2026-10-10",
        "14:00",
        ""
      ]
    ],
    "sessionsComplete": false
  },
  {
    "id": "elevator",
    "title": "The Elevator",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "ensemble",
    "company": "Ensemble Theatre",
    "start": "2026-09-18",
    "end": "2026-10-18",
    "price": 90,
    "priceText": "A$90–95 · 成人",
    "priceNote": "全日制学生／30 岁以下 A$46；优惠资格及手续费以官方为准。",
    "duration": "90 分钟，无中场",
    "desc": "一名刚休完产假的 CEO 被困在办公室电梯里。一部关于企业环保形象、职场压力与谎言的澳洲黑色喜剧。",
    "source": "https://www.ensemble.com.au/shows/the-elevator/",
    "booking": "https://www.ensemble.com.au/shows/the-elevator/#",
    "bookingLabel": "官方场次与购票",
    "schedule": "本原型录入 4 个官网公布场次供体验；并非全季场次。",
    "access": "建议 14 岁以上；官网列有轮椅通道、听力环路与指定口述影像场。",
    "sessions": [
      [
        "2026-09-20",
        "17:00",
        "预演"
      ],
      [
        "2026-09-22",
        "11:00",
        ""
      ],
      [
        "2026-09-22",
        "19:30",
        "采样时售罄"
      ],
      [
        "2026-09-23",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "image": "https://www.ensemble.com.au/wp-content/uploads/2025/08/THE-ELEVATOR-new-image.jpg",
    "imageSource": "https://www.ensemble.com.au/shows/the-elevator/",
    "imageCredit": "官方宣传图 © Ensemble Theatre"
  },
  {
    "id": "current",
    "title": "Current",
    "genre": "舞蹈",
    "scale": "专业制作",
    "venue": "neilson",
    "company": "Sydney Dance Company",
    "start": "2026-09-03",
    "end": "2026-09-20",
    "price": 95,
    "priceText": "A$95 · 成人",
    "priceNote": "优惠票 A$77；25 岁以下 A$35，资格与手续费以官方为准。",
    "duration": "约 60 分钟，无中场",
    "desc": "四位编舞者的作品在同一晚相遇，以身体、节奏与不同创作语言探索当代舞。",
    "source": "https://www.sydneydancecompany.com/performance/current/",
    "booking": "https://my.sydneydancecompany.com/overview/2324",
    "bookingLabel": "前往官方售票",
    "schedule": "周三至周日演出，部分日子有两场；学校场与特殊场次另列。",
    "access": "含闪光、烟雾与成人主题；指定日期有 relaxed、口述影像及触觉辅助场。",
    "sessions": [
      [
        "2026-09-20",
        "14:00",
        ""
      ],
      [
        "2026-09-20",
        "17:15",
        ""
      ]
    ],
    "sessionsComplete": false
  },
  {
    "id": "silver",
    "title": "Silver Tongue",
    "genre": "音乐剧",
    "scale": "独立制作",
    "venue": "hayes",
    "company": "Hayes Theatre Co",
    "start": "2026-11-13",
    "end": "2026-12-19",
    "price": 74,
    "priceText": "A$74–95 · 成人／预演",
    "priceNote": "Under 35 指定场次 A$60 起；手续费以官方为准。",
    "duration": "约 100 分钟，无中场",
    "desc": "以《金银岛》为起点的新音乐剧。一位海盗女王和年轻旅伴，踏上关于野心、身份与选择的航程。",
    "source": "https://hayestheatre.com.au/event/silver-tongue/",
    "booking": "https://boxoffice.hayestheatre.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S213%7CVHTC%7CG~%2FWebPages%2FEntaWebShow%2FShowPerformance.aspx",
    "bookingLabel": "前往官方售票",
    "schedule": "周一 18:30；周二至周六 19:30；周四 13:00；周六 14:00。11 月 14 日、19 日没有午场。",
    "access": "官网列有轮椅席，12 月 9 日有字幕场；可能包含闪光与成人主题。",
    "sessions": [],
    "sessionsComplete": false,
    "image": "http://hayestheatre.com.au/wp-content/uploads/2025/09/ST26_2000x1000_clean-1024x512.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "rink",
    "dateNeedsReview": false,
    "dateNote": "售票日历已确认最后一场为 10 月 4 日；官网首页结束日期尚未同步。",
    "title": "The Rink",
    "genre": "音乐剧",
    "scale": "独立制作",
    "venue": "hayes",
    "company": "Neglected Musicals / Hayes Theatre Co",
    "start": "2026-09-30",
    "end": "2026-10-04",
    "price": 65,
    "priceText": "A$65 · 全价",
    "priceNote": "手续费以官方为准。",
    "duration": "约 2 小时 15 分钟，含中场",
    "desc": "Kander 与 Ebb 的音乐剧，以即将拆除的溜冰场为背景，讲述母女如何面对彼此和过去。以手持剧本与钢琴伴奏形式呈现。",
    "source": "https://hayestheatre.com.au/event/the-rink/",
    "booking": "https://boxoffice.hayestheatre.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S215%7CRINT%7CVHTC%7CG~%2FWEBPAGES%2FEntaWebShow%2FShowPerformance.aspx&colour=A7ECA7",
    "bookingLabel": "官方场次与购票",
    "schedule": "官网首页列为 9 月 30 日至 10 月 2 日；详情页每周时间表包含更广日期，具体场次请以官方售票日历为准。",
    "access": "官网列有轮椅席。",
    "sessions": [],
    "sessionsComplete": false,
    "image": "http://hayestheatre.com.au/wp-content/uploads/2025/09/MGP25_TheRink_Hayes_05_Web_2000x1000_ImageOnly.jpg",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "opera-hits",
    "title": "Great Opera Hits",
    "genre": "歌剧",
    "scale": "专业制作",
    "venue": "opera",
    "space": "Joan Sutherland Theatre",
    "company": "Opera Australia",
    "start": "2026-09-28",
    "end": "2026-10-26",
    "dateNote": "本轮已公布场次；非全年首演日期",
    "price": 69,
    "priceText": "A$69 起 + 订票费",
    "priceNote": "官网标注 A$9.80 订票费；实际总价以结账页为准。",
    "duration": "约 90 分钟，含 20 分钟中场",
    "desc": "由 Opera Australia 歌唱家带来的歌剧选段音乐会，配以钢琴伴奏。提供英文与简体中文字幕。",
    "source": "https://opera.org.au/productions/great-opera-hits-sydney",
    "booking": "https://opera.org.au/productions/great-opera-hits-sydney",
    "bookingLabel": "官方选场与购票",
    "schedule": "官网当前日历列出以下 11 个日期；这是本次采样的已公布场次，不代表全年总场数。",
    "access": "多语演唱，英文与简体中文字幕；无障碍座席请向官方确认。",
    "sessions": [
      [
        "2026-09-28",
        "18:30",
        ""
      ],
      [
        "2026-09-29",
        "19:30",
        ""
      ],
      [
        "2026-10-04",
        "20:00",
        ""
      ],
      [
        "2026-10-05",
        "18:30",
        ""
      ],
      [
        "2026-10-06",
        "18:30",
        ""
      ],
      [
        "2026-10-11",
        "20:00",
        ""
      ],
      [
        "2026-10-12",
        "18:30",
        ""
      ],
      [
        "2026-10-18",
        "20:00",
        ""
      ],
      [
        "2026-10-19",
        "18:30",
        ""
      ],
      [
        "2026-10-25",
        "20:00",
        ""
      ],
      [
        "2026-10-26",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "image": "https://www.sydneyoperahouse.com/sites/default/files/styles/360x414/public/collaborodam_assets/greatoperahits-3-1.jpg?itok=IqoQFkOM",
    "imageSource": "https://www.sydneyoperahouse.com/opera-australia/2026-season/great-opera-hits-2026",
    "imageCredit": "官方宣传图 © Sydney Opera House"
  },
  {
    "id": "semele",
    "title": "Semele",
    "genre": "歌剧",
    "scale": "专业制作",
    "venue": "recital",
    "company": "Pinchgut Opera",
    "start": "2026-11-26",
    "end": "2026-12-02",
    "price": null,
    "priceText": "票价见官方",
    "duration": "约 3 小时，含中场",
    "desc": "Handel 的歌剧，讲述凡人 Semele 与神之间的爱情、野心和代价。由 Neil Armfield 执导，英文演唱并配字幕。",
    "source": "https://www.pinchgutopera.com.au/shows/semele-2026",
    "booking": "https://www.pinchgutopera.com.au/shows/semele-2026",
    "bookingLabel": "官方选场与购票",
    "schedule": "本季官网公布 5 场，日期与时间已逐场录入。",
    "access": "座席及无障碍安排请查官方。",
    "sessions": [
      [
        "2026-11-26",
        "19:00",
        ""
      ],
      [
        "2026-11-28",
        "14:00",
        ""
      ],
      [
        "2026-11-29",
        "17:00",
        ""
      ],
      [
        "2026-12-01",
        "12:00",
        ""
      ],
      [
        "2026-12-02",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": true,
    "image": "https://cdn.sanity.io/images/7ox9xefw/production/f00eabc99ddfdc0412ea51d7c69080c715e1773e-600x500.jpg?rect=0,93,600,314&w=1200&h=627&fit=crop&auto=format",
    "imageSource": "https://www.pinchgutopera.com.au/shows/semele-2026",
    "imageCredit": "官方宣传图 © Pinchgut Opera"
  },
  {
    "id": "six",
    "title": "SIX the Musical",
    "genre": "音乐剧",
    "scale": "商业巡演",
    "venue": "royal",
    "company": "制作方信息见官方节目页",
    "start": "2026-10-09",
    "end": "2026-12-20",
    "price": null,
    "priceText": "票价见官方",
    "duration": "约 80 分钟",
    "desc": "亨利八世的六位王后走上舞台，以流行音乐演唱会的形式重新讲述自己的故事。",
    "source": "https://theatreroyalsydney.com/shows/six-the-musical-2026/",
    "booking": "https://ticket.theatreroyalsydney.com/en/buyingflow/tickets/120",
    "bookingLabel": "官方场次与购票",
    "schedule": "演期已核实；尚未录入逐场日历。",
    "access": "年龄建议、内容提示与无障碍场次见官方。",
    "sessions": [],
    "sessionsComplete": false,
    "image": "https://theatreroyalsydney.com/wp-content/uploads/2026/03/SIX410_SYD_Theatre-Royal-Sydney-Production-Image-Updates_MAIN-SHOW-IMAGE_1920x1080-1024x576.jpg",
    "imageCredit": "官方宣传图 © Theatre Royal Sydney"
  },
  {
    "id": "billy",
    "title": "Billy Elliot",
    "genre": "音乐剧",
    "scale": "社区剧团",
    "venue": "concourse",
    "space": "The Concourse Theatre",
    "company": "Willoughby Theatre Company",
    "start": "2027-04-16",
    "end": "2027-04-25",
    "price": null,
    "priceText": "票价待补齐",
    "duration": "待官方确认",
    "desc": "Willoughby Theatre Company 公布的 2027 年社区音乐剧制作，演出地点为 Chatswood 的 The Concourse。",
    "source": "https://willoughbytheatreco.com.au/show/billy-elliot/",
    "booking": "https://willoughbytheatreco.com.au/show/billy-elliot/",
    "bookingLabel": "查看官方演出公告",
    "schedule": "已公布演期；开票状态与逐场时间请查官方公告。",
    "access": "待具体演出信息公布。",
    "sessions": [],
    "sessionsComplete": false,
    "image": "https://willoughbytheatreco.com.au/wp-content/uploads/2026/08/Email-Banners-44-scaled.png",
    "imageSource": "https://willoughbytheatreco.com.au/show/billy-elliot/",
    "imageCredit": "官方宣传图 © Willoughby Theatre Co"
  },
  {
    "id": "fiddler",
    "title": "Fiddler on the Roof",
    "genre": "音乐剧",
    "scale": "商业巡演",
    "venue": "royal",
    "company": "See official production credits",
    "start": "2026-07-31",
    "end": "2026-10-03",
    "source": "https://theatreroyalsydney.com/shows/fiddler-on-the-roof/",
    "booking": "https://ticket.theatreroyalsydney.com/en/buyingflow/tickets/92",
    "bookingLabel": "前往官方售票",
    "price": null,
    "priceText": "票价见官方",
    "duration": "约 2 小时 40 分钟，含 20 分钟中场",
    "access": "内容提示及无障碍安排请查官方页面。",
    "schedule": "演期已核实；逐场日历尚未录入。",
    "sessions": [],
    "sessionsComplete": false,
    "verifiedAt": "2026-09-20",
    "evidenceUrls": [
      "https://theatreroyalsydney.com/shows/fiddler-on-the-roof/",
      "https://theatreroyalsydney.com/news/john-waters-joins-the-cast-of-fiddler-on-the-roof/"
    ],
    "desc": "Tevye 与家人在变化的时代面对传统、爱情与离别。",
    "dateNote": "完整演期由剧院 2026 年 7 月公告补核；未采用详情页中旧的无障碍日期。",
    "image": "https://theatreroyalsydney.com/wp-content/uploads/2026/03/Fiddler-on-the-Roof-UK-Production-Sydney-2.jpg",
    "imageSource": "https://theatreroyalsydney.com/shows/fiddler-on-the-roof/",
    "imageCredit": "官方宣传图 © Theatre Royal Sydney"
  },
  {
    "id": "private-lives",
    "title": "Private Lives",
    "genre": "话剧",
    "scale": "商业巡演",
    "venue": "royal",
    "company": "Hugh Bonneville & Lisa McCune · Directed by Christopher Luscombe",
    "start": "2027-02-06",
    "end": "2027-03-14",
    "source": "https://theatreroyalsydney.com/shows/private-lives/",
    "booking": "https://ticket.theatreroyalsydney.com/en/buyingflow/tickets/190",
    "bookingLabel": "前往官方售票",
    "price": null,
    "priceText": "票价见官方",
    "duration": "约 2 小时 10 分钟，含 20 分钟中场",
    "access": "内容提示及无障碍安排请查官方页面。",
    "schedule": "只列出官方单独注明日期和时间的演出，完整排期请查售票页。",
    "sessions": [
      [
        "2027-03-06",
        "14:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "verifiedAt": "2026-12-25",
    "evidenceUrls": [
      "https://theatreroyalsydney.com/shows/private-lives/",
      "https://privatelivesplay.com.au/tickets/sydney/",
      "https://privatelivesplay.com.au/"
    ],
    "desc": "一对离婚夫妻与各自的新伴侣度蜜月时重逢，旧日感情再度引发混乱。",
    "dateNote": "剧院列出 2 月 6 日至 3 月 14 日；制作方悉尼页面补核年份为 2027。",
    "image": "https://theatreroyalsydney.com/wp-content/uploads/2026/06/Private-Lives-Theatre-Royal-Sydney-February-2027-1.jpg",
    "imageSource": "https://theatreroyalsydney.com/shows/private-lives/",
    "imageCredit": "官方宣传图 © Theatre Royal Sydney"
  },
  {
    "id": "next-to-godliness",
    "title": "Next to Godliness",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "newtheatre",
    "company": "New Theatre",
    "start": "2026-10-06",
    "end": "2026-10-31",
    "source": "https://newtheatre.org.au/next-to-godliness/",
    "booking": "https://aunewtheatre.sales.ticketsearch.com/sales/salesevent/156918",
    "bookingLabel": "前往官方售票",
    "price": 45,
    "priceText": "A$45 · 成人",
    "duration": "官方尚未公布",
    "access": "内容提示及无障碍安排请查官方页面。",
    "schedule": "已录入明确列出的预演与末场，共 3 场；周四至周六 19:30、周日 14:00 的通常排期未展开为完整日历。",
    "sessions": [
      [
        "2026-10-06",
        "19:30",
        "预演"
      ],
      [
        "2026-10-07",
        "19:30",
        "预演"
      ],
      [
        "2026-10-31",
        "14:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "verifiedAt": "2026-09-20",
    "evidenceUrls": [
      "https://newtheatre.org.au/next-to-godliness/"
    ],
    "desc": "犯罪现场清洁工发现受害人仍然活着，一场工作变成黑色讽刺闹剧。",
    "priceNote": "预演 A$25；优惠票 A$40，会员 A$30，周四优惠 A$30；另计手续费。",
    "image": "https://newtheatre.org.au/wp-content/uploads/2025/11/Next-To-Godliness-scaled.png",
    "imageSource": "https://newtheatre.org.au/next-to-godliness/",
    "imageCredit": "官方宣传图 © New Theatre"
  },
  {
    "id": "blithe-spirit",
    "title": "Blithe Spirit",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "newtheatre",
    "company": "New Theatre",
    "start": "2026-11-10",
    "end": "2026-12-12",
    "source": "https://newtheatre.org.au/blithe-spirit/",
    "booking": "https://aunewtheatre.sales.ticketsearch.com/sales/salesevent/156921",
    "bookingLabel": "前往官方售票",
    "price": 45,
    "priceText": "A$45 · 成人",
    "duration": "官方尚未公布",
    "access": "内容提示及无障碍安排请查官方页面。",
    "schedule": "已录入明确列出的预演与末场，共 3 场；周四至周六 19:30、周日 14:00 的通常排期未展开为完整日历。",
    "sessions": [
      [
        "2026-11-10",
        "19:30",
        "预演"
      ],
      [
        "2026-11-11",
        "19:30",
        "预演"
      ],
      [
        "2026-12-12",
        "14:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "verifiedAt": "2026-09-20",
    "evidenceUrls": [
      "https://newtheatre.org.au/blithe-spirit/"
    ],
    "desc": "作家为搜集素材举行降灵会，却招来了亡妻的鬼魂。",
    "priceNote": "预演 A$25；优惠票 A$40，会员 A$30，周四优惠 A$30；另计手续费。",
    "image": "https://newtheatre.org.au/wp-content/uploads/2025/11/Blithe-Spirit-scaled.png",
    "imageSource": "https://newtheatre.org.au/blithe-spirit/",
    "imageCredit": "官方宣传图 © New Theatre"
  },
  {
    "id": "wake-in-fright",
    "title": "Wake in Fright",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "carriageworks",
    "company": "Malthouse Theatre / Griffin Theatre Company / Carriageworks",
    "start": "2026-12-02",
    "end": "2026-12-19",
    "source": "https://griffintheatre.com.au/whats-on/wake-in-fright/",
    "booking": "https://welcome.griffintheatre.com.au/overview/5027",
    "bookingLabel": "前往官方售票",
    "price": 69,
    "priceText": "A$69 起 · 成人",
    "duration": "官方尚未公布",
    "access": "内容提示及无障碍安排请查官方页面。",
    "schedule": "12 月 2–3 日预演，4 日开幕，5–19 日正式演出。通常周一 18:30、周二至周五 19:30、周六 13:30 和 19:30；未推算场次总数。",
    "sessions": [],
    "sessionsComplete": false,
    "verifiedAt": "2026-09-20",
    "evidenceUrls": [
      "https://griffintheatre.com.au/whats-on/wake-in-fright/",
      "https://griffintheatre.com.au/",
      "https://carriageworks.com.au/visit/"
    ],
    "desc": "Zahra Newman 独角演出，讲述一名教师受困于澳洲内陆小镇的经历。",
    "priceNote": "订阅与青年优惠另有条件；结账金额以官方为准。",
    "space": "Bay 20",
    "image": "https://griffintheatre.com.au/wp-content/uploads/2025/09/Wake_16_9-scaled.jpg",
    "imageCredit": "官方宣传图 © Griffin Theatre Company"
  },
  {
  "id": "coconut-children",
  "title": "The Coconut Children",
  "genre": "话剧",
  "scale": "专业制作",
  "venue": "belvoir",
  "company": "Belvoir",
  "start": "2026-11-21",
  "end": "2026-12-23",
  "source": "https://belvoir.com.au/productions/the-coconut-children/",
  "booking": "https://my.belvoir.com.au/overview/14658",
  "bookingLabel": "前往官方售票",
  "price": null,
  "priceText": "票价见官方",
  "duration": "约 2 小时 40 分钟，含 20 分钟中场",
  "access": "内容提示及无障碍安排请查官方页面。",
  "schedule": "已录入官网明确列出的公开场次；学校场及受邀开幕场不在列表中。演期已延至 12 月 23 日，其他日期以官网为准。",
  "sessions": [
    [
      "2026-11-21",
      "20:00",
      "Preview"
    ],
    [
      "2026-11-22",
      "19:00",
      "Preview"
    ],
    [
      "2026-11-24",
      "19:30",
      "Preview"
    ],
    [
      "2026-11-26",
      "19:30",
      ""
    ],
    [
      "2026-11-28",
      "14:00",
      ""
    ],
    [
      "2026-11-28",
      "19:30",
      ""
    ],
    [
      "2026-11-29",
      "17:00",
      ""
    ],
    [
      "2026-12-01",
      "18:30",
      ""
    ],
    [
      "2026-12-02",
      "18:30",
      ""
    ],
    [
      "2026-12-03",
      "19:30",
      ""
    ],
    [
      "2026-12-05",
      "14:00",
      ""
    ],
    [
      "2026-12-05",
      "19:30",
      ""
    ],
    [
      "2026-12-06",
      "17:00",
      ""
    ],
    [
      "2026-12-08",
      "18:30",
      ""
    ],
    [
      "2026-12-09",
      "18:30",
      ""
    ],
    [
      "2026-12-10",
      "13:00",
      ""
    ],
    [
      "2026-12-10",
      "19:30",
      ""
    ],
    [
      "2026-12-11",
      "19:30",
      ""
    ],
    [
      "2026-12-12",
      "14:00",
      ""
    ],
    [
      "2026-12-12",
      "19:30",
      ""
    ],
    [
      "2026-12-13",
      "17:00",
      ""
    ],
    [
      "2026-12-15",
      "18:30",
      ""
    ],
    [
      "2026-12-16",
      "18:30",
      ""
    ],
    [
      "2026-12-17",
      "13:00",
      ""
    ],
    [
      "2026-12-17",
      "19:30",
      ""
    ],
    [
      "2026-12-18",
      "19:30",
      ""
    ],
    [
      "2026-12-19",
      "14:00",
      ""
    ],
    [
      "2026-12-19",
      "19:30",
      ""
    ],
    [
      "2026-12-20",
      "17:00",
      ""
    ],
    [
      "2026-12-22",
      "18:30",
      ""
    ],
    [
      "2026-12-23",
      "13:00",
      ""
    ],
    [
      "2026-12-23",
      "18:30",
      ""
    ]
  ],
  "sessionsComplete": false,
  "verifiedAt": "2026-11-26",
  "evidenceUrls": [
    "https://belvoir.com.au/productions/the-coconut-children/"
  ],
  "desc": "1998 年的 Cabramatta，两名年轻人在家庭、友情与成长之间寻找方向。",
  "space": "Upstairs Theatre",
  "image": "https://belvoir.com.au/wp-content/uploads/2025/08/Belvoir-2026_The-Coconut-Children_web.jpg",
  "imageCredit": "官方宣传图 © Belvoir St Theatre"
},
  {
    "id": "stocktake",
    "title": "STOCKTAKE",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "belvoir",
    "company": "25A / Jess Zlotnick",
    "start": "2026-10-04",
    "end": "2026-10-25",
    "source": "https://belvoir.com.au/productions/stocktake/",
    "booking": "https://my.belvoir.com.au/overview/15291",
    "bookingLabel": "前往官方售票",
    "price": 25,
    "priceText": "A$25–35 · 成人",
    "duration": "85 分钟，无中场",
    "access": "含粗俗语言、恐怖、假血、身体恐怖与全黑效果；无障碍安排请查官方。",
    "schedule": "已录入 6 个明确日期；10 月 6 日采用单场列出的 19:45，与一般周二时间表不同。排除受邀开幕场。",
    "sessions": [
      [
        "2026-10-04",
        "18:45",
        "预演"
      ],
      [
        "2026-10-06",
        "19:45",
        "预演"
      ],
      [
        "2026-10-08",
        "19:45",
        "预演"
      ],
      [
        "2026-10-10",
        "14:15",
        ""
      ],
      [
        "2026-10-10",
        "19:45",
        ""
      ],
      [
        "2026-10-11",
        "17:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "verifiedAt": "2026-09-20",
    "evidenceUrls": [
      "https://belvoir.com.au/productions/stocktake/"
    ],
    "desc": "零售店员工的盘点工作逐渐显露不寻常的一面，一部职场恐怖喜剧。",
    "priceNote": "预演 A$20–30；具体票种与费用以官方为准。",
    "space": "Downstairs Theatre",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/07/1-Landscape-1024x683.png",
    "imageCredit": "官方宣传图 © Belvoir St Theatre"
  },
  {
    "id": "the-lion-king",
    "title": "The Lion King",
    "genre": "音乐剧",
    "scale": "商业巡演",
    "venue": "capitol",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-11-01",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "The Lion King 在Capitol Theatre上演，演期 2026-09-20 至 2026-11-01，官方售票页已公布 50 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/disney-presents-the-lion-king-australia-haymarket-20-09-2026/event/13006329AFED4383",
    "booking": "https://www.ticketmaster.com.au/disney-presents-the-lion-king-australia-haymarket-20-09-2026/event/13006329AFED4383",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "13:00",
        ""
      ],
      [
        "2026-09-20",
        "18:30",
        ""
      ],
      [
        "2026-09-23",
        "13:00",
        ""
      ],
      [
        "2026-09-23",
        "19:00",
        ""
      ],
      [
        "2026-09-24",
        "19:00",
        ""
      ],
      [
        "2026-09-25",
        "19:30",
        ""
      ],
      [
        "2026-09-26",
        "14:00",
        ""
      ],
      [
        "2026-09-26",
        "19:30",
        ""
      ],
      [
        "2026-09-27",
        "13:00",
        ""
      ],
      [
        "2026-09-27",
        "18:30",
        ""
      ],
      [
        "2026-09-30",
        "13:00",
        ""
      ],
      [
        "2026-09-30",
        "19:00",
        ""
      ],
      [
        "2026-10-01",
        "13:00",
        ""
      ],
      [
        "2026-10-02",
        "19:30",
        ""
      ],
      [
        "2026-10-03",
        "14:00",
        ""
      ],
      [
        "2026-10-03",
        "19:30",
        ""
      ],
      [
        "2026-10-04",
        "13:00",
        ""
      ],
      [
        "2026-10-04",
        "18:30",
        ""
      ],
      [
        "2026-10-07",
        "13:00",
        ""
      ],
      [
        "2026-10-07",
        "19:00",
        ""
      ],
      [
        "2026-10-08",
        "13:00",
        ""
      ],
      [
        "2026-10-09",
        "19:30",
        ""
      ],
      [
        "2026-10-10",
        "14:00",
        ""
      ],
      [
        "2026-10-10",
        "19:30",
        ""
      ],
      [
        "2026-10-11",
        "13:00",
        ""
      ],
      [
        "2026-10-11",
        "18:30",
        ""
      ],
      [
        "2026-10-14",
        "13:00",
        ""
      ],
      [
        "2026-10-14",
        "19:00",
        ""
      ],
      [
        "2026-10-15",
        "19:00",
        ""
      ],
      [
        "2026-10-16",
        "19:30",
        ""
      ],
      [
        "2026-10-17",
        "14:00",
        ""
      ],
      [
        "2026-10-17",
        "19:30",
        ""
      ],
      [
        "2026-10-18",
        "13:00",
        ""
      ],
      [
        "2026-10-18",
        "18:30",
        ""
      ],
      [
        "2026-10-21",
        "13:00",
        ""
      ],
      [
        "2026-10-21",
        "19:00",
        ""
      ],
      [
        "2026-10-22",
        "19:00",
        ""
      ],
      [
        "2026-10-23",
        "19:30",
        ""
      ],
      [
        "2026-10-24",
        "14:00",
        ""
      ],
      [
        "2026-10-24",
        "19:30",
        ""
      ],
      [
        "2026-10-25",
        "13:00",
        ""
      ],
      [
        "2026-10-25",
        "18:30",
        ""
      ],
      [
        "2026-10-28",
        "13:00",
        ""
      ],
      [
        "2026-10-28",
        "19:00",
        ""
      ],
      [
        "2026-10-29",
        "19:00",
        ""
      ],
      [
        "2026-10-30",
        "19:30",
        ""
      ],
      [
        "2026-10-31",
        "14:00",
        ""
      ],
      [
        "2026-10-31",
        "19:30",
        ""
      ],
      [
        "2026-11-01",
        "13:00",
        ""
      ],
      [
        "2026-11-01",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 50 场（2026-09-20 至 2026-11-01）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://foundation-prod.imgix.net/shows/headers/the-lion-king--thumbnail.jpg",
    "imageCredit": "官方宣传图 © Capitol Theatre"
  },
  {
    "id": "my-fair-lady",
    "title": "My Fair Lady",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "opera",
    "company": "Opera Australia",
    "start": "2026-09-20",
    "end": "2026-10-30",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "My Fair Lady 在Sydney Opera House上演，演期 2026-09-20 至 2026-10-30，官方售票页已公布 48 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/my-fair-lady-australia-sydney-20-09-2026/event/1300632BB9103D25",
    "booking": "https://www.ticketmaster.com.au/my-fair-lady-australia-sydney-20-09-2026/event/1300632BB9103D25",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "15:00",
        ""
      ],
      [
        "2026-09-22",
        "19:00",
        ""
      ],
      [
        "2026-09-23",
        "13:00",
        ""
      ],
      [
        "2026-09-23",
        "19:30",
        ""
      ],
      [
        "2026-09-24",
        "19:30",
        ""
      ],
      [
        "2026-09-25",
        "19:30",
        ""
      ],
      [
        "2026-09-26",
        "14:00",
        ""
      ],
      [
        "2026-09-26",
        "19:30",
        ""
      ],
      [
        "2026-09-27",
        "15:00",
        ""
      ],
      [
        "2026-09-29",
        "13:00",
        ""
      ],
      [
        "2026-09-30",
        "13:00",
        ""
      ],
      [
        "2026-09-30",
        "19:30",
        ""
      ],
      [
        "2026-10-01",
        "19:30",
        ""
      ],
      [
        "2026-10-02",
        "19:30",
        ""
      ],
      [
        "2026-10-03",
        "14:00",
        ""
      ],
      [
        "2026-10-03",
        "19:30",
        ""
      ],
      [
        "2026-10-04",
        "15:00",
        ""
      ],
      [
        "2026-10-06",
        "13:00",
        ""
      ],
      [
        "2026-10-07",
        "13:00",
        ""
      ],
      [
        "2026-10-07",
        "19:30",
        ""
      ],
      [
        "2026-10-08",
        "13:00",
        ""
      ],
      [
        "2026-10-08",
        "19:30",
        ""
      ],
      [
        "2026-10-09",
        "19:30",
        ""
      ],
      [
        "2026-10-10",
        "14:00",
        ""
      ],
      [
        "2026-10-10",
        "19:30",
        ""
      ],
      [
        "2026-10-11",
        "15:00",
        ""
      ],
      [
        "2026-10-13",
        "19:00",
        ""
      ],
      [
        "2026-10-14",
        "13:00",
        ""
      ],
      [
        "2026-10-14",
        "19:30",
        ""
      ],
      [
        "2026-10-15",
        "19:30",
        ""
      ],
      [
        "2026-10-16",
        "19:30",
        ""
      ],
      [
        "2026-10-17",
        "14:00",
        ""
      ],
      [
        "2026-10-17",
        "19:30",
        ""
      ],
      [
        "2026-10-18",
        "15:00",
        ""
      ],
      [
        "2026-10-20",
        "19:00",
        ""
      ],
      [
        "2026-10-21",
        "13:00",
        ""
      ],
      [
        "2026-10-21",
        "19:30",
        ""
      ],
      [
        "2026-10-22",
        "19:30",
        ""
      ],
      [
        "2026-10-23",
        "19:30",
        ""
      ],
      [
        "2026-10-24",
        "14:00",
        ""
      ],
      [
        "2026-10-24",
        "19:30",
        ""
      ],
      [
        "2026-10-25",
        "15:00",
        ""
      ],
      [
        "2026-10-27",
        "19:00",
        ""
      ],
      [
        "2026-10-28",
        "13:00",
        ""
      ],
      [
        "2026-10-28",
        "19:30",
        ""
      ],
      [
        "2026-10-29",
        "13:00",
        ""
      ],
      [
        "2026-10-29",
        "19:30",
        ""
      ],
      [
        "2026-10-30",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 48 场（2026-09-20 至 2026-10-30）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Joan Sutherland Theatre",
    "image": "https://www.sydneyoperahouse.com/sites/default/files/styles/360x414/public/collaborodam_assets/MFL2026_2560x854.jpg?itok=_a-VtflC",
    "imageSource": "https://www.sydneyoperahouse.com/opera-australia/2026-season/my-fair-lady",
    "imageCredit": "官方宣传图 © Sydney Opera House"
  },
  {
    "id": "dracula",
    "title": "Dracula",
    "genre": "舞蹈",
    "scale": "商业巡演",
    "venue": "capitol",
    "company": "BIG LIVE",
    "start": "2026-11-07",
    "end": "2026-11-29",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Dracula 在Capitol Theatre上演，演期 2026-11-07 至 2026-11-29，官方售票页已公布 22 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/dracula-haymarket-07-11-2026/event/130064FFBF1C6A91",
    "booking": "https://www.ticketmaster.com.au/dracula-haymarket-07-11-2026/event/130064FFBF1C6A91",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-11-07",
        "14:00",
        ""
      ],
      [
        "2026-11-07",
        "19:00",
        ""
      ],
      [
        "2026-11-08",
        "13:00",
        ""
      ],
      [
        "2026-11-08",
        "18:00",
        ""
      ],
      [
        "2026-11-12",
        "19:00",
        ""
      ],
      [
        "2026-11-13",
        "19:00",
        ""
      ],
      [
        "2026-11-14",
        "14:00",
        ""
      ],
      [
        "2026-11-14",
        "19:00",
        ""
      ],
      [
        "2026-11-15",
        "13:00",
        ""
      ],
      [
        "2026-11-15",
        "18:00",
        ""
      ],
      [
        "2026-11-19",
        "19:00",
        ""
      ],
      [
        "2026-11-20",
        "19:00",
        ""
      ],
      [
        "2026-11-21",
        "14:00",
        ""
      ],
      [
        "2026-11-21",
        "19:00",
        ""
      ],
      [
        "2026-11-22",
        "13:00",
        ""
      ],
      [
        "2026-11-22",
        "18:00",
        ""
      ],
      [
        "2026-11-26",
        "19:00",
        ""
      ],
      [
        "2026-11-27",
        "19:00",
        ""
      ],
      [
        "2026-11-28",
        "14:00",
        ""
      ],
      [
        "2026-11-28",
        "19:00",
        ""
      ],
      [
        "2026-11-29",
        "13:00",
        ""
      ],
      [
        "2026-11-29",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 22 场（2026-11-07 至 2026-11-29）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://foundation-prod.imgix.net/shows/headers/dracula-capitol-thumbnail.png",
    "imageCredit": "官方宣传图 © Capitol Theatre"
  },
  {
    "id": "a-beautiful-noise",
    "title": "A Beautiful Noise",
    "genre": "音乐剧",
    "scale": "商业巡演",
    "venue": "lyric",
    "company": "TEG AUSTRALIA",
    "start": "2026-11-14",
    "end": "2027-02-14",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "约 2 小时 30 分钟，含 20 分钟中场",
    "desc": "尼尔·戴蒙德参与创作了这部音乐剧。剧中用他不同时期的歌曲，串起他从布鲁克林少年走上大型演唱会舞台的经历。",
    "source": "https://www.ticketmaster.com.au/a-beautiful-noise-pyrmont-14-11-2026/event/130064BD999046C8",
    "booking": "https://www.sydneylyric.com.au/a-beautiful-noise-the-neil-diamond-musical",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-11-14",
        "14:00",
        ""
      ],
      [
        "2026-11-14",
        "19:30",
        ""
      ],
      [
        "2026-11-15",
        "13:00",
        ""
      ],
      [
        "2026-11-15",
        "18:30",
        ""
      ],
      [
        "2026-11-17",
        "19:00",
        ""
      ],
      [
        "2026-11-18",
        "19:30",
        ""
      ],
      [
        "2026-11-19",
        "19:00",
        ""
      ],
      [
        "2026-11-20",
        "19:30",
        ""
      ],
      [
        "2026-11-21",
        "14:00",
        ""
      ],
      [
        "2026-11-21",
        "19:30",
        ""
      ],
      [
        "2026-11-22",
        "13:00",
        ""
      ],
      [
        "2026-11-22",
        "18:30",
        ""
      ],
      [
        "2026-11-25",
        "13:00",
        ""
      ],
      [
        "2026-11-25",
        "19:30",
        ""
      ],
      [
        "2026-11-26",
        "19:30",
        ""
      ],
      [
        "2026-11-27",
        "19:30",
        ""
      ],
      [
        "2026-11-28",
        "14:00",
        ""
      ],
      [
        "2026-11-28",
        "19:30",
        ""
      ],
      [
        "2026-11-29",
        "13:00",
        ""
      ],
      [
        "2026-11-29",
        "18:30",
        ""
      ],
      [
        "2026-12-02",
        "13:00",
        ""
      ],
      [
        "2026-12-03",
        "13:00",
        ""
      ],
      [
        "2026-12-03",
        "19:30",
        ""
      ],
      [
        "2026-12-04",
        "19:30",
        ""
      ],
      [
        "2026-12-05",
        "14:00",
        ""
      ],
      [
        "2026-12-05",
        "19:30",
        ""
      ],
      [
        "2026-12-06",
        "13:00",
        ""
      ],
      [
        "2026-12-06",
        "18:30",
        ""
      ],
      [
        "2026-12-09",
        "13:00",
        ""
      ],
      [
        "2026-12-10",
        "13:00",
        ""
      ],
      [
        "2026-12-10",
        "19:30",
        ""
      ],
      [
        "2026-12-11",
        "19:30",
        ""
      ],
      [
        "2026-12-12",
        "14:00",
        ""
      ],
      [
        "2026-12-12",
        "19:30",
        ""
      ],
      [
        "2026-12-13",
        "13:00",
        ""
      ],
      [
        "2026-12-13",
        "18:30",
        ""
      ],
      [
        "2026-12-16",
        "13:00",
        ""
      ],
      [
        "2026-12-16",
        "19:30",
        ""
      ],
      [
        "2026-12-17",
        "19:30",
        ""
      ],
      [
        "2026-12-18",
        "19:30",
        ""
      ],
      [
        "2026-12-19",
        "14:00",
        ""
      ],
      [
        "2026-12-19",
        "19:30",
        ""
      ],
      [
        "2026-12-20",
        "13:00",
        ""
      ],
      [
        "2026-12-20",
        "18:30",
        ""
      ],
      [
        "2026-12-22",
        "19:00",
        ""
      ],
      [
        "2026-12-23",
        "13:00",
        ""
      ],
      [
        "2026-12-23",
        "19:30",
        ""
      ],
      [
        "2026-12-26",
        "19:30",
        ""
      ],
      [
        "2026-12-27",
        "13:00",
        ""
      ],
      [
        "2026-12-27",
        "18:30",
        ""
      ],
      [
        "2026-12-29",
        "19:00",
        ""
      ],
      [
        "2026-12-30",
        "13:00",
        ""
      ],
      [
        "2026-12-30",
        "19:30",
        ""
      ],
      [
        "2027-01-01",
        "15:00",
        ""
      ],
      [
        "2027-01-02",
        "14:00",
        ""
      ],
      [
        "2027-01-02",
        "19:30",
        ""
      ],
      [
        "2027-01-03",
        "13:00",
        ""
      ],
      [
        "2027-01-03",
        "18:30",
        ""
      ],
      [
        "2027-01-06",
        "13:00",
        ""
      ],
      [
        "2027-01-06",
        "19:30",
        ""
      ],
      [
        "2027-01-07",
        "19:30",
        ""
      ],
      [
        "2027-01-08",
        "19:30",
        ""
      ],
      [
        "2027-01-09",
        "14:00",
        ""
      ],
      [
        "2027-01-09",
        "19:30",
        ""
      ],
      [
        "2027-01-10",
        "13:00",
        ""
      ],
      [
        "2027-01-10",
        "18:30",
        ""
      ],
      [
        "2027-01-13",
        "13:00",
        ""
      ],
      [
        "2027-01-13",
        "19:30",
        ""
      ],
      [
        "2027-01-14",
        "19:30",
        ""
      ],
      [
        "2027-01-15",
        "19:30",
        ""
      ],
      [
        "2027-01-16",
        "14:00",
        ""
      ],
      [
        "2027-01-16",
        "19:30",
        ""
      ],
      [
        "2027-01-17",
        "13:00",
        ""
      ],
      [
        "2027-01-17",
        "18:30",
        ""
      ],
      [
        "2027-01-20",
        "13:00",
        ""
      ],
      [
        "2027-01-20",
        "19:30",
        ""
      ],
      [
        "2027-01-21",
        "19:30",
        ""
      ],
      [
        "2027-01-22",
        "19:30",
        ""
      ],
      [
        "2027-01-23",
        "14:00",
        ""
      ],
      [
        "2027-01-23",
        "19:30",
        ""
      ],
      [
        "2027-01-24",
        "13:00",
        ""
      ],
      [
        "2027-01-24",
        "18:30",
        ""
      ],
      [
        "2027-01-27",
        "13:00",
        ""
      ],
      [
        "2027-01-27",
        "19:30",
        ""
      ],
      [
        "2027-01-28",
        "19:30",
        ""
      ],
      [
        "2027-01-29",
        "19:30",
        ""
      ],
      [
        "2027-01-30",
        "14:00",
        ""
      ],
      [
        "2027-01-30",
        "19:30",
        ""
      ],
      [
        "2027-01-31",
        "13:00",
        ""
      ],
      [
        "2027-01-31",
        "18:30",
        ""
      ],
      [
        "2027-02-03",
        "13:00",
        ""
      ],
      [
        "2027-02-03",
        "19:30",
        ""
      ],
      [
        "2027-02-04",
        "19:30",
        ""
      ],
      [
        "2027-02-05",
        "19:30",
        ""
      ],
      [
        "2027-02-06",
        "14:00",
        ""
      ],
      [
        "2027-02-06",
        "19:30",
        ""
      ],
      [
        "2027-02-07",
        "13:00",
        ""
      ],
      [
        "2027-02-07",
        "18:30",
        ""
      ],
      [
        "2027-02-09",
        "19:00",
        ""
      ],
      [
        "2027-02-10",
        "13:00",
        ""
      ],
      [
        "2027-02-10",
        "19:30",
        ""
      ],
      [
        "2027-02-11",
        "19:30",
        ""
      ],
      [
        "2027-02-12",
        "19:30",
        ""
      ],
      [
        "2027-02-13",
        "14:00",
        ""
      ],
      [
        "2027-02-13",
        "19:30",
        ""
      ],
      [
        "2027-02-14",
        "13:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 106 场（2026-11-14 至 2027-02-14）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-24",
    "image": "https://foundation-prod.imgix.net/shows/headers/abn265-syd-foundation-website-refresh-3296x1854-fa-1.jpg",
    "imageCredit": "官方宣传图 © Sydney Lyric",
    "evidenceUrls": [
      "https://www.sydneylyric.com.au/a-beautiful-noise-the-neil-diamond-musical",
      "https://www.ticketmaster.com.au/a-beautiful-noise-pyrmont-14-11-2026/event/130064BD999046C8"
    ]
  },
  {
    "id": "the-nutcracker",
    "title": "The Nutcracker",
    "genre": "舞蹈",
    "scale": "商业巡演",
    "venue": "capitol",
    "company": "BIG Live",
    "start": "2026-12-04",
    "end": "2027-01-03",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价及费用请查剧院售票页。",
    "duration": "2 小时 25 分钟，含 25 分钟中场",
    "desc": "圣诞夜，胡桃夹子带着小女孩走进糖果王国。BIG Live 的悉尼版芭蕾由管弦乐团现场伴奏。",
    "source": "https://www.capitoltheatre.com.au/the-nutcracker",
    "booking": "https://www.capitoltheatre.com.au/the-nutcracker",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-12-04",
        "19:00",
        ""
      ],
      [
        "2026-12-05",
        "14:30",
        ""
      ],
      [
        "2026-12-05",
        "19:00",
        ""
      ],
      [
        "2026-12-06",
        "13:00",
        ""
      ],
      [
        "2026-12-06",
        "18:00",
        ""
      ],
      [
        "2026-12-09",
        "14:00",
        ""
      ],
      [
        "2026-12-10",
        "18:30",
        ""
      ],
      [
        "2026-12-11",
        "19:00",
        ""
      ],
      [
        "2026-12-12",
        "14:30",
        ""
      ],
      [
        "2026-12-12",
        "19:00",
        ""
      ],
      [
        "2026-12-13",
        "13:00",
        ""
      ],
      [
        "2026-12-13",
        "18:00",
        ""
      ],
      [
        "2026-12-16",
        "14:00",
        ""
      ],
      [
        "2026-12-17",
        "18:30",
        ""
      ],
      [
        "2026-12-18",
        "19:00",
        ""
      ],
      [
        "2026-12-19",
        "14:30",
        ""
      ],
      [
        "2026-12-19",
        "19:00",
        ""
      ],
      [
        "2026-12-20",
        "13:00",
        ""
      ],
      [
        "2026-12-20",
        "18:00",
        ""
      ],
      [
        "2026-12-23",
        "14:30",
        ""
      ],
      [
        "2026-12-23",
        "18:30",
        ""
      ],
      [
        "2026-12-24",
        "13:00",
        ""
      ],
      [
        "2026-12-28",
        "14:00",
        ""
      ],
      [
        "2026-12-28",
        "19:00",
        ""
      ],
      [
        "2026-12-29",
        "14:00",
        ""
      ],
      [
        "2026-12-29",
        "19:00",
        ""
      ],
      [
        "2026-12-30",
        "14:00",
        ""
      ],
      [
        "2026-12-30",
        "19:00",
        ""
      ],
      [
        "2027-01-02",
        "14:30",
        ""
      ],
      [
        "2027-01-02",
        "19:00",
        ""
      ],
      [
        "2027-01-03",
        "13:00",
        ""
      ],
      [
        "2027-01-03",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已核实 32 场，含加演场次。请向剧院确认余票。",
    "access": "含频闪灯光、烟雾、道具枪及枪声。",
    "verifiedAt": "2026-12-25",
    "image": "https://foundation-prod.imgix.net/shows/headers/capitol-nutcracker-thumbnail.png",
    "imageCredit": "官方宣传图 © Capitol Theatre",
    "dateNote": "剧院确认加演至 2027 年 1 月 3 日。",
    "evidenceUrls": [
      "https://www.ticketmaster.com.au/the-nutcracker-haymarket-04-12-2026/event/1300650B88CD17BC",
      "https://www.capitoltheatre.com.au/the-nutcracker"
    ]
  },
  {
    "id": "moulin-rouge-the-musical",
    "title": "Moulin Rouge! The Musical",
    "genre": "音乐剧",
    "scale": "商业巡演",
    "venue": "lyric",
    "company": "GLOBAL CREATURES",
    "start": "2027-03-09",
    "end": "2027-05-30",
    "price": null,
    "priceText": "票价及余票见剧院官网",
    "priceNote": "购票前请核对场次与票种。",
    "duration": "155 分钟，含 20 分钟中场",
    "desc": "巴兹·鲁赫曼的电影《红磨坊》被搬上音乐剧舞台。七十多首跨越一百六十年的歌曲交织在一起，唱出关于自由、美与爱的故事。",
    "source": "https://www.sydneylyric.com.au/moulin-rouge-the-musical",
    "booking": "https://www.sydneylyric.com.au/moulin-rouge-the-musical",
    "bookingLabel": "剧院购票信息",
    "sessions": [
      [
        "2027-03-09",
        "19:00",
        ""
      ],
      [
        "2027-03-10",
        "19:00",
        ""
      ],
      [
        "2027-03-11",
        "19:00",
        ""
      ],
      [
        "2027-03-12",
        "19:30",
        ""
      ],
      [
        "2027-03-13",
        "14:00",
        ""
      ],
      [
        "2027-03-13",
        "19:30",
        ""
      ],
      [
        "2027-03-14",
        "15:00",
        ""
      ],
      [
        "2027-03-16",
        "19:00",
        ""
      ],
      [
        "2027-03-17",
        "19:00",
        ""
      ],
      [
        "2027-03-18",
        "19:00",
        ""
      ],
      [
        "2027-03-19",
        "19:30",
        ""
      ],
      [
        "2027-03-20",
        "14:00",
        ""
      ],
      [
        "2027-03-20",
        "19:30",
        ""
      ],
      [
        "2027-03-21",
        "15:00",
        ""
      ],
      [
        "2027-03-23",
        "19:00",
        ""
      ],
      [
        "2027-03-24",
        "13:00",
        ""
      ],
      [
        "2027-03-24",
        "19:00",
        ""
      ],
      [
        "2027-03-25",
        "19:00",
        ""
      ],
      [
        "2027-03-26",
        "19:30",
        ""
      ],
      [
        "2027-03-27",
        "14:00",
        ""
      ],
      [
        "2027-03-27",
        "19:30",
        ""
      ],
      [
        "2027-03-28",
        "15:00",
        ""
      ],
      [
        "2027-03-30",
        "19:00",
        ""
      ],
      [
        "2027-03-31",
        "13:00",
        ""
      ],
      [
        "2027-03-31",
        "19:00",
        ""
      ],
      [
        "2027-04-01",
        "19:00",
        ""
      ],
      [
        "2027-04-02",
        "19:30",
        ""
      ],
      [
        "2027-04-03",
        "14:00",
        ""
      ],
      [
        "2027-04-03",
        "19:30",
        ""
      ],
      [
        "2027-04-04",
        "15:00",
        ""
      ],
      [
        "2027-04-06",
        "19:00",
        ""
      ],
      [
        "2027-04-07",
        "13:00",
        ""
      ],
      [
        "2027-04-07",
        "19:00",
        ""
      ],
      [
        "2027-04-08",
        "19:00",
        ""
      ],
      [
        "2027-04-09",
        "19:30",
        ""
      ],
      [
        "2027-04-10",
        "14:00",
        ""
      ],
      [
        "2027-04-10",
        "19:30",
        ""
      ],
      [
        "2027-04-11",
        "15:00",
        ""
      ],
      [
        "2027-04-13",
        "19:00",
        ""
      ],
      [
        "2027-04-14",
        "13:00",
        ""
      ],
      [
        "2027-04-14",
        "19:00",
        ""
      ],
      [
        "2027-04-15",
        "19:00",
        ""
      ],
      [
        "2027-04-16",
        "19:30",
        ""
      ],
      [
        "2027-04-17",
        "14:00",
        ""
      ],
      [
        "2027-04-17",
        "19:30",
        ""
      ],
      [
        "2027-04-18",
        "15:00",
        ""
      ],
      [
        "2027-04-20",
        "19:00",
        ""
      ],
      [
        "2027-04-21",
        "13:00",
        ""
      ],
      [
        "2027-04-21",
        "19:00",
        ""
      ],
      [
        "2027-04-22",
        "19:00",
        ""
      ],
      [
        "2027-04-23",
        "19:30",
        ""
      ],
      [
        "2027-04-24",
        "14:00",
        ""
      ],
      [
        "2027-04-24",
        "19:30",
        ""
      ],
      [
        "2027-04-25",
        "15:00",
        ""
      ],
      [
        "2027-04-27",
        "19:00",
        ""
      ],
      [
        "2027-04-28",
        "13:00",
        ""
      ],
      [
        "2027-04-28",
        "19:00",
        ""
      ],
      [
        "2027-04-29",
        "19:00",
        ""
      ],
      [
        "2027-04-30",
        "19:30",
        ""
      ],
      [
        "2027-05-01",
        "14:00",
        ""
      ],
      [
        "2027-05-01",
        "19:30",
        ""
      ],
      [
        "2027-05-02",
        "15:00",
        ""
      ],
      [
        "2027-05-22",
        "14:00",
        "口述影像"
      ],
      [
        "2027-05-30",
        "15:00",
        "澳洲手语传译"
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已核实 64 场。仅显示已确认的时间，尚未覆盖全部演期。",
    "access": "5 月 22 日 14:00 提供口述影像，5 月 30 日 15:00 有澳洲手语传译。建议 12 岁以上，含频闪和烟火效果。",
    "verifiedAt": "2026-12-27",
    "image": "https://foundation-prod.imgix.net/shows/headers/mrtm---sydney-lyric-and-ticketmaster-website-assets-v1-thumbnail-2048-x-1364-px.jpg",
    "imageCredit": "官方宣传图 © Sydney Lyric",
    "evidenceUrls": [
      "https://www.sydneylyric.com.au/moulin-rouge-the-musical",
      "https://www.ticketmaster.com.au/moulin-rouge-the-musical-australia-pyrmont-09-03-2027/event/1300644C7EAE399B"
    ],
    "imageSource": "https://www.ticketmaster.com.au/moulin-rouge-the-musical-australia-pyrmont-09-03-2027/event/1300644C7EAE399B",
    "dateNote": "目前仅确认部分场次。5 月 30 日是已核实的最晚一场，最终闭幕日期待公布。"
  },
  {
    "id": "the-shark-is-broken",
    "title": "The Shark Is Broken",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "foundry",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-10-04",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "The Shark Is Broken 在Foundry Theatre上演，演期 2026-09-20 至 2026-10-04，官方售票页已公布 16 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/the-shark-is-broken-pyrmont-20-09-2026/event/13006471A64B3E55",
    "booking": "https://www.ticketmaster.com.au/the-shark-is-broken-pyrmont-20-09-2026/event/13006471A64B3E55",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "13:00",
        ""
      ],
      [
        "2026-09-23",
        "13:00",
        ""
      ],
      [
        "2026-09-23",
        "19:00",
        ""
      ],
      [
        "2026-09-24",
        "19:00",
        ""
      ],
      [
        "2026-09-25",
        "19:00",
        ""
      ],
      [
        "2026-09-26",
        "14:00",
        ""
      ],
      [
        "2026-09-26",
        "19:00",
        ""
      ],
      [
        "2026-09-27",
        "13:00",
        ""
      ],
      [
        "2026-09-27",
        "18:00",
        ""
      ],
      [
        "2026-09-30",
        "13:00",
        ""
      ],
      [
        "2026-09-30",
        "19:00",
        ""
      ],
      [
        "2026-10-01",
        "19:00",
        ""
      ],
      [
        "2026-10-02",
        "19:00",
        ""
      ],
      [
        "2026-10-03",
        "14:00",
        ""
      ],
      [
        "2026-10-03",
        "19:00",
        ""
      ],
      [
        "2026-10-04",
        "13:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 16 场（2026-09-20 至 2026-10-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://foundation-prod.imgix.net/shows/headers/website-thumbnail-2048-x-1364.jpg",
    "imageSource": "https://www.foundrytheatre.com.au/the-shark-is-broken",
    "imageCredit": "官方宣传图 © Foundry Theatre"
  },
  {
    "id": "dracula-state",
    "title": "Dracula",
    "genre": "舞蹈",
    "scale": "商业巡演",
    "venue": "state",
    "company": "BIG LIVE",
    "start": "2026-09-22",
    "end": "2026-09-27",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Dracula 在State Theatre上演，演期 2026-09-22 至 2026-09-27，官方售票页已公布 8 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/dracula-sydney-22-09-2026/event/13006482A96464F1",
    "booking": "https://www.ticketmaster.com.au/dracula-sydney-22-09-2026/event/13006482A96464F1",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "19:00",
        ""
      ],
      [
        "2026-09-23",
        "19:00",
        ""
      ],
      [
        "2026-09-24",
        "19:00",
        ""
      ],
      [
        "2026-09-25",
        "19:00",
        ""
      ],
      [
        "2026-09-26",
        "14:30",
        ""
      ],
      [
        "2026-09-26",
        "19:00",
        ""
      ],
      [
        "2026-09-27",
        "13:30",
        ""
      ],
      [
        "2026-09-27",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 8 场（2026-09-22 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2025/04/29010254/750x750-2.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/dracula/",
    "imageCredit": "官方宣传图 © State Theatre"
  },
  {
    "id": "cirque-alice",
    "title": "Cirque Alice",
    "genre": "马戏",
    "scale": "商业巡演",
    "venue": "lyric",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-10-11",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Cirque Alice 在Sydney Lyric上演，演期 2026-09-25 至 2026-10-11，官方售票页已公布 21 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/cirque-alice-pyrmont-25-09-2026/event/1300650BA46823C3",
    "booking": "https://www.ticketmaster.com.au/cirque-alice-pyrmont-25-09-2026/event/1300650BA46823C3",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "19:00",
        ""
      ],
      [
        "2026-09-26",
        "13:00",
        ""
      ],
      [
        "2026-09-26",
        "19:00",
        ""
      ],
      [
        "2026-09-27",
        "13:00",
        ""
      ],
      [
        "2026-09-27",
        "18:00",
        ""
      ],
      [
        "2026-09-30",
        "13:00",
        ""
      ],
      [
        "2026-09-30",
        "19:00",
        ""
      ],
      [
        "2026-10-01",
        "19:00",
        ""
      ],
      [
        "2026-10-02",
        "19:00",
        ""
      ],
      [
        "2026-10-03",
        "13:00",
        ""
      ],
      [
        "2026-10-03",
        "19:00",
        ""
      ],
      [
        "2026-10-04",
        "13:00",
        ""
      ],
      [
        "2026-10-04",
        "18:00",
        ""
      ],
      [
        "2026-10-07",
        "13:00",
        ""
      ],
      [
        "2026-10-07",
        "19:00",
        ""
      ],
      [
        "2026-10-08",
        "19:00",
        ""
      ],
      [
        "2026-10-09",
        "19:00",
        ""
      ],
      [
        "2026-10-10",
        "13:00",
        ""
      ],
      [
        "2026-10-10",
        "19:00",
        ""
      ],
      [
        "2026-10-11",
        "13:00",
        ""
      ],
      [
        "2026-10-11",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 21 场（2026-09-25 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://foundation-prod.imgix.net/shows/headers/cirquealice-2048x1364-thumbnail.jpg",
    "imageCredit": "官方宣传图 © Sydney Lyric"
  },
  {
    "id": "bill-bailey-vaudevillean",
    "title": "Bill Bailey: Vaudevillean",
    "genre": "喜剧",
    "scale": "商业巡演",
    "venue": "state",
    "company": "BOHM",
    "start": "2026-09-28",
    "end": "2026-09-30",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Bill Bailey: Vaudevillean 在State Theatre上演，演期 2026-09-28 至 2026-09-30，官方售票页已公布 3 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/bill-bailey-vaudevillean-sydney-28-09-2026/event/1300647FACCF427E",
    "booking": "https://www.ticketmaster.com.au/bill-bailey-vaudevillean-sydney-28-09-2026/event/1300647FACCF427E",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-28",
        "20:00",
        ""
      ],
      [
        "2026-09-29",
        "20:00",
        ""
      ],
      [
        "2026-09-30",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-09-28 至 2026-09-30）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2021/05/08123300/BB-750x750-2.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/bill-bailey/",
    "imageCredit": "官方宣传图 © State Theatre"
  },
  {
    "id": "bugsy-malone",
    "title": "Bugsy Malone",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "teatro",
    "company": "",
    "start": "2026-10-02",
    "end": "2026-10-11",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Bugsy Malone 在Teatro at the Italian Forum上演，演期 2026-10-02 至 2026-10-11，官方售票页已公布 10 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/bugsy-malone-leichhardt-02-10-2026/event/250064D8959525F2",
    "booking": "https://www.ticketmaster.com.au/bugsy-malone-leichhardt-02-10-2026/event/250064D8959525F2",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-02",
        "19:00",
        ""
      ],
      [
        "2026-10-03",
        "14:00",
        ""
      ],
      [
        "2026-10-03",
        "19:30",
        ""
      ],
      [
        "2026-10-04",
        "18:00",
        ""
      ],
      [
        "2026-10-07",
        "13:00",
        ""
      ],
      [
        "2026-10-07",
        "18:00",
        ""
      ],
      [
        "2026-10-08",
        "19:00",
        ""
      ],
      [
        "2026-10-10",
        "14:00",
        ""
      ],
      [
        "2026-10-10",
        "19:30",
        ""
      ],
      [
        "2026-10-11",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 10 场（2026-10-02 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20"
  },
  {
    "id": "cirque-nouvelle",
    "title": "Cirque Nouvelle",
    "genre": "马戏",
    "scale": "商业巡演",
    "venue": "state",
    "company": "",
    "start": "2026-10-04",
    "end": "2026-10-04",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Cirque Nouvelle 在State Theatre上演，演期 2026-10-04 至 2026-10-04，官方售票页已公布 1 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/cirque-nouvelle-sydney-04-10-2026/event/1300646F8C86346A",
    "booking": "https://www.ticketmaster.com.au/cirque-nouvelle-sydney-04-10-2026/event/1300646F8C86346A",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-04",
        "17:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-10-04 至 2026-10-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20"
  },
  {
    "id": "aaron-chen-technology",
    "title": "Aaron Chen - Technology",
    "genre": "喜剧",
    "scale": "商业巡演",
    "venue": "state",
    "company": "LIVE NATION AUSTRALIA",
    "start": "2026-10-07",
    "end": "2026-10-14",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Aaron Chen - Technology 在State Theatre上演，演期 2026-10-07 至 2026-10-14，官方售票页已公布 3 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/aaron-chen-technology-sydney-07-10-2026/event/130064F7C80D69F9",
    "booking": "https://www.ticketmaster.com.au/aaron-chen-technology-sydney-07-10-2026/event/130064F7C80D69F9",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-07",
        "19:30",
        ""
      ],
      [
        "2026-10-08",
        "19:30",
        ""
      ],
      [
        "2026-10-14",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-10-07 至 2026-10-14）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2023/11/31110543/aaron_clean_750x750.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/aaron-chen/",
    "imageCredit": "官方宣传图 © State Theatre"
  },
  {
    "id": "carousel",
    "title": "Carousel",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "foundry",
    "company": "",
    "start": "2026-10-15",
    "end": "2026-10-18",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Carousel 在Foundry Theatre上演，演期 2026-10-15 至 2026-10-18，官方售票页已公布 6 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/carousel-pyrmont-15-10-2026/event/130064ACD9F7918A",
    "booking": "https://www.ticketmaster.com.au/carousel-pyrmont-15-10-2026/event/130064ACD9F7918A",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-15",
        "19:00",
        ""
      ],
      [
        "2026-10-16",
        "19:00",
        ""
      ],
      [
        "2026-10-17",
        "13:00",
        ""
      ],
      [
        "2026-10-17",
        "19:00",
        ""
      ],
      [
        "2026-10-18",
        "13:00",
        ""
      ],
      [
        "2026-10-18",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 6 场（2026-10-15 至 2026-10-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://foundation-prod.imgix.net/shows/headers/carousel-2048x1364-foundry-01-thumbnail.jpg",
    "imageSource": "https://www.foundrytheatre.com.au/carousel",
    "imageCredit": "官方宣传图 © Foundry Theatre"
  },
  {
    "id": "morgan-jay-the-goofy-guy-tour",
    "title": "Morgan Jay: The Goofy Guy Tour",
    "genre": "喜剧",
    "scale": "商业巡演",
    "venue": "state",
    "company": "Morgan Jay",
    "start": "2026-10-18",
    "end": "2026-10-18",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Morgan Jay: The Goofy Guy Tour 在State Theatre上演，演期 2026-10-18 至 2026-10-18，官方售票页已公布 2 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/morgan-jay-the-goofy-guy-tour-sydney-18-10-2026/event/1300638AA2CF757F",
    "booking": "https://www.ticketmaster.com.au/morgan-jay-the-goofy-guy-tour-sydney-18-10-2026/event/1300638AA2CF757F",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-18",
        "16:00",
        ""
      ],
      [
        "2026-10-18",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-10-18 至 2026-10-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2025/12/13211824/MJ-SYD-750x750-1.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/morgan-jay/",
    "imageCredit": "官方宣传图 © State Theatre"
  },
  {
    "id": "kitty-flanagan-glad-game",
    "title": "Kitty Flanagan: Glad Game",
    "genre": "喜剧",
    "scale": "商业巡演",
    "venue": "state",
    "company": "A-LIST ENTERTAINMENT",
    "start": "2026-10-23",
    "end": "2026-10-31",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Kitty Flanagan: Glad Game 在State Theatre上演，演期 2026-10-23 至 2026-10-31，官方售票页已公布 4 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/kitty-flanagan-glad-game-sydney-23-10-2026/event/1300646CCFC76D97",
    "booking": "https://www.ticketmaster.com.au/kitty-flanagan-glad-game-sydney-23-10-2026/event/1300646CCFC76D97",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-23",
        "20:00",
        ""
      ],
      [
        "2026-10-24",
        "20:00",
        ""
      ],
      [
        "2026-10-30",
        "20:00",
        ""
      ],
      [
        "2026-10-31",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-10-23 至 2026-10-31）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/03/13082557/KittyFlanagan_GladGame_750x750.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/kitty-flanagan/",
    "imageCredit": "官方宣传图 © State Theatre"
  },
  {
    "id": "lawrence-mooney-full-moon-party",
    "title": "Lawrence Mooney: Full Moon Party",
    "genre": "喜剧",
    "scale": "商业巡演",
    "venue": "state",
    "company": "A-LIST ENTERTAINMENT",
    "start": "2026-11-06",
    "end": "2026-11-06",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Lawrence Mooney: Full Moon Party 在State Theatre上演，演期 2026-11-06 至 2026-11-06，官方售票页已公布 1 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/lawrence-mooney-full-moon-party-sydney-06-11-2026/event/130064A5E60A88A0",
    "booking": "https://www.ticketmaster.com.au/lawrence-mooney-full-moon-party-sydney-06-11-2026/event/130064A5E60A88A0",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-11-06",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-11-06 至 2026-11-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/05/17224232/LawrenceMooney_FullMoonParty_750x750.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/lawrence-mooney/",
    "imageCredit": "官方宣传图 © State Theatre"
  },
  {
    "id": "greg-davies-full-fat-legend",
    "title": "Greg Davies: Full Fat Legend",
    "genre": "喜剧",
    "scale": "商业巡演",
    "venue": "state",
    "company": "BOHM",
    "start": "2026-11-07",
    "end": "2026-11-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Greg Davies: Full Fat Legend 在State Theatre上演，演期 2026-11-07 至 2026-11-09，官方售票页已公布 3 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/greg-davies-full-fat-legend-sydney-07-11-2026/event/13006454AF2999C8",
    "booking": "https://www.ticketmaster.com.au/greg-davies-full-fat-legend-sydney-07-11-2026/event/13006454AF2999C8",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-11-07",
        "20:00",
        ""
      ],
      [
        "2026-11-08",
        "20:00",
        ""
      ],
      [
        "2026-11-09",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-11-07 至 2026-11-09）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/02/25104948/GregDavies25-StateTheatre-750x750-TF.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/greg-davies/",
    "imageCredit": "官方宣传图 © State Theatre"
  },
  {
    "id": "dara-o-briain-re-creation",
    "title": "Dara O Briain - Re:Creation",
    "genre": "喜剧",
    "scale": "商业巡演",
    "venue": "state",
    "company": "BOHM",
    "start": "2026-11-11",
    "end": "2026-11-11",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Dara O Briain - Re:Creation 在State Theatre上演，演期 2026-11-11 至 2026-11-11，官方售票页已公布 1 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/dara-o-briain-recreation-sydney-11-11-2026/event/130064DED6625A08",
    "booking": "https://www.ticketmaster.com.au/dara-o-briain-recreation-sydney-11-11-2026/event/130064DED6625A08",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-11-11",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-11-11 至 2026-11-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2023/08/06134615/DaraOBriain2026-StateTheatre-750x750-TF.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/dara-o-briain/",
    "imageCredit": "官方宣传图 © State Theatre"
  },
  {
    "id": "whispering-jack-the-john-farnham-musical",
    "title": "Whispering Jack: The John Farnham Musical",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "roslynpacker",
    "company": "",
    "start": "2026-11-15",
    "end": "2027-01-03",
    "price": null,
    "priceText": "成人票 A$160–260",
    "priceNote": "12 月 27 日剧院标为售罄，可能临时放票。",
    "duration": "约 150 分钟，含中场休息",
    "desc": "1986 年，约翰·法纳姆在墨尔本郊区的一间车库里和新乐队录制专辑。这部音乐剧回到他事业的转折点，讲述一位为生计发愁的父亲如何重新赢得听众。",
    "source": "https://www.sydneytheatre.com.au/whats-on/2026/productions/whispering-jack",
    "booking": "https://www.sydneytheatre.com.au/whats-on/2026/productions/whispering-jack",
    "bookingLabel": "剧院购票信息",
    "sessions": [
      [
        "2026-11-15",
        "19:30",
        ""
      ],
      [
        "2026-11-17",
        "19:30",
        ""
      ],
      [
        "2026-11-18",
        "19:30",
        ""
      ],
      [
        "2026-11-19",
        "19:30",
        ""
      ],
      [
        "2026-11-20",
        "19:30",
        ""
      ],
      [
        "2026-11-21",
        "13:30",
        ""
      ],
      [
        "2026-11-21",
        "19:30",
        ""
      ],
      [
        "2026-11-22",
        "18:00",
        ""
      ],
      [
        "2026-11-24",
        "19:30",
        ""
      ],
      [
        "2026-11-25",
        "19:30",
        ""
      ],
      [
        "2026-11-26",
        "19:30",
        ""
      ],
      [
        "2026-11-27",
        "19:30",
        ""
      ],
      [
        "2026-11-28",
        "13:30",
        ""
      ],
      [
        "2026-11-28",
        "19:30",
        ""
      ],
      [
        "2026-11-29",
        "13:00",
        ""
      ],
      [
        "2026-11-29",
        "18:00",
        ""
      ],
      [
        "2026-12-01",
        "18:30",
        ""
      ],
      [
        "2026-12-02",
        "19:30",
        ""
      ],
      [
        "2026-12-03",
        "19:30",
        ""
      ],
      [
        "2026-12-04",
        "19:30",
        ""
      ],
      [
        "2026-12-05",
        "13:30",
        ""
      ],
      [
        "2026-12-05",
        "19:30",
        ""
      ],
      [
        "2026-12-06",
        "13:00",
        ""
      ],
      [
        "2026-12-06",
        "18:00",
        ""
      ],
      [
        "2026-12-09",
        "13:00",
        ""
      ],
      [
        "2026-12-09",
        "19:30",
        ""
      ],
      [
        "2026-12-10",
        "19:30",
        ""
      ],
      [
        "2026-12-11",
        "19:30",
        ""
      ],
      [
        "2026-12-12",
        "13:30",
        ""
      ],
      [
        "2026-12-12",
        "19:30",
        ""
      ],
      [
        "2026-12-13",
        "13:00",
        ""
      ],
      [
        "2026-12-13",
        "18:00",
        ""
      ],
      [
        "2026-12-15",
        "18:30",
        ""
      ],
      [
        "2026-12-16",
        "19:30",
        ""
      ],
      [
        "2026-12-17",
        "19:30",
        ""
      ],
      [
        "2026-12-18",
        "19:30",
        ""
      ],
      [
        "2026-12-19",
        "13:30",
        ""
      ],
      [
        "2026-12-19",
        "19:30",
        ""
      ],
      [
        "2026-12-20",
        "13:00",
        ""
      ],
      [
        "2026-12-20",
        "18:00",
        ""
      ],
      [
        "2026-12-22",
        "18:30",
        ""
      ],
      [
        "2026-12-23",
        "13:00",
        ""
      ],
      [
        "2026-12-23",
        "19:30",
        ""
      ],
      [
        "2026-12-24",
        "13:00",
        ""
      ],
      [
        "2026-12-26",
        "13:30",
        ""
      ],
      [
        "2026-12-26",
        "19:30",
        ""
      ],
      [
        "2026-12-27",
        "13:00",
        ""
      ],
      [
        "2026-12-27",
        "18:00",
        ""
      ],
      [
        "2026-12-29",
        "18:30",
        ""
      ],
      [
        "2026-12-30",
        "13:00",
        ""
      ],
      [
        "2026-12-30",
        "19:30",
        ""
      ],
      [
        "2026-12-31",
        "13:00",
        ""
      ],
      [
        "2027-01-01",
        "19:30",
        ""
      ],
      [
        "2027-01-02",
        "13:30",
        ""
      ],
      [
        "2027-01-02",
        "19:30",
        ""
      ],
      [
        "2027-01-03",
        "13:00",
        ""
      ],
      [
        "2027-01-03",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已核实 57 场。仅显示已确认的时间，尚未覆盖全部演期。",
    "access": "含强烈音效、烟雾、粗口及烟酒和药物使用情节。",
    "verifiedAt": "2026-12-27",
    "evidenceUrls": [
      "https://www.sydneytheatre.com.au/whats-on/2026/productions/whispering-jack",
      "https://www.ticketmaster.com.au/whispering-jack-the-john-farnham-musical-millers-point-26-11-2026/event/1300643BDB3C92AD"
    ],
    "imageSource": "https://www.ticketmaster.com.au/whispering-jack-the-john-farnham-musical-millers-point-26-11-2026/event/1300643BDB3C92AD"
  },
  {
    "id": "the-addams-family",
    "title": "The Addams Family",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "teatro",
    "company": "",
    "start": "2026-11-17",
    "end": "2026-12-06",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "The Addams Family 在Teatro at the Italian Forum上演，演期 2026-11-17 至 2026-12-06，官方售票页已公布 20 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/the-addams-family-leichhardt-17-11-2026/event/25006518E98F498E",
    "booking": "https://www.ticketmaster.com.au/the-addams-family-leichhardt-17-11-2026/event/25006518E98F498E",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-11-17",
        "19:00",
        ""
      ],
      [
        "2026-11-18",
        "19:00",
        ""
      ],
      [
        "2026-11-19",
        "19:00",
        ""
      ],
      [
        "2026-11-21",
        "14:00",
        ""
      ],
      [
        "2026-11-21",
        "19:30",
        ""
      ],
      [
        "2026-11-22",
        "13:00",
        ""
      ],
      [
        "2026-11-22",
        "18:00",
        ""
      ],
      [
        "2026-11-24",
        "19:00",
        ""
      ],
      [
        "2026-11-25",
        "19:00",
        ""
      ],
      [
        "2026-11-26",
        "19:00",
        ""
      ],
      [
        "2026-11-27",
        "19:30",
        ""
      ],
      [
        "2026-11-28",
        "14:00",
        ""
      ],
      [
        "2026-11-28",
        "19:30",
        ""
      ],
      [
        "2026-11-29",
        "13:00",
        ""
      ],
      [
        "2026-12-02",
        "19:00",
        ""
      ],
      [
        "2026-12-03",
        "19:00",
        ""
      ],
      [
        "2026-12-04",
        "19:30",
        ""
      ],
      [
        "2026-12-05",
        "14:00",
        ""
      ],
      [
        "2026-12-05",
        "19:30",
        ""
      ],
      [
        "2026-12-06",
        "13:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 20 场（2026-11-17 至 2026-12-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20"
  },
  {
    "id": "carl-barron-just-wondering-why",
    "title": "Carl Barron: Just Wondering Why",
    "genre": "喜剧",
    "scale": "商业巡演",
    "venue": "state",
    "company": "Carl Barron",
    "start": "2026-11-17",
    "end": "2026-12-13",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Carl Barron: Just Wondering Why 在State Theatre上演，演期 2026-11-17 至 2026-12-13，官方售票页已公布 13 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/carl-barron-just-wondering-why-sydney-17-11-2026/event/130063737A914DC7",
    "booking": "https://www.ticketmaster.com.au/carl-barron-just-wondering-why-sydney-17-11-2026/event/130063737A914DC7",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-11-17",
        "20:00",
        ""
      ],
      [
        "2026-11-18",
        "20:00",
        ""
      ],
      [
        "2026-11-20",
        "20:00",
        ""
      ],
      [
        "2026-11-21",
        "20:00",
        ""
      ],
      [
        "2026-11-22",
        "17:00",
        ""
      ],
      [
        "2026-11-24",
        "20:00",
        ""
      ],
      [
        "2026-11-25",
        "20:00",
        ""
      ],
      [
        "2026-11-27",
        "20:00",
        ""
      ],
      [
        "2026-11-28",
        "20:00",
        ""
      ],
      [
        "2026-11-29",
        "17:00",
        ""
      ],
      [
        "2026-12-11",
        "20:00",
        ""
      ],
      [
        "2026-12-12",
        "20:00",
        ""
      ],
      [
        "2026-12-13",
        "17:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 13 场（2026-11-17 至 2026-12-13）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2025/10/16133112/CarlBarron_JustWonderingWhy_750x750.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/carl-barron/",
    "imageCredit": "官方宣传图 © State Theatre"
  },
  {
    "id": "the-christmas-spectacular",
    "title": "THE CHRISTMAS SPECTACULAR",
    "genre": "马戏",
    "scale": "商业巡演",
    "venue": "state",
    "company": "BOYD PRODUCTIONS",
    "start": "2026-12-19",
    "end": "2026-12-20",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "Ticketmaster 接口未返回票价，未作估算。",
    "duration": "",
    "desc": "THE CHRISTMAS SPECTACULAR 在State Theatre上演，演期 2026-12-19 至 2026-12-20，官方售票页已公布 4 场。本条目由 Ticketmaster 官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/the-christmas-spectacular-sydney-19-12-2026/event/13006505C5D94750",
    "booking": "https://www.ticketmaster.com.au/the-christmas-spectacular-sydney-19-12-2026/event/13006505C5D94750",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-12-19",
        "14:00",
        ""
      ],
      [
        "2026-12-19",
        "18:30",
        ""
      ],
      [
        "2026-12-20",
        "14:00",
        ""
      ],
      [
        "2026-12-20",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-12-19 至 2026-12-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2024/08/29114509/State_tile_750x750px.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/christmas-spectacular/",
    "imageCredit": "官方宣传图 © State Theatre"
  },
  {
    "id": "2026-sydney-comedy-revue",
    "title": "2026 Sydney Comedy Revue",
    "genre": "喜剧",
    "scale": "商业巡演",
    "venue": "state",
    "company": "Sydney Comedy Revue",
    "start": "2026-12-29",
    "end": "2026-12-29",
    "price": null,
    "priceText": "票价及余票见剧院官网",
    "priceNote": "购票前请核对场次与票种。",
    "duration": "约 125 分钟，含中场",
    "desc": "年底的喜剧拼盘由文斯·索伦蒂、扮演艾菲的玛丽·库斯塔斯和多位澳大利亚单口喜剧演员同台演出，节目包括政治讽刺和人物模仿。",
    "source": "https://www.statetheatre.com.au/show-calendar/sydney-comedy-revue/",
    "booking": "https://www.statetheatre.com.au/show-calendar/sydney-comedy-revue/",
    "bookingLabel": "剧院购票信息",
    "sessions": [
      [
        "2026-12-29",
        "20:30",
        ""
      ]
    ],
    "sessionsComplete": true,
    "schedule": "已核实 1 场。",
    "access": "仅限 18 岁以上。20:30 开演，含粗口和成人内容。",
    "verifiedAt": "2026-12-27",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/07/28221958/ST_DIG_750x750_V1-copy.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/sydney-comedy-revue/",
    "imageCredit": "官方宣传图 © State Theatre",
    "evidenceUrls": [
      "https://www.statetheatre.com.au/show-calendar/sydney-comedy-revue/",
      "https://www.ticketmaster.com.au/2026-sydney-comedy-revue-sydney-29-12-2026/event/130064F4C4B7472C"
    ]
  },
  {
    "id": "matt-mathews-not-what-i-ordered-world-tour",
    "title": "Matt Mathews: Not What I Ordered World Tour",
    "genre": "喜剧",
    "scale": "商业巡演",
    "venue": "state",
    "company": "LIVE NATION AUSTRALIA",
    "start": "2027-01-14",
    "end": "2027-01-15",
    "price": null,
    "priceText": "票价及余票见剧院官网",
    "priceNote": "购票前请核对场次与票种。",
    "duration": "请查剧院公告",
    "desc": "马特·马修斯从小镇风波讲到追梦路上那些尴尬的偶遇，拿计划赶不上变化的日子开涮。",
    "source": "https://www.statetheatre.com.au/show-calendar/matt-mathews/",
    "booking": "https://www.statetheatre.com.au/show-calendar/matt-mathews/",
    "bookingLabel": "剧院购票信息",
    "sessions": [
      [
        "2027-01-14",
        "19:00",
        ""
      ],
      [
        "2027-01-15",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": true,
    "schedule": "已核实 2 场。",
    "access": "现场有专业拍摄。19:00 开演。",
    "verifiedAt": "2026-12-27",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/05/17231941/MATTMATHEWS-750x750-Clean.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/matt-mathews/",
    "imageCredit": "官方宣传图 © State Theatre",
    "evidenceUrls": [
      "https://www.statetheatre.com.au/show-calendar/matt-mathews/",
      "https://www.ticketmaster.com.au/matt-mathews-not-what-i-ordered-sydney-14-01-2027/event/130064AEA9667931"
    ]
  },
  {
    "id": "troy-hawke-never-stop-never-change",
    "title": "Troy Hawke - Never Stop, Never Change!",
    "genre": "喜剧",
    "scale": "商业巡演",
    "venue": "state",
    "company": "LIVE NATION AUSTRALIA",
    "start": "2027-01-23",
    "end": "2027-01-23",
    "price": null,
    "priceText": "票价及余票见剧院官网",
    "priceNote": "购票前请核对场次与票种。",
    "duration": "约 110 分钟，含中场",
    "desc": "特洛伊·霍克遇上了脾气暴躁的保安，他的赞美也总让人摸不着头脑。这场单口喜剧搜罗了线上线下的沟通误会。",
    "source": "https://www.statetheatre.com.au/show-calendar/troy-hawke/",
    "booking": "https://www.statetheatre.com.au/show-calendar/troy-hawke/",
    "bookingLabel": "剧院购票信息",
    "sessions": [
      [
        "2027-01-23",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": true,
    "schedule": "已核实 1 场。",
    "access": "限 14 岁以上。19:30 暖场，20:10 主演登台。",
    "verifiedAt": "2026-12-27",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/05/28115604/TH-SYD-750x750-1.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/troy-hawke/",
    "imageCredit": "官方宣传图 © State Theatre",
    "evidenceUrls": [
      "https://www.statetheatre.com.au/show-calendar/troy-hawke/",
      "https://www.ticketmaster.com.au/troy-hawke-never-stop-never-change-sydney-23-01-2027/event/130064BA8CD022EE"
    ]
  },
  {
    "id": "randy-feltface-gimmick",
    "title": "Randy Feltface - Gimmick",
    "genre": "喜剧",
    "scale": "商业巡演",
    "venue": "state",
    "company": "TEG AUSTRALIA",
    "start": "2027-02-09",
    "end": "2027-02-09",
    "price": null,
    "priceText": "票价及余票见剧院官网",
    "priceNote": "购票前请核对场次与票种。",
    "duration": "约 90 分钟",
    "desc": "兰迪·费尔特费斯决定接下别人送给他的“噱头”标签。这一次，他干脆把舞台留给一连串荒诞的笑话。",
    "source": "https://www.statetheatre.com.au/show-calendar/randy-feltface/",
    "booking": "https://www.statetheatre.com.au/show-calendar/randy-feltface/",
    "bookingLabel": "剧院购票信息",
    "sessions": [
      [
        "2027-02-09",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": true,
    "schedule": "已核实 1 场。",
    "access": "19:30 布罗迪·斯努克暖场，19:50 主演登台。",
    "verifiedAt": "2026-12-27",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/08/30153457/RandyFeltface_750x750_image.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/randy-feltface/",
    "imageCredit": "官方宣传图 © State Theatre",
    "evidenceUrls": [
      "https://www.statetheatre.com.au/show-calendar/randy-feltface/",
      "https://www.ticketmaster.com.au/randy-feltface-gimmick-sydney-09-02-2027/event/130065188EBE167C"
    ]
  },
  {
    "id": "monty-python-s-spamalot",
    "title": "Monty Python's Spamalot",
    "genre": "音乐剧",
    "scale": "商业巡演",
    "venue": "sydneyevent",
    "company": "",
    "start": "2026-10-15",
    "end": "2026-10-18",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Monty Python's Spamalot 在Sydney Event Centre上演，演期 2026-10-15 至 2026-10-18，已公布 7 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/monty-pythons-spamalot-pyrmont-15-10-2026/event/130064D68B193409",
    "booking": "https://www.ticketmaster.com.au/monty-pythons-spamalot-pyrmont-15-10-2026/event/130064D68B193409",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-15",
        "13:00",
        ""
      ],
      [
        "2026-10-15",
        "19:30",
        ""
      ],
      [
        "2026-10-16",
        "19:30",
        ""
      ],
      [
        "2026-10-17",
        "14:00",
        ""
      ],
      [
        "2026-10-17",
        "19:30",
        ""
      ],
      [
        "2026-10-18",
        "11:00",
        ""
      ],
      [
        "2026-10-18",
        "16:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 7 场（2026-10-15 至 2026-10-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20"
  },
  {
    "id": "er-gou-a-dog-named-love",
    "title": "Er Gou, \"A Dog Named Love\"",
    "genre": "喜剧",
    "scale": "商业巡演",
    "venue": "sydneyevent",
    "company": "Er Gou",
    "start": "2026-11-13",
    "end": "2026-11-13",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Er Gou, \"A Dog Named Love\" 在Sydney Event Centre上演，演期 2026-11-13 至 2026-11-13，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/er-gou-a-dog-named-love-pyrmont-13-11-2026/event/130064F8AFB169E8",
    "booking": "https://www.ticketmaster.com.au/er-gou-a-dog-named-love-pyrmont-13-11-2026/event/130064F8AFB169E8",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-11-13",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-11-13 至 2026-11-13）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20"
  },
  {
    "id": "thomas-green-brainstorm-2nd-show",
    "title": "Thomas Green - Brainstorm | 2nd Show",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "Thomas Green",
    "start": "2027-03-11",
    "end": "2027-03-11",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "60 分钟",
    "desc": "托马斯·格林在一次自我发现后，开始梳理自己如何一次次被突如其来的念头带离原来的计划。",
    "source": "https://www.moshtix.com.au/v2/event/thomas-green-brainstorm-2nd-show/197021",
    "booking": "https://www.moshtix.com.au/v2/event/thomas-green-brainstorm-2nd-show/197021",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-03-11",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": true,
    "schedule": "本票对应 19:00 场，其他场次另售。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-31",
    "evidenceUrls": [
      "https://www.moshtix.com.au/v2/event/thomas-green-brainstorm-2nd-show/197021",
      "https://www.factorytheatre.com.au/event/thomas-green/"
    ]
  },
  {
    "id": "thomas-green-brainstorm",
    "title": "Thomas Green - Brainstorm",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "Thomas Green",
    "start": "2027-03-13",
    "end": "2027-03-13",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "60 分钟",
    "desc": "托马斯·格林在一次自我发现后，开始梳理自己如何一次次被突如其来的念头带离原来的计划。",
    "source": "https://www.moshtix.com.au/v2/event/thomas-green-brainstorm/196626",
    "booking": "https://www.moshtix.com.au/v2/event/thomas-green-brainstorm/196626",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-03-13",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": true,
    "schedule": "本票对应 19:00 场，其他场次另售。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-31",
    "evidenceUrls": [
      "https://www.moshtix.com.au/v2/event/thomas-green-brainstorm/196626",
      "https://www.factorytheatre.com.au/event/thomas-green/"
    ]
  },
  {
    "id": "chris-marlton-global-financial-chysalis",
    "title": "Chris Marlton - Global Financial Chysalis",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-27",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Chris Marlton - Global Financial Chysalis 在Factory Theatre上演，演期 2026-09-26 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/chris-marlton-global-financial-chysalis/",
    "booking": "https://sydneyfringe.com/events/chris-marlton-global-financial-chysalis/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "20:00",
        ""
      ],
      [
        "2026-09-27",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/09-07-2026-045201-5825.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "nat-s-what-i-reckon-practice-at-the-bistro-work-in-progress",
    "title": "NAT'S WHAT I RECKON - PRACTICE AT THE BISTRO (WORK IN PROGRESS)",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-25",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "NAT'S WHAT I RECKON - PRACTICE AT THE BISTRO (WORK IN PROGRESS) 在Factory Theatre上演，演期 2026-09-25 至 2026-09-25，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/nats-what-i-reckon/",
    "booking": "https://sydneyfringe.com/events/nats-what-i-reckon/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-25 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-26-2026-052342-9042.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "burlesque-with-evana-de-lune",
    "title": "Burlesque with Evana De Lune",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-26",
    "price": 80,
    "priceText": "A$80 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 120 分钟",
    "desc": "Burlesque with Evana De Lune 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-26 至 2026-09-26，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/burlesque-with-evana-de-lune/",
    "booking": "https://sydneyfringe.com/events/burlesque-with-evana-de-lune/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-26 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Virago",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2025-160608-7662.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "blow-bubble-cabaret-for-grown-ups",
    "title": "BLOW: Bubble Cabaret for Grown Ups",
    "genre": "马戏",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-13",
    "end": "2026-09-13",
    "price": 33,
    "priceText": "A$33 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "BLOW: Bubble Cabaret for Grown Ups 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-13 至 2026-09-13，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/blow-bubble-cabaret-for-grown-ups/",
    "booking": "https://sydneyfringe.com/events/blow-bubble-cabaret-for-grown-ups/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-13",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-13 至 2026-09-13）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Virago",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-12-2026-143223-2883.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "bubble-show-in-space",
    "title": "Bubble Show in Space",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-13",
    "end": "2026-09-13",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Bubble Show in Space 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-13 至 2026-09-13，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/bubble-show-in-space/",
    "booking": "https://sydneyfringe.com/events/bubble-show-in-space/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-13",
        "12:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-13 至 2026-09-13）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Virago",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-12-2026-161837-5566.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "left-of-centre",
    "title": "Left of Centre",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-10-09",
    "end": "2026-10-09",
    "price": 40,
    "priceText": "A$40 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Left of Centre 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-10-09 至 2026-10-09，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/left-of-centre/",
    "booking": "https://sydneyfringe.com/events/left-of-centre/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-09",
        "18:50",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-10-09 至 2026-10-09）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-12-2026-061436-6504.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "carly-electric-back-in-my-box",
    "title": "Carly Electric - Back In My Box",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-02",
    "end": "2026-10-03",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Carly Electric - Back In My Box 在Factory Theatre上演，演期 2026-10-02 至 2026-10-03，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/carly-electric-back-in-my-box/",
    "booking": "https://sydneyfringe.com/events/carly-electric-back-in-my-box/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-02",
        "19:00",
        ""
      ],
      [
        "2026-10-03",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-10-02 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-20-2026-081415-4344.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "dan-rath-wip-the-comedy-store",
    "title": "Dan Rath – WIP @ The Comedy Store",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "comedystore",
    "company": "",
    "start": "2026-10-01",
    "end": "2026-10-01",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Dan Rath – WIP @ The Comedy Store 在The Comedy Store上演，演期 2026-10-01 至 2026-10-01，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/dan-rath-wip-the-comedy-store/",
    "booking": "https://sydneyfringe.com/events/dan-rath-wip-the-comedy-store/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-01",
        "19:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-10-01 至 2026-10-01）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-03-2026-052247-8119.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "outback-rhapsody-stand-up-tour",
    "title": "Outback Rhapsody - Stand-up Tour",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "chippo",
    "company": "",
    "start": "2026-09-17",
    "end": "2026-09-17",
    "price": 59,
    "priceText": "A$59 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Outback Rhapsody - Stand-up Tour 在The Chippo Hotel上演，演期 2026-09-17 至 2026-09-17，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/outback-rhapsody-stand-up-tour/",
    "booking": "https://sydneyfringe.com/events/outback-rhapsody-stand-up-tour/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-17",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-17 至 2026-09-17）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-30-2026-125835-8339.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "fresh-laundry",
    "title": "Fresh Laundry",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 18,
    "priceText": "A$18 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "Fresh Laundry 在Newtown Hotel上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/fresh-laundry/",
    "booking": "https://sydneyfringe.com/events/fresh-laundry/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "19:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-30-2026-083509-2557.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "wonder-mama-s-pop-art-cabaret",
    "title": "Wonder Mama's Pop/Art Cabaret",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-18",
    "end": "2026-09-18",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 40 分钟",
    "desc": "Wonder Mama's Pop/Art Cabaret 在Qtopia Sydney上演，演期 2026-09-18 至 2026-09-18，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/wonder-mamas-pop-art-cabaret/",
    "booking": "https://sydneyfringe.com/events/wonder-mamas-pop-art-cabaret/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-18 至 2026-09-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Substation",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-31-2026-114953-6707.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "blast-lab-science",
    "title": "BLAST LAB Science",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-10-11",
    "price": 33,
    "priceText": "A$33 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "BLAST LAB Science 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-26 至 2026-10-11，已公布 10 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/blast-lab-science/",
    "booking": "https://sydneyfringe.com/events/blast-lab-science/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "13:30",
        ""
      ],
      [
        "2026-09-27",
        "13:30",
        ""
      ],
      [
        "2026-09-28",
        "13:30",
        ""
      ],
      [
        "2026-10-05",
        "13:30",
        ""
      ],
      [
        "2026-10-06",
        "13:30",
        ""
      ],
      [
        "2026-10-07",
        "13:30",
        ""
      ],
      [
        "2026-10-08",
        "13:30",
        ""
      ],
      [
        "2026-10-09",
        "13:30",
        ""
      ],
      [
        "2026-10-10",
        "13:30",
        ""
      ],
      [
        "2026-10-11",
        "13:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 10 场（2026-09-26 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-18-2026-063450-3605.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "academy-of-magic-wonderland-magic-school",
    "title": "Academy of Magic: Wonderland Magic School",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-10-08",
    "end": "2026-10-11",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Academy of Magic: Wonderland Magic School 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-10-08 至 2026-10-11，已公布 4 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/academy-of-magic/",
    "booking": "https://sydneyfringe.com/events/academy-of-magic/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-08",
        "14:50",
        ""
      ],
      [
        "2026-10-09",
        "14:50",
        ""
      ],
      [
        "2026-10-10",
        "14:50",
        ""
      ],
      [
        "2026-10-11",
        "14:50",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-10-08 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-22-2026-011552-4202.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "she-s-no-joke",
    "title": "She's No Joke",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "comedystore",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-26",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "She's No Joke 在The Comedy Store上演，演期 2026-09-26 至 2026-09-26，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/shes-no-joke/",
    "booking": "https://sydneyfringe.com/events/shes-no-joke/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-26 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-09-2026-042940-7362.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "cassie-workman-you-are-here-encore",
    "title": "Cassie Workman - You Are Here - Encore",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-03",
    "end": "2026-10-03",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Cassie Workman - You Are Here - Encore 在Factory Theatre上演，演期 2026-10-03 至 2026-10-03，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/cassie-workman-you-are-here-encore/",
    "booking": "https://sydneyfringe.com/events/cassie-workman-you-are-here-encore/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-03",
        "19:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-10-03 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-07-2026-015207-3924.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "mr-snotbottom-s-stinky-silly-show",
    "title": "Mr Snotbottom’s Stinky Silly Show",
    "genre": "亲子剧",
    "scale": "专业制作",
    "venue": "darlingquarter",
    "company": "",
    "start": "2026-10-01",
    "end": "2026-10-03",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Mr Snotbottom’s Stinky Silly Show 在Darling Quarter Theatre上演，演期 2026-10-01 至 2026-10-03，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/mr-snotbottom/",
    "booking": "https://sydneyfringe.com/events/mr-snotbottom/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-01",
        "14:00",
        ""
      ],
      [
        "2026-10-02",
        "14:00",
        ""
      ],
      [
        "2026-10-03",
        "14:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-10-01 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-29-2026-074731-9027.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "dipping-sauce-and-friends",
    "title": "Dipping Sauce and Friends",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-27",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Dipping Sauce and Friends 在Factory Theatre上演，演期 2026-09-26 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/dipping-sauce-and-friends/",
    "booking": "https://sydneyfringe.com/events/dipping-sauce-and-friends/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "20:00",
        ""
      ],
      [
        "2026-09-27",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-22-2026-054324-1936.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "ponpon-huang-how-dare-you",
    "title": "Ponpon Huang: How Dare You – 看你好不好？",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "comedystore",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-26",
    "price": 39,
    "priceText": "A$39 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 90 分钟",
    "desc": "Ponpon Huang: How Dare You – 看你好不好？ 在The Comedy Store上演，演期 2026-09-24 至 2026-09-26，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/ponpon-huang-how-dare-you-%e7%9c%8b%e4%bd%a0%e5%a5%bd%e4%b8%8d%e5%a5%bd%ef%bc%9f/",
    "booking": "https://sydneyfringe.com/events/ponpon-huang-how-dare-you-%e7%9c%8b%e4%bd%a0%e5%a5%bd%e4%b8%8d%e5%a5%bd%ef%bc%9f/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "18:00",
        ""
      ],
      [
        "2026-09-25",
        "21:00",
        ""
      ],
      [
        "2026-09-26",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-09-24 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-07-2026-075300-1157.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "paul-wild-wild-by-name",
    "title": "Paul Wild - Wild By Name",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-27",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Paul Wild - Wild By Name 在Factory Theatre上演，演期 2026-09-26 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/wild-by-name/",
    "booking": "https://sydneyfringe.com/events/wild-by-name/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "17:15",
        ""
      ],
      [
        "2026-09-27",
        "16:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-24-2026-033729-7796.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "party-mix",
    "title": "Party Mix",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Party Mix 在Factory Theatre上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/party-mix/",
    "booking": "https://sydneyfringe.com/events/party-mix/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "16:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-24-2026-030639-9958.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "crazy-funny-asians",
    "title": "Crazy Funny Asians",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 33,
    "priceText": "A$33 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Crazy Funny Asians 在Newtown Hotel上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/crazy-funny-asians/",
    "booking": "https://sydneyfringe.com/events/crazy-funny-asians/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "19:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-092031-5590.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "best-of-the-fest",
    "title": "Best of the Fest",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-27",
    "price": 33,
    "priceText": "A$33 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Best of the Fest 在Newtown Hotel上演，演期 2026-09-22 至 2026-09-27，已公布 6 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/best-of-the-fest/",
    "booking": "https://sydneyfringe.com/events/best-of-the-fest/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "19:00",
        ""
      ],
      [
        "2026-09-23",
        "19:00",
        ""
      ],
      [
        "2026-09-24",
        "19:00",
        ""
      ],
      [
        "2026-09-25",
        "19:00",
        ""
      ],
      [
        "2026-09-26",
        "19:00",
        ""
      ],
      [
        "2026-09-27",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 6 场（2026-09-22 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-02-2026-125129-6472.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "that-s-me-in-the-corner",
    "title": "That's Me In The Corner",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-26",
    "price": 40,
    "priceText": "A$40 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "That's Me In The Corner 在Erskineville Town Hall上演，演期 2026-09-24 至 2026-09-26，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/thats-me-in-the-corner/",
    "booking": "https://sydneyfringe.com/events/thats-me-in-the-corner/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "20:00",
        ""
      ],
      [
        "2026-09-26",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-24 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Boom Boom Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-041549-9465.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "furys-fun-haus",
    "title": "Furys Fun Haus",
    "genre": "马戏",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-27",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Furys Fun Haus 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-26 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/furys-fun-haus/",
    "booking": "https://sydneyfringe.com/events/furys-fun-haus/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "16:30",
        ""
      ],
      [
        "2026-09-27",
        "16:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Virago",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-131947-9288.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "science-did-what-now",
    "title": "Science Did What Now?!",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Science Did What Now?! 在Newtown Hotel上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/science-did-what-now/",
    "booking": "https://sydneyfringe.com/events/science-did-what-now/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "17:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-20-2026-084813-3273.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "best-of-british",
    "title": "Best of British",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 33,
    "priceText": "A$33 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Best of British 在Newtown Hotel上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/best-of-british/",
    "booking": "https://sydneyfringe.com/events/best-of-british/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "20:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-02-2026-134830-1291.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "aidan-bannister-magic",
    "title": "Aidan Bannister: MAGIC",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Aidan Bannister: MAGIC 在Newtown Hotel上演，演期 2026-09-22 至 2026-09-26，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/aidan-bannister-magic/",
    "booking": "https://sydneyfringe.com/events/aidan-bannister-magic/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "19:45",
        ""
      ],
      [
        "2026-09-24",
        "19:45",
        ""
      ],
      [
        "2026-09-26",
        "19:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-19-2026-112425-3070.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "claire-robin-nun-slut",
    "title": "Claire Robin - Nun Slut",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "fringeontherocks",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-10-11",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Claire Robin - Nun Slut 在Fringe on The Rocks上演，演期 2026-09-23 至 2026-10-11，已公布 13 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/nun-slut/",
    "booking": "https://sydneyfringe.com/events/nun-slut/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "18:15",
        ""
      ],
      [
        "2026-09-24",
        "18:15",
        ""
      ],
      [
        "2026-09-25",
        "18:15",
        ""
      ],
      [
        "2026-09-26",
        "18:15",
        ""
      ],
      [
        "2026-09-27",
        "18:15",
        ""
      ],
      [
        "2026-09-30",
        "18:15",
        ""
      ],
      [
        "2026-10-01",
        "18:15",
        ""
      ],
      [
        "2026-10-02",
        "18:15",
        ""
      ],
      [
        "2026-10-03",
        "18:15",
        ""
      ],
      [
        "2026-10-04",
        "18:15",
        ""
      ],
      [
        "2026-10-09",
        "18:15",
        ""
      ],
      [
        "2026-10-10",
        "18:15",
        ""
      ],
      [
        "2026-10-11",
        "18:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 13 场（2026-09-23 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "6-8 Atherden St, Level 1",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-13-2026-040848-4913.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "exhibitch",
    "title": "Exhibitch",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Exhibitch 在Factory Theatre上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/exhibitch/",
    "booking": "https://sydneyfringe.com/events/exhibitch/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "17:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-064300-2975.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "queen-a-night-at-the-cabaret-opera",
    "title": "Queen - A Night at the Cabaret Opera",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-25",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Queen - A Night at the Cabaret Opera 在Marrickville Town Hall上演，演期 2026-09-25 至 2026-09-25，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/queen-a-night-at-the-cabaret-opera/",
    "booking": "https://sydneyfringe.com/events/queen-a-night-at-the-cabaret-opera/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-25 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Chambers",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-27-2025-234914-8862.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "crying-contralto",
    "title": "Crying Contralto",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 28,
    "priceText": "A$28 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Crying Contralto 在Erskineville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/crying-contralto/",
    "booking": "https://sydneyfringe.com/events/crying-contralto/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Spare Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-26-2026-102555-7116.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "swashbuckling-circus",
    "title": "SwashBuckling Circus",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-29",
    "end": "2026-10-04",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "SwashBuckling Circus 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-29 至 2026-10-04，已公布 6 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/swashbuckling-circus/",
    "booking": "https://sydneyfringe.com/events/swashbuckling-circus/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-29",
        "13:30",
        ""
      ],
      [
        "2026-09-30",
        "13:30",
        ""
      ],
      [
        "2026-10-01",
        "13:30",
        ""
      ],
      [
        "2026-10-02",
        "13:30",
        ""
      ],
      [
        "2026-10-03",
        "13:30",
        ""
      ],
      [
        "2026-10-04",
        "13:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 6 场（2026-09-29 至 2026-10-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-19-2026-072611-8548.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "a-monty-python-cabaret-singalong-circus",
    "title": "A Monty Python Cabaret Singalong Circus",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-23",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "A Monty Python Cabaret Singalong Circus 在Marrickville Town Hall上演，演期 2026-09-23 至 2026-09-23，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/a-monty-python-cabaret-singalong-circus/",
    "booking": "https://sydneyfringe.com/events/a-monty-python-cabaret-singalong-circus/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-23 至 2026-09-23）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Chambers",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-27-2025-073705-4991.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "another-unwasted-evening-the-genius-of-tom-lehrer",
    "title": "Another Unwasted Evening - the Genius of Tom Lehrer",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-22",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Another Unwasted Evening - the Genius of Tom Lehrer 在Marrickville Town Hall上演，演期 2026-09-22 至 2026-09-22，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/another-unwasted-evening-the-genius-of-tom-lehrer/",
    "booking": "https://sydneyfringe.com/events/another-unwasted-evening-the-genius-of-tom-lehrer/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-22 至 2026-09-22）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Chambers",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-27-2025-205832-2653.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-giant-balloon-show",
    "title": "The Giant Balloon Show",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-10-11",
    "price": 26,
    "priceText": "A$26 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "The Giant Balloon Show 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-26 至 2026-10-11，已公布 16 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-giant-balloon-show/",
    "booking": "https://sydneyfringe.com/events/the-giant-balloon-show/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "12:10",
        ""
      ],
      [
        "2026-09-27",
        "12:10",
        ""
      ],
      [
        "2026-09-28",
        "12:10",
        ""
      ],
      [
        "2026-09-29",
        "12:10",
        ""
      ],
      [
        "2026-09-30",
        "12:10",
        ""
      ],
      [
        "2026-10-01",
        "12:10",
        ""
      ],
      [
        "2026-10-02",
        "12:10",
        ""
      ],
      [
        "2026-10-03",
        "12:10",
        ""
      ],
      [
        "2026-10-04",
        "12:10",
        ""
      ],
      [
        "2026-10-05",
        "12:10",
        ""
      ],
      [
        "2026-10-06",
        "12:10",
        ""
      ],
      [
        "2026-10-07",
        "12:10",
        ""
      ],
      [
        "2026-10-08",
        "12:10",
        ""
      ],
      [
        "2026-10-09",
        "12:10",
        ""
      ],
      [
        "2026-10-10",
        "12:10",
        ""
      ],
      [
        "2026-10-11",
        "12:10",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 16 场（2026-09-26 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-22-2026-094116-5291.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "adults-only-magic-show",
    "title": "Adults Only Magic Show",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-10-02",
    "end": "2026-10-10",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 70 分钟",
    "desc": "Adults Only Magic Show 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-10-02 至 2026-10-10，已公布 4 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/adults-only-magic-show/",
    "booking": "https://sydneyfringe.com/events/adults-only-magic-show/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-02",
        "20:10",
        ""
      ],
      [
        "2026-10-03",
        "20:10",
        ""
      ],
      [
        "2026-10-09",
        "20:10",
        ""
      ],
      [
        "2026-10-10",
        "20:10",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-10-02 至 2026-10-10）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-25-2026-131118-2647.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-greatest-magic-show",
    "title": "The Greatest Magic Show",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-10-11",
    "price": 33,
    "priceText": "A$33 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "The Greatest Magic Show 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-26 至 2026-10-11，已公布 16 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-greatest-magic-show/",
    "booking": "https://sydneyfringe.com/events/the-greatest-magic-show/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "12:00",
        ""
      ],
      [
        "2026-09-27",
        "12:00",
        ""
      ],
      [
        "2026-09-28",
        "12:00",
        ""
      ],
      [
        "2026-09-29",
        "12:00",
        ""
      ],
      [
        "2026-09-30",
        "12:00",
        ""
      ],
      [
        "2026-10-01",
        "12:00",
        ""
      ],
      [
        "2026-10-02",
        "12:00",
        ""
      ],
      [
        "2026-10-03",
        "12:00",
        ""
      ],
      [
        "2026-10-04",
        "12:00",
        ""
      ],
      [
        "2026-10-05",
        "12:00",
        ""
      ],
      [
        "2026-10-06",
        "12:00",
        ""
      ],
      [
        "2026-10-07",
        "12:00",
        ""
      ],
      [
        "2026-10-08",
        "12:00",
        ""
      ],
      [
        "2026-10-09",
        "12:00",
        ""
      ],
      [
        "2026-10-10",
        "12:00",
        ""
      ],
      [
        "2026-10-11",
        "12:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 16 场（2026-09-26 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Virago",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-25-2026-111603-4857.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "tickle-and-tease-a-comedy-cabaret",
    "title": "Tickle and Tease, a Comedy Cabaret",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-26",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Tickle and Tease, a Comedy Cabaret 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-25 至 2026-09-26，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/tickle-and-tease-a-comedy-cabaret/",
    "booking": "https://sydneyfringe.com/events/tickle-and-tease-a-comedy-cabaret/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "21:30",
        ""
      ],
      [
        "2026-09-26",
        "21:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-25 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/04-30-2026-125748-1851.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-flying-bubble-show",
    "title": "The Flying Bubble Show",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-10-11",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "The Flying Bubble Show 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-26 至 2026-10-11，已公布 16 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-flying-bubble-show/",
    "booking": "https://sydneyfringe.com/events/the-flying-bubble-show/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "10:30",
        ""
      ],
      [
        "2026-09-27",
        "10:30",
        ""
      ],
      [
        "2026-09-28",
        "10:30",
        ""
      ],
      [
        "2026-09-29",
        "10:30",
        ""
      ],
      [
        "2026-09-30",
        "10:30",
        ""
      ],
      [
        "2026-10-01",
        "10:30",
        ""
      ],
      [
        "2026-10-02",
        "10:30",
        ""
      ],
      [
        "2026-10-03",
        "10:30",
        ""
      ],
      [
        "2026-10-04",
        "10:30",
        ""
      ],
      [
        "2026-10-05",
        "10:30",
        ""
      ],
      [
        "2026-10-06",
        "10:30",
        ""
      ],
      [
        "2026-10-07",
        "10:30",
        ""
      ],
      [
        "2026-10-08",
        "10:30",
        ""
      ],
      [
        "2026-10-09",
        "10:30",
        ""
      ],
      [
        "2026-10-10",
        "10:30",
        ""
      ],
      [
        "2026-10-11",
        "10:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 16 场（2026-09-26 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Virago",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-18-2025-032716-6963.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "100-dark-comedy",
    "title": "100% Dark Comedy",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-26",
    "price": 26,
    "priceText": "A$26 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "100% Dark Comedy 在Erskineville Town Hall上演，演期 2026-09-25 至 2026-09-26，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/100-dark-comedy/",
    "booking": "https://sydneyfringe.com/events/100-dark-comedy/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "20:15",
        ""
      ],
      [
        "2026-09-26",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-25 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Spare Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-08-2024-052438-5495.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-racist-immigrants",
    "title": "The Racist Immigrants",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-21",
    "end": "2026-09-28",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "The Racist Immigrants 在Erskineville Town Hall上演，演期 2026-09-21 至 2026-09-28，已公布 7 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-racist-immigrants/",
    "booking": "https://sydneyfringe.com/events/the-racist-immigrants/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-21",
        "18:05",
        ""
      ],
      [
        "2026-09-23",
        "19:15",
        ""
      ],
      [
        "2026-09-24",
        "19:15",
        ""
      ],
      [
        "2026-09-25",
        "19:15",
        ""
      ],
      [
        "2026-09-26",
        "17:30",
        ""
      ],
      [
        "2026-09-26",
        "21:00",
        ""
      ],
      [
        "2026-09-28",
        "18:05",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 7 场（2026-09-21 至 2026-09-28）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Office",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-22-2026-145204-8571.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "all-star-circus",
    "title": "All Star Circus",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-10-11",
    "price": 29,
    "priceText": "A$29 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "All Star Circus 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-26 至 2026-10-11，已公布 16 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/all-star-circus/",
    "booking": "https://sydneyfringe.com/events/all-star-circus/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "15:00",
        ""
      ],
      [
        "2026-09-27",
        "15:00",
        ""
      ],
      [
        "2026-09-28",
        "15:00",
        ""
      ],
      [
        "2026-09-29",
        "15:00",
        ""
      ],
      [
        "2026-09-30",
        "15:00",
        ""
      ],
      [
        "2026-10-01",
        "15:00",
        ""
      ],
      [
        "2026-10-02",
        "15:00",
        ""
      ],
      [
        "2026-10-03",
        "15:00",
        ""
      ],
      [
        "2026-10-04",
        "15:00",
        ""
      ],
      [
        "2026-10-05",
        "15:00",
        ""
      ],
      [
        "2026-10-06",
        "15:00",
        ""
      ],
      [
        "2026-10-07",
        "15:00",
        ""
      ],
      [
        "2026-10-08",
        "15:00",
        ""
      ],
      [
        "2026-10-09",
        "15:00",
        ""
      ],
      [
        "2026-10-10",
        "15:00",
        ""
      ],
      [
        "2026-10-11",
        "15:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 16 场（2026-09-26 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Virago",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-09-2025-002301-8165.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "global-comedy",
    "title": "Global Comedy",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-21",
    "end": "2026-09-27",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Global Comedy 在Newtown Hotel上演，演期 2026-09-21 至 2026-09-27，已公布 7 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/global-comedy/",
    "booking": "https://sydneyfringe.com/events/global-comedy/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-21",
        "18:30",
        ""
      ],
      [
        "2026-09-22",
        "18:30",
        ""
      ],
      [
        "2026-09-23",
        "18:30",
        ""
      ],
      [
        "2026-09-24",
        "18:30",
        ""
      ],
      [
        "2026-09-25",
        "18:30",
        ""
      ],
      [
        "2026-09-26",
        "18:30",
        ""
      ],
      [
        "2026-09-27",
        "17:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 7 场（2026-09-21 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-072408-3042.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "it-s-a-match-tinder-comedy",
    "title": "It's A Match! - Tinder Comedy",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-27",
    "end": "2026-09-27",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "It's A Match! - Tinder Comedy 在Newtown Hotel上演，演期 2026-09-27 至 2026-09-27，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/its-a-match-tinder-comedy/",
    "booking": "https://sydneyfringe.com/events/its-a-match-tinder-comedy/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-27",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-27 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-21-2026-060329-5382.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "jokes-about-the-time-i-got-detained-in-america-other-stories",
    "title": "Jokes About The Time I Got Detained In America & Other Stories",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Jokes About The Time I Got Detained In America & Other Stories 在Erskineville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/jokes-about-the-time-i-got-detained-in-america-other-stories/",
    "booking": "https://sydneyfringe.com/events/jokes-about-the-time-i-got-detained-in-america-other-stories/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Spare Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-05-2026-035504-4124.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "best-of-international-comedy",
    "title": "Best of International Comedy",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "barrelbelow",
    "company": "",
    "start": "2026-09-21",
    "end": "2026-09-28",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Best of International Comedy 在Barrel Below上演，演期 2026-09-21 至 2026-09-28，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/best-of-international-comedy/",
    "booking": "https://sydneyfringe.com/events/best-of-international-comedy/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-21",
        "19:15",
        ""
      ],
      [
        "2026-09-26",
        "19:15",
        ""
      ],
      [
        "2026-09-28",
        "19:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-09-21 至 2026-09-28）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Multicultural Comedy Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-29-2026-002259-1890.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "7-eleven-attack",
    "title": "7-Eleven Attack",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "barrelbelow",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-24",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "7-Eleven Attack 在Barrel Below上演，演期 2026-09-24 至 2026-09-24，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/7-eleven-attack/",
    "booking": "https://sydneyfringe.com/events/7-eleven-attack/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "18:05",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-24 至 2026-09-24）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Multicultural Comedy Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/09-01-2025-022856-1202.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "xxx-naughty-comedy-showcase",
    "title": "XXX Naughty Comedy Showcase",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-26",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "XXX Naughty Comedy Showcase 在Newtown Hotel上演，演期 2026-09-24 至 2026-09-26，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/xxx-naughty-comedy-showcase/",
    "booking": "https://sydneyfringe.com/events/xxx-naughty-comedy-showcase/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "21:30",
        ""
      ],
      [
        "2026-09-25",
        "21:30",
        ""
      ],
      [
        "2026-09-26",
        "21:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-09-24 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-090432-1158.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "off-white",
    "title": "Off White",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-09",
    "end": "2026-09-09",
    "price": 19.95,
    "priceText": "A$19.95 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Off White 在Factory Theatre上演，演期 2026-09-09 至 2026-09-09，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/off-white/",
    "booking": "https://sydneyfringe.com/events/off-white/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-09",
        "19:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-09 至 2026-09-09）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-023216-7222.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "a-court-of-soap-and-opera",
    "title": "A Court of Soap and Opera",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-04",
    "end": "2026-09-04",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "A Court of Soap and Opera 在Factory Theatre上演，演期 2026-09-04 至 2026-09-04，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/a-court-of-soap-and-opera/",
    "booking": "https://sydneyfringe.com/events/a-court-of-soap-and-opera/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-04",
        "21:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-04 至 2026-09-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-03-2026-125436-5973.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "interior-motives",
    "title": "Interior Motives",
    "genre": "马戏",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 33,
    "priceText": "A$33 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "Interior Motives 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/interior-motives/",
    "booking": "https://sydneyfringe.com/events/interior-motives/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "20:10",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-27-2026-033153-1559.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "jeromaia-detto-giuseppe-s-love-quest",
    "title": "Jeromaia Detto: Giuseppe's Love Quest",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 31,
    "priceText": "A$31 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Jeromaia Detto: Giuseppe's Love Quest 在Erskineville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/jeromaia-detto-giuseppes-love-quest/",
    "booking": "https://sydneyfringe.com/events/jeromaia-detto-giuseppes-love-quest/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Living Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-30-2026-074257-5889.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "tchocolatl",
    "title": "Tchocolatl",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-10-01",
    "end": "2026-10-07",
    "price": 29,
    "priceText": "A$29 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Tchocolatl 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-10-01 至 2026-10-07，已公布 4 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/tchocolatl/",
    "booking": "https://sydneyfringe.com/events/tchocolatl/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-01",
        "14:50",
        ""
      ],
      [
        "2026-10-03",
        "14:50",
        ""
      ],
      [
        "2026-10-06",
        "14:50",
        ""
      ],
      [
        "2026-10-07",
        "14:50",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-10-01 至 2026-10-07）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-07-2026-093152-3052.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "congratulations-you-beat-depression",
    "title": "Congratulations! You beat depression",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-27",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "Congratulations! You beat depression 在Factory Theatre上演，演期 2026-09-26 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/congratulations-you-beat-depression/",
    "booking": "https://sydneyfringe.com/events/congratulations-you-beat-depression/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "19:45",
        ""
      ],
      [
        "2026-09-27",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-080611-3113.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "tutti-frutti-burlesque",
    "title": "Tutti Frutti Burlesque",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Tutti Frutti Burlesque 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/tutti-frutti-burlesque/",
    "booking": "https://sydneyfringe.com/events/tutti-frutti-burlesque/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "18:50",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-094250-4413.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "jeremy-moses-is-hard-to-work-with",
    "title": "Jeremy Moses is HARD TO WORK WITH",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-27",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Jeremy Moses is HARD TO WORK WITH 在Factory Theatre上演，演期 2026-09-26 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/jeremy-moses-is-hard-to-work-with/",
    "booking": "https://sydneyfringe.com/events/jeremy-moses-is-hard-to-work-with/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "19:00",
        ""
      ],
      [
        "2026-09-27",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-27-2026-050721-2117.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "rubee-sookee-s-silly-sausage-fest",
    "title": "Rubee Sookee's Silly Sausage Fest.",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Rubee Sookee's Silly Sausage Fest. 在Factory Theatre上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/rubee-sookees-silly-sausage-fest/",
    "booking": "https://sydneyfringe.com/events/rubee-sookees-silly-sausage-fest/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "17:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-16-2026-121257-3051.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "in-these-shoes",
    "title": "In These Shoes",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "fringeontherocks",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 46,
    "priceText": "A$46 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "In These Shoes 在Fringe on The Rocks上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/in-these-shoes/",
    "booking": "https://sydneyfringe.com/events/in-these-shoes/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "18:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "6-8 Atherden St, Level 1",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-03-2026-123002-1179.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "black-widow",
    "title": "Black Widow",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Black Widow 在Qtopia Sydney上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/black-widow/",
    "booking": "https://sydneyfringe.com/events/black-widow/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "18:00",
        ""
      ],
      [
        "2026-09-23",
        "18:00",
        ""
      ],
      [
        "2026-09-24",
        "18:00",
        ""
      ],
      [
        "2026-09-25",
        "18:00",
        ""
      ],
      [
        "2026-09-26",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Loading Dock",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-11-2026-025659-5635.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "michael-hing-how-are-we-supposed-to-live-like-this",
    "title": "MICHAEL HING - HOW ARE WE SUPPOSED TO LIVE LIKE THIS?",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "MICHAEL HING - HOW ARE WE SUPPOSED TO LIVE LIKE THIS? 在Factory Theatre上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/michael-hing-how-are-we-supposed-to-live-like-this/",
    "booking": "https://sydneyfringe.com/events/michael-hing-how-are-we-supposed-to-live-like-this/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "19:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-061714-1476.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "comedy-for-corporates-work-life-balance-is-for-losers",
    "title": "Comedy for corporates: work-life balance is for losers",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-25",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Comedy for corporates: work-life balance is for losers 在Newtown Hotel上演，演期 2026-09-25 至 2026-09-25，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/comedy-for-corporates-work-life-balance-is-for-losers/",
    "booking": "https://sydneyfringe.com/events/comedy-for-corporates-work-life-balance-is-for-losers/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "20:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-25 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-112753-7989.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "chameleon",
    "title": "Chameleon",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 28,
    "priceText": "A$28 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Chameleon 在Marrickville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/chameleon/",
    "booking": "https://sydneyfringe.com/events/chameleon/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Safe Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-16-2026-011618-4551.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "wicked-women-of-comedy",
    "title": "Wicked Women of Comedy",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Wicked Women of Comedy 在Newtown Hotel上演，演期 2026-09-22 至 2026-09-26，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/wicked-women-of-comedy/",
    "booking": "https://sydneyfringe.com/events/wicked-women-of-comedy/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "20:15",
        ""
      ],
      [
        "2026-09-24",
        "20:15",
        ""
      ],
      [
        "2026-09-26",
        "20:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-20-2026-054455-9226.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "evans-musoka-not-going-back",
    "title": "Evans Musoka - Not Going Back",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Evans Musoka - Not Going Back 在Newtown Hotel上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/evans-musoka-not-going-back/",
    "booking": "https://sydneyfringe.com/events/evans-musoka-not-going-back/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-20-2026-082735-2725.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "international-alcohol-and-comedy-tasting",
    "title": "International Alcohol and Comedy Tasting",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "barrelbelow",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-25",
    "price": 39.5,
    "priceText": "A$39.5 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "International Alcohol and Comedy Tasting 在Barrel Below上演，演期 2026-09-25 至 2026-09-25，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/international-alcohol-and-comedy-tasting/",
    "booking": "https://sydneyfringe.com/events/international-alcohol-and-comedy-tasting/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "21:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-25 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Multicultural Comedy Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-08-2025-024802-9093.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "something-wicked",
    "title": "Something Wicked",
    "genre": "马戏",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-27",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Something Wicked 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-23 至 2026-09-27，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/something-wicked/",
    "booking": "https://sydneyfringe.com/events/something-wicked/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "20:10",
        ""
      ],
      [
        "2026-09-24",
        "20:10",
        ""
      ],
      [
        "2026-09-25",
        "20:10",
        ""
      ],
      [
        "2026-09-26",
        "20:10",
        ""
      ],
      [
        "2026-09-27",
        "20:10",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-23 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/04-28-2026-032701-2025.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "oliver-pol-featherbrained",
    "title": "Oliver Pol: Featherbrained",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Oliver Pol: Featherbrained 在Marrickville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/oliver-pol-featherbrained/",
    "booking": "https://sydneyfringe.com/events/oliver-pol-featherbrained/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Chambers",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-110943-8306.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "overture",
    "title": "OVERTURE",
    "genre": "舞蹈",
    "scale": "独立制作",
    "venue": "eternity",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-26",
    "price": 55,
    "priceText": "A$55 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "OVERTURE 在Eternity Playhouse上演，演期 2026-09-23 至 2026-09-26，已公布 4 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/overture/",
    "booking": "https://sydneyfringe.com/events/overture/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "21:15",
        ""
      ],
      [
        "2026-09-24",
        "21:15",
        ""
      ],
      [
        "2026-09-25",
        "21:15",
        ""
      ],
      [
        "2026-09-26",
        "21:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-09-23 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Off Broadway Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-01-2026-054958-8325.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "gaga-esque",
    "title": "GAGA-ESQUE",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-10-10",
    "end": "2026-10-11",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "GAGA-ESQUE 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-10-10 至 2026-10-11，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/gaga-esque/",
    "booking": "https://sydneyfringe.com/events/gaga-esque/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-10",
        "18:50",
        ""
      ],
      [
        "2026-10-11",
        "18:50",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-10-10 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-06-2026-062741-2997.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "roman-wasn-t-built-in-a-josh",
    "title": "Roman wasn't built in a Josh",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-02",
    "end": "2026-10-03",
    "price": 19,
    "priceText": "A$19 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Roman wasn't built in a Josh 在Factory Theatre上演，演期 2026-10-02 至 2026-10-03，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/roman-wasnt-built-in-a-josh/",
    "booking": "https://sydneyfringe.com/events/roman-wasnt-built-in-a-josh/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-02",
        "18:45",
        ""
      ],
      [
        "2026-10-03",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-10-02 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-075101-9473.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "foreign-affair-work-in-progress",
    "title": "Foreign Affair - Work in Progress",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Foreign Affair - Work in Progress 在Qtopia Sydney上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/foreign-affair-work-in-progress/",
    "booking": "https://sydneyfringe.com/events/foreign-affair-work-in-progress/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Substation",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-12-2026-022132-7702.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "riv-narak-no-more-indian-jokes",
    "title": "RIV NARAK - NO MORE INDIAN JOKES",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-25",
    "price": 10,
    "priceText": "A$10 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "RIV NARAK - NO MORE INDIAN JOKES 在Factory Theatre上演，演期 2026-09-24 至 2026-09-25，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/riv-narak-no-more-indian-jokes/",
    "booking": "https://sydneyfringe.com/events/riv-narak-no-more-indian-jokes/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "19:00",
        ""
      ],
      [
        "2026-09-25",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-24 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-27-2026-073751-8019.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "of-love-loss",
    "title": "Of Love & Loss",
    "genre": "马戏",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 20,
    "priceText": "A$20 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Of Love & Loss 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/of-love-loss/",
    "booking": "https://sydneyfringe.com/events/of-love-loss/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "16:10",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-27-2026-130814-6685.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "toby-quast-s-fantasyland",
    "title": "Toby Quast's Fantasyland",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 19.99,
    "priceText": "A$19.99 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "Toby Quast's Fantasyland 在Marrickville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/toby-quasts-fantasyland/",
    "booking": "https://sydneyfringe.com/events/toby-quasts-fantasyland/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Safe Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-13-2026-120439-4104.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "dial-m-for-mushrooms",
    "title": "Dial M For Mushrooms",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 29,
    "priceText": "A$29 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Dial M For Mushrooms 在Erskineville Town Hall上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/dial-m-for-mushrooms/",
    "booking": "https://sydneyfringe.com/events/dial-m-for-mushrooms/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Living Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-11-2026-023053-9530.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "she-kills-monsters",
    "title": "She Kills Monsters",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "eternity",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-26",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 90 分钟",
    "desc": "She Kills Monsters 在Eternity Playhouse上演，演期 2026-09-23 至 2026-09-26，已公布 4 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/she-kills-monsters/",
    "booking": "https://sydneyfringe.com/events/she-kills-monsters/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "18:00",
        ""
      ],
      [
        "2026-09-24",
        "18:00",
        ""
      ],
      [
        "2026-09-25",
        "18:00",
        ""
      ],
      [
        "2026-09-26",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-09-23 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Off Broadway Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-22-2026-065358-9759.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-pole-shebang",
    "title": "The Pole Shebang",
    "genre": "舞蹈",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 39,
    "priceText": "A$39 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "The Pole Shebang 在Erskineville Town Hall上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-pole-shebang/",
    "booking": "https://sydneyfringe.com/events/the-pole-shebang/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "21:00",
        ""
      ],
      [
        "2026-09-23",
        "21:00",
        ""
      ],
      [
        "2026-09-24",
        "21:00",
        ""
      ],
      [
        "2026-09-25",
        "21:00",
        ""
      ],
      [
        "2026-09-26",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Living Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-033620-3091.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "brandon-duff-a-musical-comedian",
    "title": "Brandon Duff - A Musical Comedian",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-18",
    "end": "2026-09-18",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Brandon Duff - A Musical Comedian 在Factory Theatre上演，演期 2026-09-18 至 2026-09-18，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/a-musical-comedian/",
    "booking": "https://sydneyfringe.com/events/a-musical-comedian/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-18 至 2026-09-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-10-2026-042113-1538.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "avinaash-thanabalan-inside-an-immigrant-suitcase",
    "title": "Avinaash Thanabalan - Inside an Immigrant Suitcase",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Avinaash Thanabalan - Inside an Immigrant Suitcase 在Factory Theatre上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/inside-an-immigrants-suitcase/",
    "booking": "https://sydneyfringe.com/events/inside-an-immigrants-suitcase/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-08-2026-131036-9332.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "behind-their-closed-doors",
    "title": "Behind Their Closed Doors",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 34,
    "priceText": "A$34 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Behind Their Closed Doors 在Qtopia Sydney上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/behind-their-closed-doors/",
    "booking": "https://sydneyfringe.com/events/behind-their-closed-doors/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Loading Dock",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-114543-5774.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "red-yellow-blaklisted",
    "title": "Red, Yellow, Blaklisted",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "improv",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 20,
    "priceText": "A$20 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Red, Yellow, Blaklisted 在Improv Theatre Sydney上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/red-yellow-blaklisted/",
    "booking": "https://sydneyfringe.com/events/red-yellow-blaklisted/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-01-2026-055744-6736.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "freidah-will-see-you-now",
    "title": "Freidah Will See You Now",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Freidah Will See You Now 在Qtopia Sydney上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/freidah-will-see-you-now/",
    "booking": "https://sydneyfringe.com/events/freidah-will-see-you-now/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "19:30",
        ""
      ],
      [
        "2026-09-23",
        "19:30",
        ""
      ],
      [
        "2026-09-24",
        "19:30",
        ""
      ],
      [
        "2026-09-25",
        "19:30",
        ""
      ],
      [
        "2026-09-26",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Loading Dock",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-20-2026-170736-2219.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "peter-pan-after-dark",
    "title": "Peter Pan: After Dark",
    "genre": "马戏",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Peter Pan: After Dark 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/peter-pan-after-dark/",
    "booking": "https://sydneyfringe.com/events/peter-pan-after-dark/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "17:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-22-2026-072403-7534.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "alex-gonzalez-the-b-plot",
    "title": "Alex Gonzalez - The B Plot",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-25",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Alex Gonzalez - The B Plot 在Factory Theatre上演，演期 2026-09-24 至 2026-09-25，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-b-plot/",
    "booking": "https://sydneyfringe.com/events/the-b-plot/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "21:15",
        ""
      ],
      [
        "2026-09-25",
        "21:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-24 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-15-2026-010047-1753.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "arizona-myers-and-the-ominous-hand",
    "title": "Arizona Myers and the Ominous Hand!",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-01",
    "end": "2026-10-02",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Arizona Myers and the Ominous Hand! 在Factory Theatre上演，演期 2026-10-01 至 2026-10-02，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/arizona-myers-and-the-ominous-hand/",
    "booking": "https://sydneyfringe.com/events/arizona-myers-and-the-ominous-hand/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-01",
        "21:15",
        ""
      ],
      [
        "2026-10-02",
        "21:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-10-01 至 2026-10-02）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-032841-5648.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "stuart-foreman-an-englishman-in-a-baseball-cap",
    "title": "Stuart Foreman: An Englishman in a Baseball Cap",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Stuart Foreman: An Englishman in a Baseball Cap 在Marrickville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/stuart-foreman-an-englishman-in-a-baseball-cap/",
    "booking": "https://sydneyfringe.com/events/stuart-foreman-an-englishman-in-a-baseball-cap/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Chambers",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-26-2026-095634-4018.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-dummies-guide-to-orgasms",
    "title": "The Dummies guide to orgasms",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-25",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "The Dummies guide to orgasms 在Factory Theatre上演，演期 2026-09-24 至 2026-09-25，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-dummies-guide-to-orgasms/",
    "booking": "https://sydneyfringe.com/events/the-dummies-guide-to-orgasms/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "19:45",
        ""
      ],
      [
        "2026-09-25",
        "19:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-24 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-18-2026-071227-5742.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "radiohead-uncovered-how-to-disappear-completely",
    "title": "Radiohead Uncovered: How to Disappear Completely",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "eternity",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Radiohead Uncovered: How to Disappear Completely 在Eternity Playhouse上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/radiohead-uncovered-how-to-disappear-completely/",
    "booking": "https://sydneyfringe.com/events/radiohead-uncovered-how-to-disappear-completely/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Off Broadway Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-21-2026-050426-3074.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "delivery-guys",
    "title": "Delivery Guys",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Delivery Guys 在Erskineville Town Hall上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/delivery-guys/",
    "booking": "https://sydneyfringe.com/events/delivery-guys/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "18:00",
        ""
      ],
      [
        "2026-09-23",
        "18:00",
        ""
      ],
      [
        "2026-09-24",
        "18:00",
        ""
      ],
      [
        "2026-09-25",
        "18:00",
        ""
      ],
      [
        "2026-09-26",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Spare Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-12-2026-003228-7326.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "perfectly-queer",
    "title": "Perfectly Queer",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Perfectly Queer 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/perfectly-queer/",
    "booking": "https://sydneyfringe.com/events/perfectly-queer/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-075738-7958.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "tell-distance",
    "title": "Tell Distance",
    "genre": "舞蹈",
    "scale": "独立制作",
    "venue": "studioone",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 40 分钟",
    "desc": "Tell Distance 在Studio One (UNSW)上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/tell-distance/",
    "booking": "https://sydneyfringe.com/events/tell-distance/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-22-2026-123329-2359.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "aerobics-wog-style",
    "title": "Aerobics: Wog Style",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Aerobics: Wog Style 在Factory Theatre上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/aerobics-wog-style/",
    "booking": "https://sydneyfringe.com/events/aerobics-wog-style/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "17:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-13-2026-060305-3534.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "jungle-warriors",
    "title": "Jungle Warriors",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Jungle Warriors 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/jungle-warriors/",
    "booking": "https://sydneyfringe.com/events/jungle-warriors/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-08-2026-065609-6727.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "kim-snow-i-don-t-speak-your-language",
    "title": "Kim Snow - I don't speak your language!",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-18",
    "end": "2026-09-18",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Kim Snow - I don't speak your language! 在Factory Theatre上演，演期 2026-09-18 至 2026-09-18，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/i-dont-speak-your-language/",
    "booking": "https://sydneyfringe.com/events/i-dont-speak-your-language/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-18 至 2026-09-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-044158-6856.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "strike-a-chord",
    "title": "Strike a chord",
    "genre": "舞蹈",
    "scale": "独立制作",
    "venue": "eternity",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 44.95,
    "priceText": "A$44.95 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Strike a chord 在Eternity Playhouse上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/strike-a-chord/",
    "booking": "https://sydneyfringe.com/events/strike-a-chord/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Off Broadway Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-094144-9130.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "move-fm",
    "title": "Move FM",
    "genre": "舞蹈",
    "scale": "专业制作",
    "venue": "newtheatre",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-26",
    "price": 39,
    "priceText": "A$39 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Move FM 在New Theatre上演，演期 2026-09-23 至 2026-09-26，已公布 4 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/move-fm/",
    "booking": "https://sydneyfringe.com/events/move-fm/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "18:30",
        ""
      ],
      [
        "2026-09-24",
        "18:30",
        ""
      ],
      [
        "2026-09-25",
        "18:30",
        ""
      ],
      [
        "2026-09-26",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-09-23 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Touring Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-24-2026-050341-3794.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "dad-s-an-idiot-guide",
    "title": "Dad's - An Idiot Guide",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Dad's - An Idiot Guide 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/dads-an-idiot-guide/",
    "booking": "https://sydneyfringe.com/events/dads-an-idiot-guide/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "16:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-033322-9522.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "i-couldn-t-find-a-babysitter",
    "title": "I couldn't find a babysitter",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "potterylane",
    "company": "",
    "start": "2026-10-01",
    "end": "2026-10-03",
    "price": 29,
    "priceText": "A$29 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "I couldn't find a babysitter 在Pottery Lane Performance Space上演，演期 2026-10-01 至 2026-10-03，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/i-couldnt-find-a-babysitter/",
    "booking": "https://sydneyfringe.com/events/i-couldnt-find-a-babysitter/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-01",
        "11:00",
        ""
      ],
      [
        "2026-10-02",
        "11:00",
        ""
      ],
      [
        "2026-10-03",
        "11:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-10-01 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-13-2026-004531-6349.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "a-very-chinese-time",
    "title": "A Very Chinese Time",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "A Very Chinese Time 在Erskineville Town Hall上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/a-very-chinese-time/",
    "booking": "https://sydneyfringe.com/events/a-very-chinese-time/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "19:30",
        ""
      ],
      [
        "2026-09-23",
        "19:30",
        ""
      ],
      [
        "2026-09-24",
        "19:30",
        ""
      ],
      [
        "2026-09-25",
        "19:30",
        ""
      ],
      [
        "2026-09-26",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Spare Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-21-2026-110326-5434.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "yelling-at-children",
    "title": "Yelling at Children",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-10-04",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Yelling at Children 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-26 至 2026-10-04，已公布 9 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/yelling-at-children/",
    "booking": "https://sydneyfringe.com/events/yelling-at-children/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "16:10",
        ""
      ],
      [
        "2026-09-27",
        "16:10",
        ""
      ],
      [
        "2026-09-28",
        "16:10",
        ""
      ],
      [
        "2026-09-29",
        "16:10",
        ""
      ],
      [
        "2026-09-30",
        "16:10",
        ""
      ],
      [
        "2026-10-01",
        "16:10",
        ""
      ],
      [
        "2026-10-02",
        "16:10",
        ""
      ],
      [
        "2026-10-03",
        "16:10",
        ""
      ],
      [
        "2026-10-04",
        "16:10",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 9 场（2026-09-26 至 2026-10-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-10-2026-032543-2086.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "wayne-king-live",
    "title": "Wayne King: Live",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 40 分钟",
    "desc": "Wayne King: Live 在Marrickville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/wayne-king-live/",
    "booking": "https://sydneyfringe.com/events/wayne-king-live/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Safe Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-19-2026-113245-9237.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "50-up-the-rewind",
    "title": "50-up: The Rewind",
    "genre": "马戏",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 27.5,
    "priceText": "A$27.5 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "50-up: The Rewind 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/50-up-the-rewind/",
    "booking": "https://sydneyfringe.com/events/50-up-the-rewind/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "12:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Virago",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-18-2026-004441-2565.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "josh-johnson-not-josh-johnson",
    "title": "Josh & Johnson (Not Josh Johnson)",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-18",
    "end": "2026-09-18",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Josh & Johnson (Not Josh Johnson) 在Factory Theatre上演，演期 2026-09-18 至 2026-09-18，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/josh-johnson-not-josh-johnson/",
    "booking": "https://sydneyfringe.com/events/josh-johnson-not-josh-johnson/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "21:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-18 至 2026-09-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-28-2026-110417-5264.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "sitting-ganaay",
    "title": "Sitting Ganaay",
    "genre": "舞蹈",
    "scale": "独立制作",
    "venue": "studioone",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 40 分钟",
    "desc": "Sitting Ganaay 在Studio One (UNSW)上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/sitting-ganaay/",
    "booking": "https://sydneyfringe.com/events/sitting-ganaay/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-27-2026-055111-3213.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "improv-comedy-catastrophe",
    "title": "Improv Comedy Catastrophe!",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-01",
    "end": "2026-10-02",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Improv Comedy Catastrophe! 在Factory Theatre上演，演期 2026-10-01 至 2026-10-02，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/improv-comedy-catastrophe/",
    "booking": "https://sydneyfringe.com/events/improv-comedy-catastrophe/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-01",
        "19:45",
        ""
      ],
      [
        "2026-10-02",
        "19:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-10-01 至 2026-10-02）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-21-2026-063609-3379.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "9-lives",
    "title": "9 Lives",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "improv",
    "company": "",
    "start": "2026-09-13",
    "end": "2026-09-13",
    "price": 19.99,
    "priceText": "A$19.99 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "9 Lives 在Improv Theatre Sydney上演，演期 2026-09-13 至 2026-09-13，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/9-lives/",
    "booking": "https://sydneyfringe.com/events/9-lives/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-13",
        "19:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-13 至 2026-09-13）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-163753-5917.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "improvised-sitcom",
    "title": "Improvised Sitcom",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Improvised Sitcom 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/improvised-sitcom/",
    "booking": "https://sydneyfringe.com/events/improvised-sitcom/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "17:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-25-2026-021127-9182.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "captain-adventure-man",
    "title": "Captain Adventure Man",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-10-02",
    "end": "2026-10-05",
    "price": 19.99,
    "priceText": "A$19.99 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "Captain Adventure Man 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-10-02 至 2026-10-05，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/captain-adventure-man/",
    "booking": "https://sydneyfringe.com/events/captain-adventure-man/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-02",
        "14:50",
        ""
      ],
      [
        "2026-10-04",
        "14:50",
        ""
      ],
      [
        "2026-10-05",
        "14:50",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-10-02 至 2026-10-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-182237-1090.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "there-s-nothing-funny-about-social-work",
    "title": "There's Nothing Funny About Social Work",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "pyt",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "There's Nothing Funny About Social Work 在PYT Fairfield上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/theres-nothing-funny-about-social-work/",
    "booking": "https://sydneyfringe.com/events/theres-nothing-funny-about-social-work/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-01-2026-060952-1330.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "nanny-hoot",
    "title": "Nanny & Hoot",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-18",
    "end": "2026-09-18",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Nanny & Hoot 在Factory Theatre上演，演期 2026-09-18 至 2026-09-18，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/nanny-hoot/",
    "booking": "https://sydneyfringe.com/events/nanny-hoot/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-18 至 2026-09-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-16-2026-065746-2910.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "all-religions-explained-the-musical",
    "title": "All Religions Explained - The Musical",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-25",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "All Religions Explained - The Musical 在Marrickville Town Hall上演，演期 2026-09-22 至 2026-09-25，已公布 4 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/all-religions-explained-the-musical/",
    "booking": "https://sydneyfringe.com/events/all-religions-explained-the-musical/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "18:00",
        ""
      ],
      [
        "2026-09-23",
        "18:00",
        ""
      ],
      [
        "2026-09-24",
        "18:00",
        ""
      ],
      [
        "2026-09-25",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-09-22 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Chambers",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-26-2026-020711-3689.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "girls-gone-wild",
    "title": "GIRLS GONE WILD",
    "genre": "舞蹈",
    "scale": "独立制作",
    "venue": "pact",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-26",
    "price": 39,
    "priceText": "A$39 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "GIRLS GONE WILD 在PACT Centre for Emerging Artists上演，演期 2026-09-23 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/girls-gone-wild/",
    "booking": "https://sydneyfringe.com/events/girls-gone-wild/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "18:30",
        ""
      ],
      [
        "2026-09-24",
        "18:30",
        ""
      ],
      [
        "2026-09-25",
        "18:30",
        ""
      ],
      [
        "2026-09-26",
        "14:00",
        ""
      ],
      [
        "2026-09-26",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-23 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Made In Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-015619-2506.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "an-iranian-and-an-irish-walk-into-a-bar",
    "title": "An Iranian and an Irish walk into a bar",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-03",
    "end": "2026-10-03",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "An Iranian and an Irish walk into a bar 在Factory Theatre上演，演期 2026-10-03 至 2026-10-03，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/an-iranian-and-an-irish-walk-into-a-bar/",
    "booking": "https://sydneyfringe.com/events/an-iranian-and-an-irish-walk-into-a-bar/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-03",
        "17:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-10-03 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-032740-4440.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "fr-t",
    "title": "FRÜÜT",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "eternity",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "FRÜÜT 在Eternity Playhouse上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/fruut/",
    "booking": "https://sydneyfringe.com/events/fruut/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Off Broadway Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-05-2026-070405-6124.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "god-s-mistake",
    "title": "God's Mistake",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 27.5,
    "priceText": "A$27.5 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "God's Mistake 在Qtopia Sydney上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/gods-mistake/",
    "booking": "https://sydneyfringe.com/events/gods-mistake/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "21:00",
        ""
      ],
      [
        "2026-09-23",
        "21:00",
        ""
      ],
      [
        "2026-09-24",
        "21:00",
        ""
      ],
      [
        "2026-09-25",
        "21:00",
        ""
      ],
      [
        "2026-09-26",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Substation",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-26-2026-042640-7329.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "crew-s-control-seas-the-day",
    "title": "Crew's Control: Seas the Day",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "improv",
    "company": "",
    "start": "2026-09-13",
    "end": "2026-09-13",
    "price": 20,
    "priceText": "A$20 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Crew's Control: Seas the Day 在Improv Theatre Sydney上演，演期 2026-09-13 至 2026-09-13，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/crews-control-seas-the-day/",
    "booking": "https://sydneyfringe.com/events/crews-control-seas-the-day/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-13",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-13 至 2026-09-13）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-143952-2371.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "queens",
    "title": "Queens",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-27",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Queens 在Factory Theatre上演，演期 2026-09-26 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/queens/",
    "booking": "https://sydneyfringe.com/events/queens/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "21:30",
        ""
      ],
      [
        "2026-09-27",
        "20:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-015726-2670.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "seven-deadly-scenes",
    "title": "Seven Deadly Scenes",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "improv",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 20,
    "priceText": "A$20 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "Seven Deadly Scenes 在Improv Theatre Sydney上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/seven-deadly-scenes/",
    "booking": "https://sydneyfringe.com/events/seven-deadly-scenes/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "20:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-13-2026-092916-4589.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "9-year-old-musical-comedian",
    "title": "9-Year-Old Musical Comedian",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 19.99,
    "priceText": "A$19.99 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "9-Year-Old Musical Comedian 在Erskineville Town Hall上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/9-year-old-musical-comedian/",
    "booking": "https://sydneyfringe.com/events/9-year-old-musical-comedian/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Spare Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-20-2026-000744-6643.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "i-m-not-a-cop-this-is-a-tax-write-off",
    "title": "I'm not a cop, this is a tax write off.",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "I'm not a cop, this is a tax write off. 在Factory Theatre上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/im-not-a-cop-this-is-a-tax-write-off/",
    "booking": "https://sydneyfringe.com/events/im-not-a-cop-this-is-a-tax-write-off/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "20:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-16-2026-030116-4010.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "puss-puss",
    "title": "PUSS PUSS",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 32,
    "priceText": "A$32 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "PUSS PUSS 在Erskineville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/puss-puss/",
    "booking": "https://sydneyfringe.com/events/puss-puss/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Boom Boom Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-30-2026-095224-2580.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-next-bit",
    "title": "The Next Bit",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "improv",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 19.5,
    "priceText": "A$19.5 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "The Next Bit 在Improv Theatre Sydney上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-next-bit/",
    "booking": "https://sydneyfringe.com/events/the-next-bit/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "20:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-23-2026-110917-7029.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "comedy-and-other-crimes",
    "title": "Comedy and Other Crimes",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "improv",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Comedy and Other Crimes 在Improv Theatre Sydney上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/comedy-and-other-crimes/",
    "booking": "https://sydneyfringe.com/events/comedy-and-other-crimes/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "20:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-23-2026-110938-5786.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "changeling-the-before-and-the-after",
    "title": "Changeling: The Before and The After",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 39,
    "priceText": "A$39 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Changeling: The Before and The After 在Qtopia Sydney上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/changeling-the-before-and-the-after/",
    "booking": "https://sydneyfringe.com/events/changeling-the-before-and-the-after/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Substation",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-29-2026-071057-7794.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "creative-science-mind-blown",
    "title": "Creative Science: Mind Blown",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-30",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Creative Science: Mind Blown 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-26 至 2026-09-30，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/creative-science-mind-blown/",
    "booking": "https://sydneyfringe.com/events/creative-science-mind-blown/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "14:50",
        ""
      ],
      [
        "2026-09-27",
        "14:50",
        ""
      ],
      [
        "2026-09-28",
        "14:50",
        ""
      ],
      [
        "2026-09-29",
        "14:50",
        ""
      ],
      [
        "2026-09-30",
        "14:50",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-26 至 2026-09-30）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-18-2026-053156-9311.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "television-live",
    "title": "Television: Live",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Television: Live 在Factory Theatre上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/television-live/",
    "booking": "https://sydneyfringe.com/events/television-live/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-25-2026-110703-7051.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-pink-pony-parlour",
    "title": "The Pink Pony Parlour",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 37.5,
    "priceText": "A$37.5 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "The Pink Pony Parlour 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-pink-pony-parlour/",
    "booking": "https://sydneyfringe.com/events/the-pink-pony-parlour/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "18:50",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-30-2026-103743-4877.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "at-tonight-s-performance",
    "title": "At Tonight’s Performance...",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "At Tonight’s Performance... 在Qtopia Sydney上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/at-tonights-performance/",
    "booking": "https://sydneyfringe.com/events/at-tonights-performance/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Loading Dock",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-23-2026-142359-5226.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "typo",
    "title": "Typo",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-10-05",
    "end": "2026-10-11",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Typo 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-10-05 至 2026-10-11，已公布 7 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/typo/",
    "booking": "https://sydneyfringe.com/events/typo/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-05",
        "16:10",
        ""
      ],
      [
        "2026-10-06",
        "16:10",
        ""
      ],
      [
        "2026-10-07",
        "16:10",
        ""
      ],
      [
        "2026-10-08",
        "16:10",
        ""
      ],
      [
        "2026-10-09",
        "16:10",
        ""
      ],
      [
        "2026-10-10",
        "16:10",
        ""
      ],
      [
        "2026-10-11",
        "16:10",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 7 场（2026-10-05 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-115813-4593.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "wanna-be-a-star",
    "title": "Wanna Be a Star",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 32,
    "priceText": "A$32 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Wanna Be a Star 在Erskineville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/wanna-be-a-star/",
    "booking": "https://sydneyfringe.com/events/wanna-be-a-star/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Boom Boom Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-121343-6272.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "josh-shediak-instagram-comedian-goes-outside",
    "title": "Josh Shediak - Instagram Comedian Goes Outside!",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-27",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "Josh Shediak - Instagram Comedian Goes Outside! 在Factory Theatre上演，演期 2026-09-26 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/josh-shediak-instagram-comedian-goes-outside/",
    "booking": "https://sydneyfringe.com/events/josh-shediak-instagram-comedian-goes-outside/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "18:30",
        ""
      ],
      [
        "2026-09-27",
        "17:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-10-2026-101709-6405.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "an-autist-in-the-making-a-work-in-progress-show",
    "title": "An Autist in the Making (A Work In Progress Show)",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "improv",
    "company": "",
    "start": "2026-09-13",
    "end": "2026-09-13",
    "price": 19,
    "priceText": "A$19 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "An Autist in the Making (A Work In Progress Show) 在Improv Theatre Sydney上演，演期 2026-09-13 至 2026-09-13，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/an-autist-in-the-making-a-work-in-progress-show/",
    "booking": "https://sydneyfringe.com/events/an-autist-in-the-making-a-work-in-progress-show/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-13",
        "20:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-13 至 2026-09-13）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-20-2026-162208-2974.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "anna-dooley-flobber",
    "title": "Anna Dooley - Flobber",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Anna Dooley - Flobber 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/flobber/",
    "booking": "https://sydneyfringe.com/events/flobber/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "19:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-083752-5365.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "prototype",
    "title": "Prototype",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-18",
    "end": "2026-09-18",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Prototype 在Factory Theatre上演，演期 2026-09-18 至 2026-09-18，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/prototype/",
    "booking": "https://sydneyfringe.com/events/prototype/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "19:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-18 至 2026-09-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-014140-3511.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "kiyanosh-sahebi-recognise-this",
    "title": "Kiyanosh Sahebi - Recognise This?",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-27",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Kiyanosh Sahebi - Recognise This? 在Factory Theatre上演，演期 2026-09-24 至 2026-09-27，已公布 4 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/kiyanosh-sahebi-recognise-this/",
    "booking": "https://sydneyfringe.com/events/kiyanosh-sahebi-recognise-this/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "20:15",
        ""
      ],
      [
        "2026-09-25",
        "20:15",
        ""
      ],
      [
        "2026-09-26",
        "20:15",
        ""
      ],
      [
        "2026-09-27",
        "19:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-09-24 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-10-2026-054248-2743.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "love-at-first-bite",
    "title": "Love At First Bite",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-13",
    "end": "2026-09-13",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Love At First Bite 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-13 至 2026-09-13，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/love-at-first-bite/",
    "booking": "https://sydneyfringe.com/events/love-at-first-bite/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-13",
        "20:10",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-13 至 2026-09-13）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-01-2026-053904-1974.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "don-t-feed-her-after-midnight",
    "title": "Don't Feed Her After Midnight",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-24",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 35 分钟",
    "desc": "Don't Feed Her After Midnight 在Erskineville Town Hall上演，演期 2026-09-24 至 2026-09-24，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/dont-feed-her-after-midnight/",
    "booking": "https://sydneyfringe.com/events/dont-feed-her-after-midnight/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-24 至 2026-09-24）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Spare Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-01-2026-054413-5478.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "a-thistle-in-a-gumtree",
    "title": "A Thistle In A Gumtree",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-18",
    "end": "2026-09-18",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "A Thistle In A Gumtree 在Factory Theatre上演，演期 2026-09-18 至 2026-09-18，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/a-thistle-in-a-gum-tree/",
    "booking": "https://sydneyfringe.com/events/a-thistle-in-a-gum-tree/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-18 至 2026-09-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-13-2026-060042-9894.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "hold",
    "title": "Hold",
    "genre": "马戏",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-13",
    "end": "2026-09-13",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Hold 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-13 至 2026-09-13，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/hold/",
    "booking": "https://sydneyfringe.com/events/hold/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-13",
        "17:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-13 至 2026-09-13）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Virago",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/04-06-2026-014434-1549.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "ben-s-magical-friends",
    "title": "Ben’s Magical Friends",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-10-11",
    "price": 24,
    "priceText": "A$24 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Ben’s Magical Friends 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-26 至 2026-10-11，已公布 16 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/bens-magical-friends/",
    "booking": "https://sydneyfringe.com/events/bens-magical-friends/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "10:50",
        ""
      ],
      [
        "2026-09-27",
        "10:50",
        ""
      ],
      [
        "2026-09-28",
        "10:50",
        ""
      ],
      [
        "2026-09-29",
        "10:50",
        ""
      ],
      [
        "2026-09-30",
        "10:50",
        ""
      ],
      [
        "2026-10-01",
        "10:50",
        ""
      ],
      [
        "2026-10-02",
        "10:50",
        ""
      ],
      [
        "2026-10-03",
        "10:50",
        ""
      ],
      [
        "2026-10-04",
        "10:50",
        ""
      ],
      [
        "2026-10-05",
        "10:50",
        ""
      ],
      [
        "2026-10-06",
        "10:50",
        ""
      ],
      [
        "2026-10-07",
        "10:50",
        ""
      ],
      [
        "2026-10-08",
        "10:50",
        ""
      ],
      [
        "2026-10-09",
        "10:50",
        ""
      ],
      [
        "2026-10-10",
        "10:50",
        ""
      ],
      [
        "2026-10-11",
        "10:50",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 16 场（2026-09-26 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-143538-7182.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "shit-blokes-in-the-big-smoke",
    "title": "Shit Blokes in the Big Smoke",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "improv",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-27",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Shit Blokes in the Big Smoke 在Improv Theatre Sydney上演，演期 2026-09-25 至 2026-09-27，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/shit-blokes-in-the-big-smoke/",
    "booking": "https://sydneyfringe.com/events/shit-blokes-in-the-big-smoke/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "20:15",
        ""
      ],
      [
        "2026-09-26",
        "20:15",
        ""
      ],
      [
        "2026-09-27",
        "19:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-09-25 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-143650-1764.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "thomas-bleach-the-sealed-section",
    "title": "Thomas Bleach - The Sealed Section",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Thomas Bleach - The Sealed Section 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/thomas-bleach-the-sealed-section/",
    "booking": "https://sydneyfringe.com/events/thomas-bleach-the-sealed-section/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-11-2026-232452-3069.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "jurassic-down-under",
    "title": "Jurassic Down Under",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-28",
    "end": "2026-10-11",
    "price": 29,
    "priceText": "A$29 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Jurassic Down Under 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-28 至 2026-10-11，已公布 14 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/jurassic-down-under/",
    "booking": "https://sydneyfringe.com/events/jurassic-down-under/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-28",
        "16:30",
        ""
      ],
      [
        "2026-09-29",
        "16:30",
        ""
      ],
      [
        "2026-09-30",
        "16:30",
        ""
      ],
      [
        "2026-10-01",
        "16:30",
        ""
      ],
      [
        "2026-10-02",
        "16:30",
        ""
      ],
      [
        "2026-10-03",
        "16:30",
        ""
      ],
      [
        "2026-10-04",
        "16:30",
        ""
      ],
      [
        "2026-10-05",
        "16:30",
        ""
      ],
      [
        "2026-10-06",
        "16:30",
        ""
      ],
      [
        "2026-10-07",
        "16:30",
        ""
      ],
      [
        "2026-10-08",
        "16:30",
        ""
      ],
      [
        "2026-10-09",
        "16:30",
        ""
      ],
      [
        "2026-10-10",
        "16:30",
        ""
      ],
      [
        "2026-10-11",
        "16:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 14 场（2026-09-28 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Virago",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-150757-3802.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "we-need-to-talk-a-couples-comedy-game-show-for-everyone",
    "title": "We Need to Talk – A Couples Comedy Game Show for Everyone",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "improv",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-26",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "We Need to Talk – A Couples Comedy Game Show for Everyone 在Improv Theatre Sydney上演，演期 2026-09-25 至 2026-09-26，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/we-need-to-talk-a-couples-comedy-game-show-for-everyone/",
    "booking": "https://sydneyfringe.com/events/we-need-to-talk-a-couples-comedy-game-show-for-everyone/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "21:30",
        ""
      ],
      [
        "2026-09-26",
        "21:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-25 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-075534-4949.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "snow-moon-and-flowers",
    "title": "Snow, Moon, and Flowers - 雪月花",
    "genre": "舞蹈",
    "scale": "独立制作",
    "venue": "potterylane",
    "company": "",
    "start": "2026-09-03",
    "end": "2026-09-03",
    "price": 20,
    "priceText": "A$20 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 20 分钟",
    "desc": "Snow, Moon, and Flowers - 雪月花 在Pottery Lane Performance Space上演，演期 2026-09-03 至 2026-09-03，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/snow-moon-and-flowers-%e9%9b%aa%e6%9c%88%e8%8a%b1/",
    "booking": "https://sydneyfringe.com/events/snow-moon-and-flowers-%e9%9b%aa%e6%9c%88%e8%8a%b1/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-03",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-03 至 2026-09-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-30-2026-002448-9721.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "ash-funny-poet",
    "title": "Ash Funny Poet",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "Ash Funny Poet 在Marrickville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/ash-funny-poet/",
    "booking": "https://sydneyfringe.com/events/ash-funny-poet/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Chambers",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-002828-8172.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "flashback",
    "title": "Flashback",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Flashback 在Erskineville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/flashback/",
    "booking": "https://sydneyfringe.com/events/flashback/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Living Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-27-2026-154503-3236.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "freddie-mcmanus-feat-freddie-mcmanus",
    "title": "Freddie McManus (feat. Freddie McManus)",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-01",
    "end": "2026-10-03",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Freddie McManus (feat. Freddie McManus) 在Factory Theatre上演，演期 2026-10-01 至 2026-10-03，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/freddie-mcmanus-feat-freddie-mcmanus/",
    "booking": "https://sydneyfringe.com/events/freddie-mcmanus-feat-freddie-mcmanus/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-01",
        "18:45",
        ""
      ],
      [
        "2026-10-02",
        "18:45",
        ""
      ],
      [
        "2026-10-03",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-10-01 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-16-2026-075837-9677.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "unhinged",
    "title": "Unhinged",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 26,
    "priceText": "A$26 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Unhinged 在Marrickville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/unhinged/",
    "booking": "https://sydneyfringe.com/events/unhinged/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Safe Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-24-2026-080339-1973.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "simon-bartlett-it-s-about-time",
    "title": "Simon Bartlett - It's About Time",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-24",
    "price": 28,
    "priceText": "A$28 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Simon Bartlett - It's About Time 在Factory Theatre上演，演期 2026-09-24 至 2026-09-24，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/its-about-time/",
    "booking": "https://sydneyfringe.com/events/its-about-time/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-24 至 2026-09-24）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-24-2026-034153-4592.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "fringe-comedian-of-the-year-championship",
    "title": "Fringe Comedian Of The Year - CHAMPIONSHIP",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "barrelbelow",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-25",
    "price": 26,
    "priceText": "A$26 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Fringe Comedian Of The Year - CHAMPIONSHIP 在Barrel Below上演，演期 2026-09-25 至 2026-09-25，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/fringe-comedian-of-the-year-championship/",
    "booking": "https://sydneyfringe.com/events/fringe-comedian-of-the-year-championship/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "18:05",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-25 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Multicultural Comedy Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-11-2026-022706-9894.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "grown-girl",
    "title": "Grown Girl",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Grown Girl 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/grown-girl/",
    "booking": "https://sydneyfringe.com/events/grown-girl/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "17:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-27-2026-063021-2405.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "roisin-mcalinden-fairytale-ending",
    "title": "Roisin McAlinden - Fairytale: Ending",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-27",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Roisin McAlinden - Fairytale: Ending 在Factory Theatre上演，演期 2026-09-26 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/fairytale-ending/",
    "booking": "https://sydneyfringe.com/events/fairytale-ending/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "21:30",
        ""
      ],
      [
        "2026-09-27",
        "20:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-082543-1056.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "maybelline-s-close-friends-story-wip",
    "title": "Maybelline's Close Friends Story (WIP)",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-04",
    "end": "2026-09-04",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Maybelline's Close Friends Story (WIP) 在Factory Theatre上演，演期 2026-09-04 至 2026-09-04，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/maybellines-close-friends-story-wip/",
    "booking": "https://sydneyfringe.com/events/maybellines-close-friends-story-wip/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-04",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-04 至 2026-09-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-085730-8664.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "audrey-clark-slime-will-smell",
    "title": "Audrey Clark - Slime Will Smell",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Audrey Clark - Slime Will Smell 在Factory Theatre上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/audrey-clark-slime-will-smell/",
    "booking": "https://sydneyfringe.com/events/audrey-clark-slime-will-smell/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-144035-1491.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "flop",
    "title": "FLOP",
    "genre": "舞蹈",
    "scale": "专业制作",
    "venue": "newtheatre",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 40 分钟",
    "desc": "FLOP 在New Theatre上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/flop/",
    "booking": "https://sydneyfringe.com/events/flop/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Touring Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-20-2026-053423-5108.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "me-the-cabaret",
    "title": "Me! - The Cabaret",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-24",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Me! - The Cabaret 在Factory Theatre上演，演期 2026-09-24 至 2026-09-24，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/me-the-cabaret/",
    "booking": "https://sydneyfringe.com/events/me-the-cabaret/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "21:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-24 至 2026-09-24）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-144631-5484.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "not-nigella",
    "title": "Not Nigella",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 40 分钟",
    "desc": "Not Nigella 在Erskineville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/not-nigella/",
    "booking": "https://sydneyfringe.com/events/not-nigella/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Office",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-113305-5807.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "cwa-cuntry-women-s-association",
    "title": "CWA: Cuntry Women's Association",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "improv",
    "company": "",
    "start": "2026-09-18",
    "end": "2026-09-18",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "CWA: Cuntry Women's Association 在Improv Theatre Sydney上演，演期 2026-09-18 至 2026-09-18，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/cwa-cuntry-womens-association/",
    "booking": "https://sydneyfringe.com/events/cwa-cuntry-womens-association/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-18 至 2026-09-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-152445-9751.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "writer-s-room",
    "title": "Writer's Room",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-27",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Writer's Room 在Factory Theatre上演，演期 2026-09-26 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/writers-room/",
    "booking": "https://sydneyfringe.com/events/writers-room/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "21:15",
        ""
      ],
      [
        "2026-09-27",
        "20:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-130849-1049.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "weapons-grade-comedy",
    "title": "Weapons Grade Comedy",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Weapons Grade Comedy 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/weapons-grade-comedy/",
    "booking": "https://sydneyfringe.com/events/weapons-grade-comedy/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "20:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-044137-3270.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "saint-of-losers",
    "title": "Saint of Losers",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 20,
    "priceText": "A$20 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Saint of Losers 在Factory Theatre上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/saint-of-losers/",
    "booking": "https://sydneyfringe.com/events/saint-of-losers/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "20:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-063632-3754.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "barnaby-a-country-musical",
    "title": "Barnaby: A Country Musical",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "eternity",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-26",
    "price": 44,
    "priceText": "A$44 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Barnaby: A Country Musical 在Eternity Playhouse上演，演期 2026-09-24 至 2026-09-26，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/barnaby-a-country-musical/",
    "booking": "https://sydneyfringe.com/events/barnaby-a-country-musical/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "18:30",
        ""
      ],
      [
        "2026-09-26",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-24 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Off Broadway Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-25-2026-095447-1955.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "cloche",
    "title": "Cloche",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-04",
    "end": "2026-09-04",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Cloche 在Factory Theatre上演，演期 2026-09-04 至 2026-09-04，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/cloche-improv-a-la-carte/",
    "booking": "https://sydneyfringe.com/events/cloche-improv-a-la-carte/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-04",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-04 至 2026-09-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-143852-9651.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "sean-quinn-you-ll-be-grand-and-other-cognitive-distortions",
    "title": "Sean Quinn - You'll Be Grand (and other cognitive distortions)",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-18",
    "end": "2026-09-18",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Sean Quinn - You'll Be Grand (and other cognitive distortions) 在Factory Theatre上演，演期 2026-09-18 至 2026-09-18，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/sean-quinn-youll-be-grand-and-other-cognitive-distortions/",
    "booking": "https://sydneyfringe.com/events/sean-quinn-youll-be-grand-and-other-cognitive-distortions/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-18 至 2026-09-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-021816-8624.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "chris-natsuume-clitoris-summer-plum",
    "title": "Chris Natsuume - Clitoris Summer Plum",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Chris Natsuume - Clitoris Summer Plum 在Newtown Hotel上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/chris-natsuume-clitoris-summer-plum/",
    "booking": "https://sydneyfringe.com/events/chris-natsuume-clitoris-summer-plum/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-20-2026-081856-1655.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "jay-yamaki-anyway-she-died",
    "title": "Jay Yamaki - Anyway, she died",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Jay Yamaki - Anyway, she died 在Newtown Hotel上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/jay-yamaki-anyway-she-died/",
    "booking": "https://sydneyfringe.com/events/jay-yamaki-anyway-she-died/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-20-2026-084552-3249.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "p-p-p-party",
    "title": "P-P-P-Party",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "pyt",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 30 分钟",
    "desc": "P-P-P-Party 在PYT Fairfield上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/p-p-p-party/",
    "booking": "https://sydneyfringe.com/events/p-p-p-party/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-01-2026-061430-2520.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "snape-life-after-voldemort",
    "title": "Snape: Life after Voldemort",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-18",
    "end": "2026-09-18",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Snape: Life after Voldemort 在Factory Theatre上演，演期 2026-09-18 至 2026-09-18，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/snape-life-after-voldemort/",
    "booking": "https://sydneyfringe.com/events/snape-life-after-voldemort/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "21:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-18 至 2026-09-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-16-2026-111603-1383.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "sorry-my-mum-won-t-let-me",
    "title": "Sorry, My Mum Won’t Let Me",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-27",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Sorry, My Mum Won’t Let Me 在Factory Theatre上演，演期 2026-09-24 至 2026-09-27，已公布 4 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/sorry-my-mum-wont-let-me/",
    "booking": "https://sydneyfringe.com/events/sorry-my-mum-wont-let-me/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "18:45",
        ""
      ],
      [
        "2026-09-25",
        "18:45",
        ""
      ],
      [
        "2026-09-26",
        "18:45",
        ""
      ],
      [
        "2026-09-27",
        "17:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-09-24 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-14-2026-123532-9484.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "peter-gleeson-ahh-what-no-leave-me-alone",
    "title": "Peter Gleeson : Ahh What?! No! Leave Me Alone",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-27",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Peter Gleeson : Ahh What?! No! Leave Me Alone 在Newtown Hotel上演，演期 2026-09-23 至 2026-09-27，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/peter-gleeson-ahh-what-no-leave-me-alone/",
    "booking": "https://sydneyfringe.com/events/peter-gleeson-ahh-what-no-leave-me-alone/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "19:45",
        ""
      ],
      [
        "2026-09-25",
        "19:45",
        ""
      ],
      [
        "2026-09-27",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-09-23 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-051723-5179.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "break-through-an-evening-of-love-heartbreak-and-moving-on",
    "title": "Break Through: An Evening of Love, Heartbreak, and Moving On",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Break Through: An Evening of Love, Heartbreak, and Moving On 在Marrickville Town Hall上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/break-through-an-evening-of-love-heartbreak-and-moving-on/",
    "booking": "https://sydneyfringe.com/events/break-through-an-evening-of-love-heartbreak-and-moving-on/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "19:30",
        ""
      ],
      [
        "2026-09-23",
        "19:30",
        ""
      ],
      [
        "2026-09-24",
        "19:30",
        ""
      ],
      [
        "2026-09-25",
        "19:30",
        ""
      ],
      [
        "2026-09-26",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Safe Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-31-2026-144916-5299.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "oink",
    "title": "Oink",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-01",
    "end": "2026-10-02",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Oink 在Factory Theatre上演，演期 2026-10-01 至 2026-10-02，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/oink/",
    "booking": "https://sydneyfringe.com/events/oink/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-01",
        "20:00",
        ""
      ],
      [
        "2026-10-02",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-10-01 至 2026-10-02）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-16-2026-124935-4331.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "ethnic-comedy-dinner",
    "title": "Ethnic Comedy Dinner",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "barrelbelow",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 21,
    "priceText": "A$21 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Ethnic Comedy Dinner 在Barrel Below上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/ethnic-comedy-dinner/",
    "booking": "https://sydneyfringe.com/events/ethnic-comedy-dinner/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "17:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Multicultural Comedy Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-053325-4263.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "i-m-italian-but-it-s-not-my-fault",
    "title": "I'm Italian (But it's not my fault)",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "barrelbelow",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-26",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "I'm Italian (But it's not my fault) 在Barrel Below上演，演期 2026-09-25 至 2026-09-26，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/im-italian-but-its-not-my-fault/",
    "booking": "https://sydneyfringe.com/events/im-italian-but-its-not-my-fault/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "22:15",
        ""
      ],
      [
        "2026-09-26",
        "16:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-25 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Multicultural Comedy Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-20-2026-103700-8702.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "rogue",
    "title": "Rogue",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-18",
    "end": "2026-09-18",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Rogue 在Factory Theatre上演，演期 2026-09-18 至 2026-09-18，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/rogue/",
    "booking": "https://sydneyfringe.com/events/rogue/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-18 至 2026-09-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-032520-5063.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-streets-are-paved-with-murder",
    "title": "The Streets Are Paved With Murder",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "The Streets Are Paved With Murder 在Factory Theatre上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-streets-are-paved-with-murder/",
    "booking": "https://sydneyfringe.com/events/the-streets-are-paved-with-murder/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "16:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-133552-3855.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "john-glover-andy-procopis-singlet-comedians",
    "title": "John Glover & Andy Procopis - Singlet Comedians",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "comedystore",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-25",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "John Glover & Andy Procopis - Singlet Comedians 在The Comedy Store上演，演期 2026-09-25 至 2026-09-25，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/john-glover-andy-procopis-singlet-comedians/",
    "booking": "https://sydneyfringe.com/events/john-glover-andy-procopis-singlet-comedians/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "19:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-25 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-15-2026-072519-9220.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "gag-race-a-queer-comedy-competition",
    "title": "Gag Race: A Queer Comedy Competition",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-04",
    "end": "2026-09-04",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Gag Race: A Queer Comedy Competition 在Factory Theatre上演，演期 2026-09-04 至 2026-09-04，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/gag-race-a-queer-comedy-competition/",
    "booking": "https://sydneyfringe.com/events/gag-race-a-queer-comedy-competition/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-04",
        "21:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-04 至 2026-09-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-15-2026-055011-9853.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "first-nations-headliners",
    "title": "First Nations Headliners",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "First Nations Headliners 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/first-nations-headliners/",
    "booking": "https://sydneyfringe.com/events/first-nations-headliners/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "20:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-064808-3179.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "stop-look-think-are-you-eating-yourself",
    "title": "Stop, Look, Think- are you eating yourself?",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Stop, Look, Think- are you eating yourself? 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/stop-look-think-are-you-eating-yourself/",
    "booking": "https://sydneyfringe.com/events/stop-look-think-are-you-eating-yourself/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-16-2026-080222-2528.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "opera-s-bad-girl",
    "title": "Opera's Bad Girl",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-11",
    "end": "2026-09-11",
    "price": 33,
    "priceText": "A$33 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Opera's Bad Girl 在Marrickville Town Hall上演，演期 2026-09-11 至 2026-09-11，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/operas-bad-girl/",
    "booking": "https://sydneyfringe.com/events/operas-bad-girl/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-11",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-11 至 2026-09-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Safe Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-05-2026-080030-1157.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "navigating-normal-liam-daley",
    "title": "Navigating Normal - Liam Daley",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Navigating Normal - Liam Daley 在Newtown Hotel上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/navigating-normal-liam-daley/",
    "booking": "https://sydneyfringe.com/events/navigating-normal-liam-daley/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-19-2026-060254-3085.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "comedian-vs-chatgpt",
    "title": "Comedian vs ChatGPT",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-27",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Comedian vs ChatGPT 在Factory Theatre上演，演期 2026-09-26 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/comedian-vs-chatgpt/",
    "booking": "https://sydneyfringe.com/events/comedian-vs-chatgpt/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "18:45",
        ""
      ],
      [
        "2026-09-27",
        "17:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/09-08-2026-020255-2845.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "bonehead-lily-hensby",
    "title": "Bonehead - Lily Hensby",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Bonehead - Lily Hensby 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/lily-hensby/",
    "booking": "https://sydneyfringe.com/events/lily-hensby/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "20:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-06-2026-015328-8000.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "tripping-up-that-hill",
    "title": "Tripping Up That Hill",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Tripping Up That Hill 在Erskineville Town Hall上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/tripping-up-that-hill/",
    "booking": "https://sydneyfringe.com/events/tripping-up-that-hill/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Boom Boom Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/04-09-2026-013442-8290.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "kaleidoscope",
    "title": "Kaleidoscope",
    "genre": "马戏",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Kaleidoscope 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/kaleidoscope/",
    "booking": "https://sydneyfringe.com/events/kaleidoscope/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "13:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Virago",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-25-2026-051428-5728.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "double-date-andrew-hastings-lochlann-mcallister",
    "title": "Double Date - Andrew Hastings & Lochlann McAllister",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Double Date - Andrew Hastings & Lochlann McAllister 在Factory Theatre上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/double-date-andrew-hastings-lochlann-mcallister/",
    "booking": "https://sydneyfringe.com/events/double-date-andrew-hastings-lochlann-mcallister/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-033938-7853.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "ghosts-at-play",
    "title": "Ghosts at Play",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-27",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Ghosts at Play 在Factory Theatre上演，演期 2026-09-26 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/ghosts-at-play/",
    "booking": "https://sydneyfringe.com/events/ghosts-at-play/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "17:00",
        ""
      ],
      [
        "2026-09-27",
        "16:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-24-2026-030312-7339.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "andrew-stokes-tired-trope",
    "title": "Andrew Stokes - Tired Trope",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-03",
    "end": "2026-10-03",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 40 分钟",
    "desc": "Andrew Stokes - Tired Trope 在Factory Theatre上演，演期 2026-10-03 至 2026-10-03，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/tired-trope/",
    "booking": "https://sydneyfringe.com/events/tired-trope/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-03",
        "17:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-10-03 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-111445-2324.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "i-m-a-lesbian-but-i-really-love-men",
    "title": "I'm a Lesbian but I Really Love Men",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "I'm a Lesbian but I Really Love Men 在Erskineville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/im-a-lesbian-but-i-really-love-men/",
    "booking": "https://sydneyfringe.com/events/im-a-lesbian-but-i-really-love-men/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Spare Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-19-2026-075409-3522.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "caffeine-and-comedy-rave",
    "title": "Caffeine And Comedy Rave",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "barrelbelow",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Caffeine And Comedy Rave 在Barrel Below上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/caffeine-and-comedy-rave/",
    "booking": "https://sydneyfringe.com/events/caffeine-and-comedy-rave/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "14:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Multicultural Comedy Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-11-2026-030024-4199.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "all-india-mass-migration-comedy",
    "title": "All India Mass Migration Comedy",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "barrelbelow",
    "company": "",
    "start": "2026-09-18",
    "end": "2026-09-18",
    "price": 26,
    "priceText": "A$26 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "All India Mass Migration Comedy 在Barrel Below上演，演期 2026-09-18 至 2026-09-18，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/all-india-mass-migration-comedy/",
    "booking": "https://sydneyfringe.com/events/all-india-mass-migration-comedy/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "20:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-18 至 2026-09-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Multicultural Comedy Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-03-2026-034541-6355.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "same-girl-online-now",
    "title": "Same girl: online now",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-25",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Same girl: online now 在Factory Theatre上演，演期 2026-09-24 至 2026-09-25，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/same-girl-online-now/",
    "booking": "https://sydneyfringe.com/events/same-girl-online-now/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "21:15",
        ""
      ],
      [
        "2026-09-25",
        "21:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-24 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-10-2026-033011-6253.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "michelle-azevedo-all-that-glitters",
    "title": "Michelle Azevedo - All That Glitters",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-25",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Michelle Azevedo - All That Glitters 在Factory Theatre上演，演期 2026-09-24 至 2026-09-25，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/michelle-azevedo-all-that-glitters/",
    "booking": "https://sydneyfringe.com/events/michelle-azevedo-all-that-glitters/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "20:00",
        ""
      ],
      [
        "2026-09-25",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-24 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-163036-5428.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "off-leash",
    "title": "Off Leash",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 80 分钟",
    "desc": "Off Leash 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/off-leash/",
    "booking": "https://sydneyfringe.com/events/off-leash/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "20:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-060545-4451.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "freya-morton-my-cat-is-a-gay-man",
    "title": "Freya Morton - My Cat Is A Gay Man",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-01",
    "end": "2026-10-03",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Freya Morton - My Cat Is A Gay Man 在Factory Theatre上演，演期 2026-10-01 至 2026-10-03，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/freya-morton-my-cat-is-a-gay-man/",
    "booking": "https://sydneyfringe.com/events/freya-morton-my-cat-is-a-gay-man/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-01",
        "21:30",
        ""
      ],
      [
        "2026-10-02",
        "21:30",
        ""
      ],
      [
        "2026-10-03",
        "21:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-10-01 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-035028-9327.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "curtesy-or-death",
    "title": "Curtesy or Death",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-03",
    "end": "2026-10-03",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "Curtesy or Death 在Factory Theatre上演，演期 2026-10-03 至 2026-10-03，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/ms-mary-penny-moors/",
    "booking": "https://sydneyfringe.com/events/ms-mary-penny-moors/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-03",
        "17:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-10-03 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-16-2026-063332-3946.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "toboggan",
    "title": "Toboggan",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-27",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Toboggan 在Factory Theatre上演，演期 2026-09-26 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/toboggan/",
    "booking": "https://sydneyfringe.com/events/toboggan/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "17:15",
        ""
      ],
      [
        "2026-09-27",
        "16:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-24-2026-053756-7894.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "comedian-com-au",
    "title": "Comedian.com.au",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Comedian.com.au 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/comedian-com-au/",
    "booking": "https://sydneyfringe.com/events/comedian-com-au/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "16:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-054509-2170.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "parenting-fails-future-therapy-bills",
    "title": "Parenting Fails & Future Therapy Bills",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-27",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Parenting Fails & Future Therapy Bills 在Factory Theatre上演，演期 2026-09-26 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/parenting-fails-future-therapy-bills/",
    "booking": "https://sydneyfringe.com/events/parenting-fails-future-therapy-bills/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "20:00",
        ""
      ],
      [
        "2026-09-27",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-11-2026-030356-6657.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "decadunce",
    "title": "Decadunce",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 27.5,
    "priceText": "A$27.5 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Decadunce 在Qtopia Sydney上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/decadunce/",
    "booking": "https://sydneyfringe.com/events/decadunce/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Substation",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-11-2026-201833-8739.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "cherub-tarsh-jago",
    "title": "Cherub - Tarsh Jago",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-04",
    "end": "2026-09-04",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Cherub - Tarsh Jago 在Factory Theatre上演，演期 2026-09-04 至 2026-09-04，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/cherub-tarsh-jago/",
    "booking": "https://sydneyfringe.com/events/cherub-tarsh-jago/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-04",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-04 至 2026-09-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-16-2026-050737-1846.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "a-modern-australian-story",
    "title": "A (modern) Australian Story",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-25",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "A (modern) Australian Story 在Factory Theatre上演，演期 2026-09-24 至 2026-09-25，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/a-modern-australian-story/",
    "booking": "https://sydneyfringe.com/events/a-modern-australian-story/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "18:30",
        ""
      ],
      [
        "2026-09-25",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-24 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-14-2026-143744-9223.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "matt-okine-no-10-hope-st-encore",
    "title": "MATT OKINE: NO. 10 HOPE ST - ENCORE",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "comedystore",
    "company": "",
    "start": "2026-09-04",
    "end": "2026-09-04",
    "price": 39.9,
    "priceText": "A$39.9 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "MATT OKINE: NO. 10 HOPE ST - ENCORE 在The Comedy Store上演，演期 2026-09-04 至 2026-09-04，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/matt-okine-no-10-hope-st-encore/",
    "booking": "https://sydneyfringe.com/events/matt-okine-no-10-hope-st-encore/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-04",
        "20:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-04 至 2026-09-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-06-2026-070838-6404.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "laksh-maheshwari",
    "title": "LAKSH MAHESHWARI",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "comedystore",
    "company": "",
    "start": "2026-09-11",
    "end": "2026-09-11",
    "price": 54.95,
    "priceText": "A$54.95 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "LAKSH MAHESHWARI 在The Comedy Store上演，演期 2026-09-11 至 2026-09-11，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/laksh-maheshwari/",
    "booking": "https://sydneyfringe.com/events/laksh-maheshwari/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-11",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-11 至 2026-09-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-22-2026-075526-4065.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "joe-daymond-early-access",
    "title": "JOE DAYMOND - EARLY ACCESS",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "comedystore",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-24",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "JOE DAYMOND - EARLY ACCESS 在The Comedy Store上演，演期 2026-09-24 至 2026-09-24，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/joe-daymond/",
    "booking": "https://sydneyfringe.com/events/joe-daymond/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "19:45",
        ""
      ],
      [
        "2026-09-24",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-24 至 2026-09-24）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-08-2026-015606-2676.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-rocky-horror-singalonga-cabaret-show",
    "title": "The Rocky Horror Singalonga Cabaret Show",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-26",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "The Rocky Horror Singalonga Cabaret Show 在Marrickville Town Hall上演，演期 2026-09-24 至 2026-09-26，已公布 4 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/rocky-horror/",
    "booking": "https://sydneyfringe.com/events/rocky-horror/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "21:00",
        ""
      ],
      [
        "2026-09-25",
        "21:00",
        ""
      ],
      [
        "2026-09-26",
        "19:30",
        ""
      ],
      [
        "2026-09-26",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-09-24 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Chambers",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-084231-2805.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "eurovision",
    "title": "Eurovision",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-26",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Eurovision 在Marrickville Town Hall上演，演期 2026-09-26 至 2026-09-26，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/eurovision/",
    "booking": "https://sydneyfringe.com/events/eurovision/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-26 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Chambers",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-122037-2148.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "some-homo-sapien",
    "title": "Some Homo Sapien",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-03",
    "end": "2026-10-03",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Some Homo Sapien 在Factory Theatre上演，演期 2026-10-03 至 2026-10-03，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/some-homo-sapien/",
    "booking": "https://sydneyfringe.com/events/some-homo-sapien/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-03",
        "21:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-10-03 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/09-11-2026-011233-3668.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "amy-ruffle-vampire",
    "title": "Amy Ruffle - Vampire",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-18",
    "end": "2026-09-18",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Amy Ruffle - Vampire 在Factory Theatre上演，演期 2026-09-18 至 2026-09-18，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/amy-ruffle-vampire/",
    "booking": "https://sydneyfringe.com/events/amy-ruffle-vampire/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "21:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-18 至 2026-09-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-043157-8113.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "sarah-ison-hot-seat",
    "title": "Sarah Ison - Hot Seat",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-01",
    "end": "2026-10-01",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Sarah Ison - Hot Seat 在Factory Theatre上演，演期 2026-10-01 至 2026-10-01，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/sarah-ison-hot-seat/",
    "booking": "https://sydneyfringe.com/events/sarah-ison-hot-seat/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-01",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-10-01 至 2026-10-01）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-055349-1319.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "mickey-d-the-culturally-appropriate-appropriation-society",
    "title": "MICKEY D - THE CULTURALLY APPROPRIATE APPROPRIATION SOCIETY",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "comedystore",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 47,
    "priceText": "A$47 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "MICKEY D - THE CULTURALLY APPROPRIATE APPROPRIATION SOCIETY 在The Comedy Store上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/mickey-d-the-culturally-appropriate-appropriation-society/",
    "booking": "https://sydneyfringe.com/events/mickey-d-the-culturally-appropriate-appropriation-society/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-025544-9258.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "david-rose",
    "title": "DAVID ROSE",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "comedystore",
    "company": "",
    "start": "2026-09-10",
    "end": "2026-09-10",
    "price": 32,
    "priceText": "A$32 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "DAVID ROSE 在The Comedy Store上演，演期 2026-09-10 至 2026-09-10，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/david-rose/",
    "booking": "https://sydneyfringe.com/events/david-rose/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-10",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-10 至 2026-09-10）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-030423-4048.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "nick-harriott-secret-show-shh",
    "title": "Nick Harriott - Secret Show (Shh)",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Nick Harriott - Secret Show (Shh) 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/nick-harriott-secret-show-shh/",
    "booking": "https://sydneyfringe.com/events/nick-harriott-secret-show-shh/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "17:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-121714-2771.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "party-animals",
    "title": "Party Animals",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-30",
    "end": "2026-10-11",
    "price": 29,
    "priceText": "A$29 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Party Animals 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-30 至 2026-10-11，已公布 11 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/party-animals/",
    "booking": "https://sydneyfringe.com/events/party-animals/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-30",
        "09:30",
        ""
      ],
      [
        "2026-10-01",
        "09:30",
        ""
      ],
      [
        "2026-10-02",
        "09:30",
        ""
      ],
      [
        "2026-10-03",
        "09:30",
        ""
      ],
      [
        "2026-10-04",
        "09:30",
        ""
      ],
      [
        "2026-10-06",
        "09:30",
        ""
      ],
      [
        "2026-10-07",
        "09:30",
        ""
      ],
      [
        "2026-10-08",
        "09:30",
        ""
      ],
      [
        "2026-10-09",
        "09:30",
        ""
      ],
      [
        "2026-10-10",
        "09:30",
        ""
      ],
      [
        "2026-10-11",
        "09:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 11 场（2026-09-30 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-15-2026-162047-8533.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "its-flipping-the-script",
    "title": "ITS Flipping The Script",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "improv",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "ITS Flipping The Script 在Improv Theatre Sydney上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/its-flipping-the-script/",
    "booking": "https://sydneyfringe.com/events/its-flipping-the-script/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-154200-9822.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "bin-night",
    "title": "Bin Night",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-01",
    "end": "2026-10-03",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Bin Night 在Factory Theatre上演，演期 2026-10-01 至 2026-10-03，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/bin-night/",
    "booking": "https://sydneyfringe.com/events/bin-night/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-01",
        "21:15",
        ""
      ],
      [
        "2026-10-02",
        "21:15",
        ""
      ],
      [
        "2026-10-03",
        "21:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-10-01 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-11-2026-114332-8311.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "brandy-tsang-all-up-in-my-feels",
    "title": "Brandy Tsang - All Up In My Feels",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-24",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Brandy Tsang - All Up In My Feels 在Factory Theatre上演，演期 2026-09-24 至 2026-09-24，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/brandy-tsang-all-up-in-my-feels/",
    "booking": "https://sydneyfringe.com/events/brandy-tsang-all-up-in-my-feels/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-24 至 2026-09-24）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-14-2026-023403-6318.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "guneet-kaur-sharper",
    "title": "Guneet Kaur - Sharper",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Guneet Kaur - Sharper 在Factory Theatre上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/sharper/",
    "booking": "https://sydneyfringe.com/events/sharper/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "20:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-24-2026-032112-3359.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "pretty-ugly",
    "title": "Pretty Ugly",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 28,
    "priceText": "A$28 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Pretty Ugly 在Qtopia Sydney上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/pretty-ugly/",
    "booking": "https://sydneyfringe.com/events/pretty-ugly/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Substation",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-053235-5165.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-fool-or-francesca-giselle",
    "title": "THE FOOL (or, Francesca Giselle)",
    "genre": "舞蹈",
    "scale": "独立制作",
    "venue": "pact",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 37,
    "priceText": "A$37 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "THE FOOL (or, Francesca Giselle) 在PACT Centre for Emerging Artists上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-fool-or-francesca-giselle/",
    "booking": "https://sydneyfringe.com/events/the-fool-or-francesca-giselle/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Made In Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-02-2026-051027-3855.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "maddie-stokes-business",
    "title": "Maddie Stokes - Business",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-04",
    "end": "2026-09-04",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Maddie Stokes - Business 在Factory Theatre上演，演期 2026-09-04 至 2026-09-04，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/business/",
    "booking": "https://sydneyfringe.com/events/business/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-04",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-04 至 2026-09-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-070350-4008.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "chris-mcallister-s-reputation",
    "title": "Chris McAllister's Reputation",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "comedystore",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-25",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Chris McAllister's Reputation 在The Comedy Store上演，演期 2026-09-25 至 2026-09-25，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/chris-mcallisters-reputation/",
    "booking": "https://sydneyfringe.com/events/chris-mcallisters-reputation/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-25 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-064049-2183.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "frankie-rowsthorn-wip",
    "title": "Frankie Rowsthorn - WIP",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-01",
    "end": "2026-10-03",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Frankie Rowsthorn - WIP 在Factory Theatre上演，演期 2026-10-01 至 2026-10-03，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/frankie-rowasthorne-wip/",
    "booking": "https://sydneyfringe.com/events/frankie-rowasthorne-wip/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-01",
        "20:00",
        ""
      ],
      [
        "2026-10-02",
        "20:00",
        ""
      ],
      [
        "2026-10-03",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-10-01 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-20-2026-070314-3038.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "trash-test-dummies-circus",
    "title": "Trash Test Dummies Circus",
    "genre": "亲子剧",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-10-11",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Trash Test Dummies Circus 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-26 至 2026-10-11，已公布 8 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/trash-test-dummies-circus/",
    "booking": "https://sydneyfringe.com/events/trash-test-dummies-circus/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "13:30",
        ""
      ],
      [
        "2026-09-27",
        "13:30",
        ""
      ],
      [
        "2026-10-06",
        "13:30",
        ""
      ],
      [
        "2026-10-07",
        "13:30",
        ""
      ],
      [
        "2026-10-08",
        "13:30",
        ""
      ],
      [
        "2026-10-09",
        "13:30",
        ""
      ],
      [
        "2026-10-10",
        "13:30",
        ""
      ],
      [
        "2026-10-11",
        "13:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 8 场（2026-09-26 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Bunker",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-19-2026-032836-9874.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "roast-battle",
    "title": "Roast Battle",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "comedystore",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Roast Battle 在The Comedy Store上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/roast-battle/",
    "booking": "https://sydneyfringe.com/events/roast-battle/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-14-2026-031038-1159.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "return-of-the-godz",
    "title": "Return of the Godz",
    "genre": "马戏",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-10-11",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 90 分钟",
    "desc": "Return of the Godz 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-23 至 2026-10-11，已公布 15 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/return-of-the-godz/",
    "booking": "https://sydneyfringe.com/events/return-of-the-godz/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "20:00",
        ""
      ],
      [
        "2026-09-24",
        "20:00",
        ""
      ],
      [
        "2026-09-25",
        "20:00",
        ""
      ],
      [
        "2026-09-26",
        "20:00",
        ""
      ],
      [
        "2026-09-27",
        "20:00",
        ""
      ],
      [
        "2026-09-30",
        "20:00",
        ""
      ],
      [
        "2026-10-01",
        "20:00",
        ""
      ],
      [
        "2026-10-02",
        "20:00",
        ""
      ],
      [
        "2026-10-03",
        "20:00",
        ""
      ],
      [
        "2026-10-04",
        "20:00",
        ""
      ],
      [
        "2026-10-07",
        "20:00",
        ""
      ],
      [
        "2026-10-08",
        "20:00",
        ""
      ],
      [
        "2026-10-09",
        "20:00",
        ""
      ],
      [
        "2026-10-10",
        "20:00",
        ""
      ],
      [
        "2026-10-11",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 15 场（2026-09-23 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Virago",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-28-2026-093421-4772.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "harry-jun-k-comedy-wip",
    "title": "Harry Jun: K-Comedy - WIP",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "comedystore",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Harry Jun: K-Comedy - WIP 在The Comedy Store上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/harry-jun-k-comedy-wip/",
    "booking": "https://sydneyfringe.com/events/harry-jun-k-comedy-wip/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-013921-3161.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "luke-heggie-daniel-townes-jen-carnovale-sorry-i-asked",
    "title": "Luke Heggie, Daniel Townes & Jen Carnovale - Sorry I Asked",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-01",
    "end": "2026-10-03",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Luke Heggie, Daniel Townes & Jen Carnovale - Sorry I Asked 在Factory Theatre上演，演期 2026-10-01 至 2026-10-03，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/luke-heggie-daniel-townes-jen-carnovale-sorry-i-asked/",
    "booking": "https://sydneyfringe.com/events/luke-heggie-daniel-townes-jen-carnovale-sorry-i-asked/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-01",
        "20:15",
        ""
      ],
      [
        "2026-10-02",
        "20:15",
        ""
      ],
      [
        "2026-10-03",
        "20:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-10-01 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-16-2026-042927-4069.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "jennifer-marshall-i-paid-21-000-for-this",
    "title": "Jennifer Marshall - I Paid $21,000 for this?",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-04",
    "end": "2026-09-04",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Jennifer Marshall - I Paid $21,000 for this? 在Factory Theatre上演，演期 2026-09-04 至 2026-09-04，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/i-payed-21000-for-this/",
    "booking": "https://sydneyfringe.com/events/i-payed-21000-for-this/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-04",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-04 至 2026-09-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-12-2026-035149-3611.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "copa-on-the-rocks",
    "title": "Copa on The Rocks",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "fringeontherocks",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-10-11",
    "price": 39,
    "priceText": "A$39 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 180 分钟",
    "desc": "Copa on The Rocks 在Fringe on The Rocks上演，演期 2026-09-23 至 2026-10-11，已公布 15 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/copa-on-the-rocks/",
    "booking": "https://sydneyfringe.com/events/copa-on-the-rocks/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "19:00",
        ""
      ],
      [
        "2026-09-24",
        "19:00",
        ""
      ],
      [
        "2026-09-25",
        "19:00",
        ""
      ],
      [
        "2026-09-26",
        "19:00",
        ""
      ],
      [
        "2026-09-27",
        "19:00",
        ""
      ],
      [
        "2026-09-30",
        "19:00",
        ""
      ],
      [
        "2026-10-01",
        "19:00",
        ""
      ],
      [
        "2026-10-02",
        "19:00",
        ""
      ],
      [
        "2026-10-03",
        "19:00",
        ""
      ],
      [
        "2026-10-04",
        "19:00",
        ""
      ],
      [
        "2026-10-07",
        "19:00",
        ""
      ],
      [
        "2026-10-08",
        "19:00",
        ""
      ],
      [
        "2026-10-09",
        "19:00",
        ""
      ],
      [
        "2026-10-10",
        "19:00",
        ""
      ],
      [
        "2026-10-11",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 15 场（2026-09-23 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "6-8 Atherden St, Ground Floor",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-24-2026-055300-3159.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "barney-s-sports-vs-entertainment-comedy-showdown",
    "title": "Barney’s Sports vs Entertainment Comedy Showdown",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-10-01",
    "end": "2026-10-03",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Barney’s Sports vs Entertainment Comedy Showdown 在Factory Theatre上演，演期 2026-10-01 至 2026-10-03，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/barneys-sports-vs-entertainment-comedy-showdown/",
    "booking": "https://sydneyfringe.com/events/barneys-sports-vs-entertainment-comedy-showdown/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-01",
        "18:30",
        ""
      ],
      [
        "2026-10-02",
        "18:30",
        ""
      ],
      [
        "2026-10-03",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-10-01 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-16-2026-080106-4888.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "dipskit-skitload",
    "title": "Dipskit - Skitload",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Dipskit - Skitload 在Factory Theatre上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/skitload/",
    "booking": "https://sydneyfringe.com/events/skitload/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "16:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-141046-4721.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "nonsense-and-sensibility",
    "title": "Nonsense and Sensibility",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-18",
    "end": "2026-09-18",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Nonsense and Sensibility 在Factory Theatre上演，演期 2026-09-18 至 2026-09-18，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/nonsense-and-sensibility/",
    "booking": "https://sydneyfringe.com/events/nonsense-and-sensibility/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "21:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-18 至 2026-09-18）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-28-2026-134752-7703.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "on-the-cusp",
    "title": "“On the Cusp”",
    "genre": "舞蹈",
    "scale": "独立制作",
    "venue": "drillhall",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 120 分钟",
    "desc": "“On the Cusp” 在The Drill Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/on-the-cusp/",
    "booking": "https://sydneyfringe.com/events/on-the-cusp/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-25-2026-052424-5378.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-red-room-a-burlesque-cabaret-revue",
    "title": "The Red Room - A Burlesque & Cabaret Revue",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "zenith",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 55,
    "priceText": "A$55 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 120 分钟",
    "desc": "The Red Room - A Burlesque & Cabaret Revue 在Zenith Theatre上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/va-voom-productions-present-the-red-room/",
    "booking": "https://sydneyfringe.com/events/va-voom-productions-present-the-red-room/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-24-2026-100256-4360.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "4-shows-in-1-two-short-comedy-plays-a-short-musical-on-modern-love-plus-a-cabaret",
    "title": "4 Shows in 1: Two Short Comedy Plays, a Short Musical on Modern Love, plus a Cabaret",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "low302",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-23",
    "price": 44,
    "priceText": "A$44 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "4 Shows in 1: Two Short Comedy Plays, a Short Musical on Modern Love, plus a Cabaret 在Low 302上演，演期 2026-09-23 至 2026-09-23，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/an-evening-of-two-short-comedy-plays-a-short-musical-on-modern-love-plus-a-cabaret/",
    "booking": "https://sydneyfringe.com/events/an-evening-of-two-short-comedy-plays-a-short-musical-on-modern-love-plus-a-cabaret/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-23 至 2026-09-23）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-24-2026-042243-6087.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "1984-the-musical",
    "title": "1984! The Musical!",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "flightpath",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 29,
    "priceText": "A$29 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 120 分钟",
    "desc": "1984! The Musical! 在Flight Path Theatre上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/1984-the-musical/",
    "booking": "https://sydneyfringe.com/events/1984-the-musical/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-22-2026-075749-3015.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "naughty-baby",
    "title": "“Naughty Baby”",
    "genre": "卡巴莱",
    "scale": "独立制作",
    "venue": "seandollys",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 55,
    "priceText": "A$55 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 90 分钟",
    "desc": "“Naughty Baby” 在Sean & Dolly's上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/naughty-baby/",
    "booking": "https://sydneyfringe.com/events/naughty-baby/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-19-2026-051940-6423.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "a-moment-of-redacted",
    "title": "A MOMENT OF (redacted)",
    "genre": "舞蹈",
    "scale": "独立制作",
    "venue": "shepherd21",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 40,
    "priceText": "A$40 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "A MOMENT OF (redacted) 在21 Shepherd上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/a-moment-of-redacted/",
    "booking": "https://sydneyfringe.com/events/a-moment-of-redacted/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-055543-9572.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "momentum",
    "title": "Momentum",
    "genre": "舞蹈",
    "scale": "独立制作",
    "venue": "chippen",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-26",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Momentum 在Chippen St Theatre上演，演期 2026-09-24 至 2026-09-26，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/momentum/",
    "booking": "https://sydneyfringe.com/events/momentum/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "19:30",
        ""
      ],
      [
        "2026-09-25",
        "19:30",
        ""
      ],
      [
        "2026-09-26",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-09-24 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-28-2026-052331-6384.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-undead-collective-documentary",
    "title": "The Undead Collective Documentary",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "escac",
    "company": "",
    "start": "2026-09-21",
    "end": "2026-09-21",
    "price": 34.5,
    "priceText": "A$34.5 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "The Undead Collective Documentary 在East Sydney Community and Arts Centre上演，演期 2026-09-21 至 2026-09-21，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-undead-collective-documentary/",
    "booking": "https://sydneyfringe.com/events/the-undead-collective-documentary/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-21",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-21 至 2026-09-21）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-26-2026-034317-1063.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "laughs-with-luce",
    "title": "Laughs with Luce",
    "genre": "喜剧",
    "scale": "独立制作",
    "venue": "pridecentre",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 18,
    "priceText": "A$18 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 70 分钟",
    "desc": "Laughs with Luce 在Inner West Pride Centre上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/laughs-with-luce/",
    "booking": "https://sydneyfringe.com/events/laughs-with-luce/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Pride Hall",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-13-2026-154643-2759.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-dragon-child-and-the-twelve-animals-of-the-zodiac",
    "title": "The Dragon Child and the twelve animals of the Zodiac",
    "genre": "其他",
    "scale": "商业巡演",
    "venue": "sydneyevent",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-26",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "The Dragon Child and the twelve animals of the Zodiac 在Sydney Event Centre上演，演期 2026-09-26 至 2026-09-26，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/the-dragon-child-and-the-twelve-pyrmont-26-09-2026/event/130064EFCF6F6D22",
    "booking": "https://www.ticketmaster.com.au/the-dragon-child-and-the-twelve-pyrmont-26-09-2026/event/130064EFCF6F6D22",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "14:00",
        ""
      ],
      [
        "2026-09-26",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-26 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20"
  },
  {
    "id": "cheek-live-state-of-the-nation-with-hannah-ferguson",
    "title": "CHEEK LIVE: State of the Nation with Hannah Ferguson",
    "genre": "其他",
    "scale": "商业巡演",
    "venue": "state",
    "company": "FANE",
    "start": "2026-10-02",
    "end": "2026-10-02",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "CHEEK LIVE: State of the Nation with Hannah Ferguson 在State Theatre上演，演期 2026-10-02 至 2026-10-02，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/cheek-live-state-of-the-nation-sydney-02-10-2026/event/130064DE84C51CF2",
    "booking": "https://www.ticketmaster.com.au/cheek-live-state-of-the-nation-sydney-02-10-2026/event/130064DE84C51CF2",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-02",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-10-02 至 2026-10-02）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/07/06153154/CheekLive2026_750x750_TF.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/hannah-ferguson/",
    "imageCredit": "官方宣传图 © State Theatre"
  },
  {
    "id": "mystique-a-journey-beyond-reality",
    "title": "Mystique - A Journey Beyond Reality",
    "genre": "其他",
    "scale": "商业巡演",
    "venue": "state",
    "company": "BOYD PRODUCTIONS",
    "start": "2026-10-10",
    "end": "2026-10-10",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Mystique - A Journey Beyond Reality 在State Theatre上演，演期 2026-10-10 至 2026-10-10，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/mystique-a-journey-beyond-reality-sydney-10-10-2026/event/130064E3A6003492",
    "booking": "https://www.ticketmaster.com.au/mystique-a-journey-beyond-reality-sydney-10-10-2026/event/130064E3A6003492",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-10",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-10-10 至 2026-10-10）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2025/04/23154705/MYST_750x750_State.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/mystique/",
    "imageCredit": "官方宣传图 © State Theatre"
  },
  {
    "id": "chris-connor-viva-elvis",
    "title": "CHRIS CONNOR - VIVA ELVIS",
    "genre": "其他",
    "scale": "商业巡演",
    "venue": "state",
    "company": "DOM ARPA PRODUCTIONS",
    "start": "2026-10-11",
    "end": "2026-10-11",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "CHRIS CONNOR - VIVA ELVIS 在State Theatre上演，演期 2026-10-11 至 2026-10-11，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/chris-connor-viva-elvis-sydney-11-10-2026/event/130064A1C7C77240",
    "booking": "https://www.ticketmaster.com.au/chris-connor-viva-elvis-sydney-11-10-2026/event/130064A1C7C77240",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-11",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-10-11 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/05/03162118/ChrisC26-750x750-1.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/viva-elvis/",
    "imageCredit": "官方宣传图 © State Theatre"
  },
  {
    "id": "dance-poem-great-harmony",
    "title": "Dance Poem - Great Harmony",
    "genre": "其他",
    "scale": "商业巡演",
    "venue": "state",
    "company": "Chinese Wisteria Dancing of Sydney",
    "start": "2026-11-01",
    "end": "2026-11-01",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Dance Poem - Great Harmony 在State Theatre上演，演期 2026-11-01 至 2026-11-01，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://www.ticketmaster.com.au/dance-poem-great-harmony-sydney-01-11-2026/event/130065288829227C",
    "booking": "https://www.ticketmaster.com.au/dance-poem-great-harmony-sydney-01-11-2026/event/130065288829227C",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-11-01",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-11-01 至 2026-11-01）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/09/10222640/Website-image-1.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/golden-harmony/",
    "imageCredit": "官方宣传图 © State Theatre"
  },
  {
    "id": "wes-carr-the-springsteen-songbook-unplugged",
    "title": "Wes Carr - The Springsteen Songbook: Unplugged",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "fools",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Wes Carr - The Springsteen Songbook: Unplugged 在Fool's Paradise (Entertainment Quarter)上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/wes-carr-the-springsteen-songbook-unplugged/",
    "booking": "https://sydneyfringe.com/events/wes-carr-the-springsteen-songbook-unplugged/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "16:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "The Virago",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-21-2026-113947-8734.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "boomalli-on-the-fringes",
    "title": "Boomalli: On the Fringes",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "fringeontherocks",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-27",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 420 分钟",
    "desc": "Boomalli: On the Fringes 在Fringe on The Rocks上演，演期 2026-09-23 至 2026-09-27，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/boomalli-on-the-fringes/",
    "booking": "https://sydneyfringe.com/events/boomalli-on-the-fringes/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "10:00",
        ""
      ],
      [
        "2026-09-24",
        "10:00",
        ""
      ],
      [
        "2026-09-25",
        "10:00",
        ""
      ],
      [
        "2026-09-26",
        "10:00",
        ""
      ],
      [
        "2026-09-27",
        "10:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-23 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "6-8 Atherden St, Gallery",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-09-2026-065451-1619.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "spectrum",
    "title": "Spectrum",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Spectrum 在Erskineville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/spectrum/",
    "booking": "https://sydneyfringe.com/events/spectrum/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Living Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-100801-7803.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "play",
    "title": "Play.",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Play. 在Erskineville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/play/",
    "booking": "https://sydneyfringe.com/events/play/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Spare Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-27-2026-090439-7409.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "psycho-or-psychic",
    "title": "Psycho or Psychic",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 37,
    "priceText": "A$37 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Psycho or Psychic 在Erskineville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/psycho-or-psychic/",
    "booking": "https://sydneyfringe.com/events/psycho-or-psychic/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Office",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-23-2026-040437-4644.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-worst-of-us",
    "title": "The worst of us.",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "The worst of us. 在Erskineville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-worst-of-us/",
    "booking": "https://sydneyfringe.com/events/the-worst-of-us/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Spare Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-27-2026-095519-9696.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "gia-ophelia",
    "title": "Gia Ophelia",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "potterylane",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-27",
    "price": 44,
    "priceText": "A$44 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Gia Ophelia 在Pottery Lane Performance Space上演，演期 2026-09-25 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/gia-ophelia/",
    "booking": "https://sydneyfringe.com/events/gia-ophelia/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "20:00",
        ""
      ],
      [
        "2026-09-27",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-25 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-13-2026-213953-9800.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "piss-be-with-you",
    "title": "Piss Be With You",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "eternity",
    "company": "",
    "start": "2026-09-11",
    "end": "2026-09-11",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Piss Be With You 在Eternity Playhouse上演，演期 2026-09-11 至 2026-09-11，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/piss-be-with-you/",
    "booking": "https://sydneyfringe.com/events/piss-be-with-you/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-11",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-11 至 2026-09-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Off Broadway Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-071622-7836.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "escape-from-flamingo-house",
    "title": "Escape From Flamingo House",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-30",
    "price": 220,
    "priceText": "A$220 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 75 分钟",
    "desc": "Escape From Flamingo House 在Marrickville Town Hall上演，演期 2026-09-22 至 2026-09-30，已公布 25 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/escape-from-flamingo-house/",
    "booking": "https://sydneyfringe.com/events/escape-from-flamingo-house/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "17:15",
        ""
      ],
      [
        "2026-09-22",
        "20:00",
        ""
      ],
      [
        "2026-09-23",
        "17:15",
        ""
      ],
      [
        "2026-09-23",
        "20:00",
        ""
      ],
      [
        "2026-09-24",
        "17:15",
        ""
      ],
      [
        "2026-09-24",
        "20:00",
        ""
      ],
      [
        "2026-09-25",
        "10:30",
        ""
      ],
      [
        "2026-09-25",
        "12:30",
        ""
      ],
      [
        "2026-09-25",
        "15:15",
        ""
      ],
      [
        "2026-09-25",
        "17:15",
        ""
      ],
      [
        "2026-09-25",
        "20:00",
        ""
      ],
      [
        "2026-09-26",
        "10:30",
        ""
      ],
      [
        "2026-09-26",
        "12:30",
        ""
      ],
      [
        "2026-09-26",
        "15:15",
        ""
      ],
      [
        "2026-09-26",
        "17:15",
        ""
      ],
      [
        "2026-09-26",
        "20:00",
        ""
      ],
      [
        "2026-09-27",
        "10:30",
        ""
      ],
      [
        "2026-09-27",
        "12:30",
        ""
      ],
      [
        "2026-09-27",
        "15:15",
        ""
      ],
      [
        "2026-09-27",
        "17:15",
        ""
      ],
      [
        "2026-09-27",
        "20:00",
        ""
      ],
      [
        "2026-09-29",
        "17:15",
        ""
      ],
      [
        "2026-09-29",
        "20:00",
        ""
      ],
      [
        "2026-09-30",
        "17:15",
        ""
      ],
      [
        "2026-09-30",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 25 场（2026-09-22 至 2026-09-30）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - Flamingo Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-16-2026-165129-6758.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "storyteller",
    "title": "Storyteller",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Storyteller 在Erskineville Town Hall上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/storyteller/",
    "booking": "https://sydneyfringe.com/events/storyteller/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Office",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-30-2026-065925-9508.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "odie",
    "title": "ODIE",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "ODIE 在Erskineville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/odie/",
    "booking": "https://sydneyfringe.com/events/odie/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Boom Boom Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-04-2026-045327-8458.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-last-single-girl-in-sydney",
    "title": "The Last Single Girl in Sydney",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "The Last Single Girl in Sydney 在Erskineville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-last-single-girl-in-sydney/",
    "booking": "https://sydneyfringe.com/events/the-last-single-girl-in-sydney/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Living Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-07-2026-110619-3451.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "frumpus-landed",
    "title": "Frumpus - Landed",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "pact",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Frumpus - Landed 在PACT Centre for Emerging Artists上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/landed/",
    "booking": "https://sydneyfringe.com/events/landed/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Made In Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-31-2026-104056-4607.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "this-was-all-a-fruitless-endeavour-really",
    "title": "This Was All A Fruitless Endeavour Really...",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 15,
    "priceText": "A$15 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "This Was All A Fruitless Endeavour Really... 在Erskineville Town Hall上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/this-was-all-a-fruitless-endeavour-really/",
    "booking": "https://sydneyfringe.com/events/this-was-all-a-fruitless-endeavour-really/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Living Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-23-2026-050221-2497.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "a-gum-tree-on-summer-road",
    "title": "A Gum Tree on Summer Road",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "A Gum Tree on Summer Road 在Qtopia Sydney上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/a-gum-tree-on-summer-road/",
    "booking": "https://sydneyfringe.com/events/a-gum-tree-on-summer-road/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Loading Dock",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-27-2026-053235-5356.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "growing-pains-teaching-body",
    "title": "Growing Pains: Teaching Body",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Growing Pains: Teaching Body 在Erskineville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/growing-pains-teaching-body/",
    "booking": "https://sydneyfringe.com/events/growing-pains-teaching-body/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Boom Boom Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-11-2026-080316-7211.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "saltwater-girls",
    "title": "Saltwater Girls",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 28,
    "priceText": "A$28 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Saltwater Girls 在Erskineville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/saltwater-girls/",
    "booking": "https://sydneyfringe.com/events/saltwater-girls/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Boom Boom Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-31-2026-020955-9770.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "ichor",
    "title": "ICHOR",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "pact",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "ICHOR 在PACT Centre for Emerging Artists上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/ichor/",
    "booking": "https://sydneyfringe.com/events/ichor/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Made In Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-19-2026-022306-5461.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "demo",
    "title": "DEMO",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-25",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "DEMO 在Qtopia Sydney上演，演期 2026-09-23 至 2026-09-25，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/demo/",
    "booking": "https://sydneyfringe.com/events/demo/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "18:00",
        ""
      ],
      [
        "2026-09-25",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-23 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Substation",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-25-2026-092020-8411.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "stage-soldiers",
    "title": "Stage Soldiers",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "pyt",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Stage Soldiers 在PYT Fairfield上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/stage-soldiers/",
    "booking": "https://sydneyfringe.com/events/stage-soldiers/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-25-2026-114331-2453.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "sprfrk",
    "title": "SPRFRK",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "SPRFRK 在Erskineville Town Hall上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/sprfrk/",
    "booking": "https://sydneyfringe.com/events/sprfrk/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "19:30",
        ""
      ],
      [
        "2026-09-23",
        "19:30",
        ""
      ],
      [
        "2026-09-24",
        "19:30",
        ""
      ],
      [
        "2026-09-25",
        "19:30",
        ""
      ],
      [
        "2026-09-26",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Office",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-25-2026-043330-8023.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-happiest-ending",
    "title": "The Happiest Ending",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "The Happiest Ending 在Erskineville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-happiest-ending/",
    "booking": "https://sydneyfringe.com/events/the-happiest-ending/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Spare Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-31-2026-111403-5017.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "qfwfq",
    "title": "QFWFQ",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "QFWFQ 在Qtopia Sydney上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/qfwfq/",
    "booking": "https://sydneyfringe.com/events/qfwfq/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "19:30",
        ""
      ],
      [
        "2026-09-23",
        "19:30",
        ""
      ],
      [
        "2026-09-24",
        "19:30",
        ""
      ],
      [
        "2026-09-25",
        "19:30",
        ""
      ],
      [
        "2026-09-26",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Substation",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-03-2026-072617-9247.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "motion-sickness",
    "title": "Motion Sickness",
    "genre": "其他",
    "scale": "专业制作",
    "venue": "newtheatre",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 38,
    "priceText": "A$38 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Motion Sickness 在New Theatre上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/motion-sickness/",
    "booking": "https://sydneyfringe.com/events/motion-sickness/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Touring Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-073123-5023.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "son-of-hercules",
    "title": "Son of Hercules",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "Son of Hercules 在Erskineville Town Hall上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/son-of-hercules/",
    "booking": "https://sydneyfringe.com/events/son-of-hercules/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "18:00",
        ""
      ],
      [
        "2026-09-23",
        "18:00",
        ""
      ],
      [
        "2026-09-24",
        "18:00",
        ""
      ],
      [
        "2026-09-25",
        "18:00",
        ""
      ],
      [
        "2026-09-26",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Office",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-20-2026-145633-7184.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "waiting-for-chloe",
    "title": "Waiting for Chloe",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-25",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "Waiting for Chloe 在Erskineville Town Hall上演，演期 2026-09-24 至 2026-09-25，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/waiting-for-chloe/",
    "booking": "https://sydneyfringe.com/events/waiting-for-chloe/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "20:00",
        ""
      ],
      [
        "2026-09-25",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-24 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Office",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-01-2026-054130-1765.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "gamer-jazz",
    "title": "Gamer Jazz",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "eternity",
    "company": "",
    "start": "2026-09-04",
    "end": "2026-09-04",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Gamer Jazz 在Eternity Playhouse上演，演期 2026-09-04 至 2026-09-04，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/gamer-jazz/",
    "booking": "https://sydneyfringe.com/events/gamer-jazz/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-04",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-04 至 2026-09-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Off Broadway Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-06-2026-044413-9387.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "all-things-must-pass-a-play-about-the-beatles",
    "title": "ALL THINGS MUST PASS: A play about The Beatles",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "potterylane",
    "company": "",
    "start": "2026-09-13",
    "end": "2026-09-13",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 90 分钟",
    "desc": "ALL THINGS MUST PASS: A play about The Beatles 在Pottery Lane Performance Space上演，演期 2026-09-13 至 2026-09-13，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/all-things-must-pass-a-play-about-the-beatles/",
    "booking": "https://sydneyfringe.com/events/all-things-must-pass-a-play-about-the-beatles/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-13",
        "15:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-13 至 2026-09-13）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-09-2026-071412-3637.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "breaking-point-an-improvised-revolution",
    "title": "Breaking Point: An Improvised Revolution",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "factory",
    "company": "",
    "start": "2026-09-04",
    "end": "2026-09-04",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Breaking Point: An Improvised Revolution 在Factory Theatre上演，演期 2026-09-04 至 2026-09-04，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/breaking-point-an-improvised-revolution/",
    "booking": "https://sydneyfringe.com/events/breaking-point-an-improvised-revolution/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-04",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-04 至 2026-09-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-22-2026-082557-8628.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "drug-baby",
    "title": "Drug Baby",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Drug Baby 在Erskineville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/drug-baby/",
    "booking": "https://sydneyfringe.com/events/drug-baby/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Boom Boom Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-07-2026-102523-8956.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "she-ll-be-right",
    "title": "She'll Be Right",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 27.5,
    "priceText": "A$27.5 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "She'll Be Right 在Erskineville Town Hall上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/shell-be-right/",
    "booking": "https://sydneyfringe.com/events/shell-be-right/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "18:00",
        ""
      ],
      [
        "2026-09-23",
        "18:00",
        ""
      ],
      [
        "2026-09-24",
        "18:00",
        ""
      ],
      [
        "2026-09-25",
        "18:00",
        ""
      ],
      [
        "2026-09-26",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Living Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-043336-6811.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "sexretary-tales-from-a-red-light-receptionist",
    "title": "SEXretary: Tales from a Red Light Receptionist",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 30 分钟",
    "desc": "SEXretary: Tales from a Red Light Receptionist 在Erskineville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/sexretary-tales-from-a-red-light-receptionist/",
    "booking": "https://sydneyfringe.com/events/sexretary-tales-from-a-red-light-receptionist/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Office",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-30-2026-024406-9075.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "midnight-strangers-shinjuku-to-kings-cross",
    "title": "Midnight Strangers - Shinjuku to Kings Cross",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "seandollys",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 44.95,
    "priceText": "A$44.95 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 90 分钟",
    "desc": "Midnight Strangers - Shinjuku to Kings Cross 在Sean & Dolly's上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/midnight-strangers/",
    "booking": "https://sydneyfringe.com/events/midnight-strangers/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-26-2026-053950-9561.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "chair",
    "title": "Chair",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "shepherd21",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Chair 在21 Shepherd上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/chair/",
    "booking": "https://sydneyfringe.com/events/chair/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-25-2026-033013-3373.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "nepoberry",
    "title": "NEPOBERRY",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "NEPOBERRY 在Qtopia Sydney上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/nepoberry/",
    "booking": "https://sydneyfringe.com/events/nepoberry/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Loading Dock",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-17-2026-052521-6180.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "sext-me-i-m-bored",
    "title": "Sext Me, I'm Bored",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 29,
    "priceText": "A$29 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Sext Me, I'm Bored 在Qtopia Sydney上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/sext-me-im-bored/",
    "booking": "https://sydneyfringe.com/events/sext-me-im-bored/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Loading Dock",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-085140-6963.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "colossus",
    "title": "COLOSSUS",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 40 分钟",
    "desc": "COLOSSUS 在Erskineville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/colossus/",
    "booking": "https://sydneyfringe.com/events/colossus/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Office",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-27-2026-043111-1188.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "love-thy-hater",
    "title": "Love Thy Hater",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "flightpath",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 100 分钟",
    "desc": "Love Thy Hater 在Flight Path Theatre上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/love-thy-hater/",
    "booking": "https://sydneyfringe.com/events/love-thy-hater/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "19:00",
        ""
      ],
      [
        "2026-09-23",
        "19:00",
        ""
      ],
      [
        "2026-09-24",
        "19:00",
        ""
      ],
      [
        "2026-09-25",
        "19:00",
        ""
      ],
      [
        "2026-09-26",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-13-2026-005741-4582.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "you-re-so-sensitive",
    "title": "You're so sensitive",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "improv",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-27",
    "price": 20,
    "priceText": "A$20 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "You're so sensitive 在Improv Theatre Sydney上演，演期 2026-09-25 至 2026-09-27，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/youre-so-sensitive/",
    "booking": "https://sydneyfringe.com/events/youre-so-sensitive/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "19:00",
        ""
      ],
      [
        "2026-09-26",
        "19:00",
        ""
      ],
      [
        "2026-09-27",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-09-25 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-041616-5835.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "zeibekiko",
    "title": "Zeibekiko",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 28,
    "priceText": "A$28 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Zeibekiko 在Erskineville Town Hall上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/zeibekiko/",
    "booking": "https://sydneyfringe.com/events/zeibekiko/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "19:30",
        ""
      ],
      [
        "2026-09-23",
        "19:30",
        ""
      ],
      [
        "2026-09-24",
        "19:30",
        ""
      ],
      [
        "2026-09-25",
        "19:30",
        ""
      ],
      [
        "2026-09-26",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Boom Boom Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-125328-1000.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-devil-in-her-undies",
    "title": "The Devil in her Undies",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "The Devil in her Undies 在Qtopia Sydney上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-devil-in-her-undies/",
    "booking": "https://sydneyfringe.com/events/the-devil-in-her-undies/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Loading Dock",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-27-2026-021208-9967.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "aquatic-affairs",
    "title": "Aquatic Affairs",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "eternity",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Aquatic Affairs 在Eternity Playhouse上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/aquatic-affairs/",
    "booking": "https://sydneyfringe.com/events/aquatic-affairs/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Off Broadway Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-08-2026-135606-9235.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "plastic-ono-band-rewired",
    "title": "Plastic Ono Band: Rewired",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-26",
    "price": 28,
    "priceText": "A$28 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Plastic Ono Band: Rewired 在Marrickville Town Hall上演，演期 2026-09-24 至 2026-09-26，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/plastic-ono-band-rewired/",
    "booking": "https://sydneyfringe.com/events/plastic-ono-band-rewired/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "18:00",
        ""
      ],
      [
        "2026-09-25",
        "18:00",
        ""
      ],
      [
        "2026-09-26",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-09-24 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Safe Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-13-2026-054306-6815.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "no-pho-no-faan",
    "title": "No pho No faan",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "No pho No faan 在Erskineville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/no-pho-no-faan/",
    "booking": "https://sydneyfringe.com/events/no-pho-no-faan/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Office",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-24-2026-120417-1310.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "foul-mouthed-coot-permanent-as-party-balloons",
    "title": "Foul mouthed coot, permanent as party balloons.",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 70 分钟",
    "desc": "Foul mouthed coot, permanent as party balloons. 在Qtopia Sydney上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/foul-mouthed-coot-permanent-as-party-balloons/",
    "booking": "https://sydneyfringe.com/events/foul-mouthed-coot-permanent-as-party-balloons/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Substation",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-06-2026-023227-2424.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "come-watch-me-do-stuff",
    "title": "Come Watch Me Do Stuff",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 18,
    "priceText": "A$18 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Come Watch Me Do Stuff 在Erskineville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/come-watch-me-do-stuff/",
    "booking": "https://sydneyfringe.com/events/come-watch-me-do-stuff/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Office",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-043729-2548.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "algorithm-of-us",
    "title": "Algorithm of Us",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "potterylane",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 59,
    "priceText": "A$59 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 90 分钟",
    "desc": "Algorithm of Us 在Pottery Lane Performance Space上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/algorithm-of-us/",
    "booking": "https://sydneyfringe.com/events/algorithm-of-us/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-04-2026-094156-7443.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "spoken-word-artist-presents-i-am-not-okay",
    "title": "Spoken Word Artist Presents: I Am Not Okay",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "newtownhotel",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-27",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Spoken Word Artist Presents: I Am Not Okay 在Newtown Hotel上演，演期 2026-09-22 至 2026-09-27，已公布 6 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/spoken-word-artist-presents-i-am-not-okay/",
    "booking": "https://sydneyfringe.com/events/spoken-word-artist-presents-i-am-not-okay/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "18:00",
        ""
      ],
      [
        "2026-09-23",
        "18:00",
        ""
      ],
      [
        "2026-09-24",
        "18:00",
        ""
      ],
      [
        "2026-09-25",
        "18:00",
        ""
      ],
      [
        "2026-09-26",
        "18:00",
        ""
      ],
      [
        "2026-09-27",
        "17:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 6 场（2026-09-22 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-31-2026-143257-8808.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "an-augmentation-of-sitar-by-ravi",
    "title": "An Augmentation Of Sitar By Ravi",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "potterylane",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-27",
    "price": 40,
    "priceText": "A$40 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "An Augmentation Of Sitar By Ravi 在Pottery Lane Performance Space上演，演期 2026-09-25 至 2026-09-27，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/an-augmentation-of-sitar-by-ravi/",
    "booking": "https://sydneyfringe.com/events/an-augmentation-of-sitar-by-ravi/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "18:30",
        ""
      ],
      [
        "2026-09-27",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-09-25 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-04-2026-104031-5265.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "pigeon",
    "title": "Pigeon",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 33,
    "priceText": "A$33 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Pigeon 在Qtopia Sydney上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/pigeon/",
    "booking": "https://sydneyfringe.com/events/pigeon/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Substation",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-122223-6795.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "empire-strikes-up-the-band",
    "title": "Empire Strikes up the Band",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "eternity",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Empire Strikes up the Band 在Eternity Playhouse上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/empire-strikes-up-the-band/",
    "booking": "https://sydneyfringe.com/events/empire-strikes-up-the-band/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Off Broadway Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-06-2026-025140-1178.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "plain-bad-heroine",
    "title": "Plain Bad Heroine",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "studioone",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-26",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "Plain Bad Heroine 在Studio One (UNSW)上演，演期 2026-09-23 至 2026-09-26，已公布 4 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/plain-bad-heroine/",
    "booking": "https://sydneyfringe.com/events/plain-bad-heroine/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "18:30",
        ""
      ],
      [
        "2026-09-24",
        "18:30",
        ""
      ],
      [
        "2026-09-25",
        "18:30",
        ""
      ],
      [
        "2026-09-26",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-09-23 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-23-2026-050022-7351.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "kurtformance-art",
    "title": "Kurtformance Art",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Kurtformance Art 在Erskineville Town Hall上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/kurtformance-art/",
    "booking": "https://sydneyfringe.com/events/kurtformance-art/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "21:00",
        ""
      ],
      [
        "2026-09-23",
        "21:00",
        ""
      ],
      [
        "2026-09-24",
        "21:00",
        ""
      ],
      [
        "2026-09-25",
        "21:00",
        ""
      ],
      [
        "2026-09-26",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Boom Boom Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-16-2026-121505-2419.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-sleepover",
    "title": "THE SLEEPOVER",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "studioone",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-26",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "THE SLEEPOVER 在Studio One (UNSW)上演，演期 2026-09-23 至 2026-09-26，已公布 4 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-sleepover/",
    "booking": "https://sydneyfringe.com/events/the-sleepover/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "20:00",
        ""
      ],
      [
        "2026-09-24",
        "20:00",
        ""
      ],
      [
        "2026-09-25",
        "20:00",
        ""
      ],
      [
        "2026-09-26",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-09-23 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-22-2026-134049-8718.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "banj-o-clock-hosted-by-klezmer-valley-girls",
    "title": "Banj-O'Clock hosted by Klezmer Valley Girls",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "seandollys",
    "company": "",
    "start": "2026-09-24",
    "end": "2026-09-24",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 240 分钟",
    "desc": "Banj-O'Clock hosted by Klezmer Valley Girls 在Sean & Dolly's上演，演期 2026-09-24 至 2026-09-24，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/banj-oclock-hosted-by-klezmer-valley-girls/",
    "booking": "https://sydneyfringe.com/events/banj-oclock-hosted-by-klezmer-valley-girls/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-24",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-24 至 2026-09-24）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-081913-3594.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "they-come-to-watch-me-die",
    "title": "They Come To Watch Me Die.",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "They Come To Watch Me Die. 在Erskineville Town Hall上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/they-come-to-watch-me-die/",
    "booking": "https://sydneyfringe.com/events/they-come-to-watch-me-die/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Office",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-01-2026-024909-1895.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "basement-spaceman-apollo-17-3-days-on-the-moon",
    "title": "Basement Spaceman : Apollo 17 (3 Days On The Moon)",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Basement Spaceman : Apollo 17 (3 Days On The Moon) 在Marrickville Town Hall上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/basement-spaceman-apollo-17-3-days-on-the-moon/",
    "booking": "https://sydneyfringe.com/events/basement-spaceman-apollo-17-3-days-on-the-moon/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "21:00",
        ""
      ],
      [
        "2026-09-23",
        "21:00",
        ""
      ],
      [
        "2026-09-24",
        "21:00",
        ""
      ],
      [
        "2026-09-25",
        "21:00",
        ""
      ],
      [
        "2026-09-26",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Safe Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-20-2026-090605-9842.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "get-your-fish-living-or-die-trying-to-save-your-fish",
    "title": "Get (your fish) Living or Die Trying (to save your fish)",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "pridecentre",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Get (your fish) Living or Die Trying (to save your fish) 在Inner West Pride Centre上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/get-your-fish-living-or-die-trying-to-save-your-fish/",
    "booking": "https://sydneyfringe.com/events/get-your-fish-living-or-die-trying-to-save-your-fish/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Pride Hall",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-151645-7459.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-unburdening",
    "title": "The Unburdening",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 28,
    "priceText": "A$28 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "The Unburdening 在Erskineville Town Hall上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-unburdening/",
    "booking": "https://sydneyfringe.com/events/the-unburdening/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "19:30",
        ""
      ],
      [
        "2026-09-23",
        "19:30",
        ""
      ],
      [
        "2026-09-24",
        "19:30",
        ""
      ],
      [
        "2026-09-25",
        "19:30",
        ""
      ],
      [
        "2026-09-26",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Living Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-26-2026-030831-4308.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "bullied-by-my-wii-fit",
    "title": "Bullied By My Wii Fit",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 27.5,
    "priceText": "A$27.5 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Bullied By My Wii Fit 在Erskineville Town Hall上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/bullied-by-my-wii-fit/",
    "booking": "https://sydneyfringe.com/events/bullied-by-my-wii-fit/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "18:00",
        ""
      ],
      [
        "2026-09-23",
        "18:00",
        ""
      ],
      [
        "2026-09-24",
        "18:00",
        ""
      ],
      [
        "2026-09-25",
        "18:00",
        ""
      ],
      [
        "2026-09-26",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Boom Boom Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-034642-9037.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "squatch-watch-live",
    "title": "Squatch Watch: LIVE",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "pact",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-26",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Squatch Watch: LIVE 在PACT Centre for Emerging Artists上演，演期 2026-09-23 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/squatch-watch-live/",
    "booking": "https://sydneyfringe.com/events/squatch-watch-live/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "20:00",
        ""
      ],
      [
        "2026-09-24",
        "20:00",
        ""
      ],
      [
        "2026-09-25",
        "20:00",
        ""
      ],
      [
        "2026-09-26",
        "15:30",
        ""
      ],
      [
        "2026-09-26",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-23 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Made In Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-27-2026-035712-8675.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "care-instructions",
    "title": "CARE INSTRUCTIONS",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 20,
    "priceText": "A$20 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "CARE INSTRUCTIONS 在Erskineville Town Hall上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/care-instructions/",
    "booking": "https://sydneyfringe.com/events/care-instructions/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Spare Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-121321-2439.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "bursting-into-life",
    "title": "Bursting Into Life",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "potterylane",
    "company": "",
    "start": "2026-09-30",
    "end": "2026-09-30",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 45 分钟",
    "desc": "Bursting Into Life 在Pottery Lane Performance Space上演，演期 2026-09-30 至 2026-09-30，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/bursting-into-life/",
    "booking": "https://sydneyfringe.com/events/bursting-into-life/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-30",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-30 至 2026-09-30）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-31-2026-121940-2853.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "werner-herzog-at-video-jungle",
    "title": "Werner Herzog at Video Jungle",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Werner Herzog at Video Jungle 在Qtopia Sydney上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/werner-herzog-at-video-jungle/",
    "booking": "https://sydneyfringe.com/events/werner-herzog-at-video-jungle/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Loading Dock",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-044839-3780.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "therevella-presents-rage-ep-launch",
    "title": "Therevella presents... RAGE EP Launch.",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "seandollys",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-26",
    "price": 40,
    "priceText": "A$40 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 240 分钟",
    "desc": "Therevella presents... RAGE EP Launch. 在Sean & Dolly's上演，演期 2026-09-26 至 2026-09-26，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/therevella-presents-rage-ep-launch/",
    "booking": "https://sydneyfringe.com/events/therevella-presents-rage-ep-launch/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-26 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-27-2026-235901-3103.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "don-t-quit-your-day-job",
    "title": "DON'T QUIT YOUR DAY JOB",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 45 分钟",
    "desc": "DON'T QUIT YOUR DAY JOB 在Erskineville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/dont-quit-your-day-job/",
    "booking": "https://sydneyfringe.com/events/dont-quit-your-day-job/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Living Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-102708-1016.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "gladsome-throng",
    "title": "Gladsome Throng",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "marrickville",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 40 分钟",
    "desc": "Gladsome Throng 在Marrickville Town Hall上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/gladsome-throng/",
    "booking": "https://sydneyfringe.com/events/gladsome-throng/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Festival Hub - The Chambers",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-054051-7286.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "just-enrichment",
    "title": "Just Enrichment",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 27,
    "priceText": "A$27 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Just Enrichment 在Erskineville Town Hall上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/just-enrichment/",
    "booking": "https://sydneyfringe.com/events/just-enrichment/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Living Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-110751-3379.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "final-two",
    "title": "Final Two",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 36.5,
    "priceText": "A$36.5 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Final Two 在Qtopia Sydney上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/final-two/",
    "booking": "https://sydneyfringe.com/events/final-two/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "21:00",
        ""
      ],
      [
        "2026-09-23",
        "21:00",
        ""
      ],
      [
        "2026-09-24",
        "21:00",
        ""
      ],
      [
        "2026-09-25",
        "21:00",
        ""
      ],
      [
        "2026-09-26",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Loading Dock",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-081658-2440.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "influence",
    "title": "Influence",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 28,
    "priceText": "A$28 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Influence 在Erskineville Town Hall上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/influence/",
    "booking": "https://sydneyfringe.com/events/influence/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Living Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-15-2026-091559-1897.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "cold-war-2-0",
    "title": "Cold War 2.0",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "fringeontherocks",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 49,
    "priceText": "A$49 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Cold War 2.0 在Fringe on The Rocks上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/cold-war-2-0/",
    "booking": "https://sydneyfringe.com/events/cold-war-2-0/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "18:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "6-8 Atherden St, Level 1",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-12-2026-040851-8915.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-happier-place",
    "title": "The Happier Place",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 70 分钟",
    "desc": "The Happier Place 在Qtopia Sydney上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-happier-place/",
    "booking": "https://sydneyfringe.com/events/the-happier-place/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Loading Dock",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-040841-5872.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-complete-works-of-jane-austen-abridged",
    "title": "The Complete Works of Jane Austen – Abridged",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 55,
    "priceText": "A$55 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "The Complete Works of Jane Austen – Abridged 在Qtopia Sydney上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-complete-works-of-jane-austen-abridged/",
    "booking": "https://sydneyfringe.com/events/the-complete-works-of-jane-austen-abridged/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Substation",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-01-2026-033742-2038.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "becoming-benno",
    "title": "Becoming Benno",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "erskineville",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 32,
    "priceText": "A$32 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "Becoming Benno 在Erskineville Town Hall上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/becoming-benno/",
    "booking": "https://sydneyfringe.com/events/becoming-benno/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "21:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Emerging Artist Share House - The Boom Boom Room",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-12-2026-081645-2808.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "shuhada",
    "title": "Shuhada",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "qtopia",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Shuhada 在Qtopia Sydney上演，演期 2026-09-22 至 2026-09-26，已公布 3 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/shuhada/",
    "booking": "https://sydneyfringe.com/events/shuhada/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "18:00",
        ""
      ],
      [
        "2026-09-24",
        "18:00",
        ""
      ],
      [
        "2026-09-26",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 3 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Queer Hub - The Substation",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-31-2026-171104-7907.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "studio-ghibli-jazz-concert",
    "title": "Studio Ghibli Jazz Concert",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "potterylane",
    "company": "",
    "start": "2026-10-04",
    "end": "2026-10-04",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Studio Ghibli Jazz Concert 在Pottery Lane Performance Space上演，演期 2026-10-04 至 2026-10-04，已公布 2 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/studio-ghibli-jazz-concert/",
    "booking": "https://sydneyfringe.com/events/studio-ghibli-jazz-concert/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-04",
        "17:30",
        ""
      ],
      [
        "2026-10-04",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-10-04 至 2026-10-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-09-2026-084125-8706.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "inheritance-by-toni-janke-a-bold-and-deeply-moving-journey-of-uncovering",
    "title": "Inheritance by Toni Janke A Bold and Deeply Moving Journey of Uncovering",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "eternity",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-26",
    "price": 50,
    "priceText": "A$50 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Inheritance by Toni Janke A Bold and Deeply Moving Journey of Uncovering 在Eternity Playhouse上演，演期 2026-09-23 至 2026-09-26，已公布 4 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/inheritance-by-toni-janke-a-bold-and-deeply-moving-journey-of-uncovering/",
    "booking": "https://sydneyfringe.com/events/inheritance-by-toni-janke-a-bold-and-deeply-moving-journey-of-uncovering/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "20:00",
        ""
      ],
      [
        "2026-09-24",
        "20:00",
        ""
      ],
      [
        "2026-09-25",
        "20:00",
        ""
      ],
      [
        "2026-09-26",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-09-23 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Off Broadway Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-04-2026-061214-9798.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "my-grandpa-doesn-t-follow-me-on-instagram-a-guide-to-trans-generational-road-tripping",
    "title": "My Grandpa Doesn't Follow Me On Instagram: A Guide To Trans-generational Road-Tripping",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "newtheatre",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-26",
    "price": 38,
    "priceText": "A$38 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "My Grandpa Doesn't Follow Me On Instagram: A Guide To Trans-generational Road-Tripping 在New Theatre上演，演期 2026-09-23 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/my-grandpa-doesnt-follow-me-on-instagram-a-guide-to-trans-generational-road-tripping/",
    "booking": "https://sydneyfringe.com/events/my-grandpa-doesnt-follow-me-on-instagram-a-guide-to-trans-generational-road-tripping/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "20:00",
        ""
      ],
      [
        "2026-09-24",
        "20:00",
        ""
      ],
      [
        "2026-09-25",
        "20:00",
        ""
      ],
      [
        "2026-09-26",
        "15:30",
        ""
      ],
      [
        "2026-09-26",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-23 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Touring Hub",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-053037-2921.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "dancing-with-the-roots",
    "title": "Dancing with the Roots",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "pyt",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 25 分钟",
    "desc": "Dancing with the Roots 在PYT Fairfield上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/dancing-with-the-roots/",
    "booking": "https://sydneyfringe.com/events/dancing-with-the-roots/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-01-2026-130322-9328.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "roaming-fringe-on-the-rocks",
    "title": "Roaming Fringe on The Rocks",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "fringeontherocks",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-26",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 180 分钟",
    "desc": "Roaming Fringe on The Rocks 在Fringe on The Rocks上演，演期 2026-09-26 至 2026-09-26，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/roaming-fringe-on-the-rocks/",
    "booking": "https://sydneyfringe.com/events/roaming-fringe-on-the-rocks/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "11:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-26 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": ", The Rocks Square",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/09-14-2026-050027-3259.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "dear-stranger-at-fringe-on-the-rocks",
    "title": "Dear Stranger at Fringe on The Rocks",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "fringeontherocks",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-26",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 390 分钟",
    "desc": "Dear Stranger at Fringe on The Rocks 在Fringe on The Rocks上演，演期 2026-09-26 至 2026-09-26，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/dear-stranger-at-fringe-on-the-rocks/",
    "booking": "https://sydneyfringe.com/events/dear-stranger-at-fringe-on-the-rocks/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "10:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-26 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": ", The Rocks Market",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-04-2026-041325-4566.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "jean-paul-does-not-want-to-um-how-you-say-go-to-war",
    "title": "Jean Paul Does Not Want To, Um, How You Say, Go To War!",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "pbc",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 20,
    "priceText": "A$20 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Jean Paul Does Not Want To, Um, How You Say, Go To War! 在Petersham Bowling Club上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/jean-paul-does-not-want-to-um-how-you-say-go-to-war/",
    "booking": "https://sydneyfringe.com/events/jean-paul-does-not-want-to-um-how-you-say-go-to-war/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-06-2026-063923-4953.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "alan-bennett-s-talking-heads",
    "title": "Alan Bennett's Talking Heads",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "woollahralibrary",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 44,
    "priceText": "A$44 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Alan Bennett's Talking Heads 在Woollahra Library at Double Bay上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/alan-bennetts-talking-heads/",
    "booking": "https://sydneyfringe.com/events/alan-bennetts-talking-heads/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "20:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-07-2026-015519-7561.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "because-there-was-fire",
    "title": "Because There Was Fire",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "actorspulse",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 15,
    "priceText": "A$15 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Because There Was Fire 在The Actors Pulse Playhouse上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/because-there-was-fire/",
    "booking": "https://sydneyfringe.com/events/because-there-was-fire/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "18:30",
        ""
      ],
      [
        "2026-09-23",
        "20:00",
        ""
      ],
      [
        "2026-09-24",
        "18:30",
        ""
      ],
      [
        "2026-09-25",
        "18:30",
        ""
      ],
      [
        "2026-09-26",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-03-2026-014547-7429.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-river-ghost",
    "title": "The River Ghost",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "flowstudios",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-27",
    "price": 22,
    "priceText": "A$22 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "The River Ghost 在Flow Studios上演，演期 2026-09-23 至 2026-09-27，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-river-ghost/",
    "booking": "https://sydneyfringe.com/events/the-river-ghost/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "18:00",
        ""
      ],
      [
        "2026-09-24",
        "18:00",
        ""
      ],
      [
        "2026-09-25",
        "18:00",
        ""
      ],
      [
        "2026-09-26",
        "18:00",
        ""
      ],
      [
        "2026-09-27",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-23 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-12-2026-125216-7252.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "she-says",
    "title": "She Says",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "nautistudios",
    "company": "",
    "start": "2026-09-13",
    "end": "2026-09-13",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 90 分钟",
    "desc": "She Says 在Nauti Studios上演，演期 2026-09-13 至 2026-09-13，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/she-says/",
    "booking": "https://sydneyfringe.com/events/she-says/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-13",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-13 至 2026-09-13）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-23-2026-161754-7996.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-return-play",
    "title": "The Return play",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "greektheatre",
    "company": "",
    "start": "2026-09-03",
    "end": "2026-09-03",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 90 分钟",
    "desc": "The Return play 在The Greek Theatre at Addi Road上演，演期 2026-09-03 至 2026-09-03，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-return-play/",
    "booking": "https://sydneyfringe.com/events/the-return-play/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-03",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-03 至 2026-09-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-172328-5781.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "pass-pause-play-second-birthday",
    "title": "PASS PAUSE PLAY SECOND BIRTHDAY",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "nautistudios",
    "company": "",
    "start": "2026-09-01",
    "end": "2026-09-01",
    "price": 20,
    "priceText": "A$20 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 90 分钟",
    "desc": "PASS PAUSE PLAY SECOND BIRTHDAY 在Nauti Studios上演，演期 2026-09-01 至 2026-09-01，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/pass-pause-play-second-birthday/",
    "booking": "https://sydneyfringe.com/events/pass-pause-play-second-birthday/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-01",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-01 至 2026-09-01）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-21-2026-141008-7211.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-man",
    "title": "The Man",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "oldfitz",
    "company": "",
    "start": "2026-09-21",
    "end": "2026-10-02",
    "price": 27.5,
    "priceText": "A$27.5 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 75 分钟",
    "desc": "The Man 在Old Fitz Theatre上演，演期 2026-09-21 至 2026-10-02，已公布 10 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-man/",
    "booking": "https://sydneyfringe.com/events/the-man/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-21",
        "19:00",
        ""
      ],
      [
        "2026-09-22",
        "21:15",
        ""
      ],
      [
        "2026-09-24",
        "21:15",
        ""
      ],
      [
        "2026-09-25",
        "21:15",
        ""
      ],
      [
        "2026-09-26",
        "21:15",
        ""
      ],
      [
        "2026-09-27",
        "19:30",
        ""
      ],
      [
        "2026-09-28",
        "19:00",
        ""
      ],
      [
        "2026-10-01",
        "14:00",
        ""
      ],
      [
        "2026-10-01",
        "21:15",
        ""
      ],
      [
        "2026-10-02",
        "21:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 10 场（2026-09-21 至 2026-10-02）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-31-2026-134109-2128.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "incursion",
    "title": "Incursion",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "actorspulse",
    "company": "",
    "start": "2026-09-29",
    "end": "2026-10-03",
    "price": 38,
    "priceText": "A$38 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 90 分钟",
    "desc": "Incursion 在The Actors Pulse Playhouse上演，演期 2026-09-29 至 2026-10-03，已公布 6 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/incursion/",
    "booking": "https://sydneyfringe.com/events/incursion/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-29",
        "19:00",
        ""
      ],
      [
        "2026-09-30",
        "19:00",
        ""
      ],
      [
        "2026-10-01",
        "19:00",
        ""
      ],
      [
        "2026-10-02",
        "18:00",
        ""
      ],
      [
        "2026-10-03",
        "15:00",
        ""
      ],
      [
        "2026-10-03",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 6 场（2026-09-29 至 2026-10-03）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-20-2026-181000-4654.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-bloody-chamber",
    "title": "The Bloody Chamber",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "roslynpacker",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 59.99,
    "priceText": "A$59.99 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "The Bloody Chamber 在Roslyn Packer Theatre上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-bloody-chamber/",
    "booking": "https://sydneyfringe.com/events/the-bloody-chamber/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "19:30",
        ""
      ],
      [
        "2026-09-23",
        "19:30",
        ""
      ],
      [
        "2026-09-24",
        "19:30",
        ""
      ],
      [
        "2026-09-25",
        "19:30",
        ""
      ],
      [
        "2026-09-26",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "space": "Folio",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-24-2026-082733-5716.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "this-show-contains-confetti",
    "title": "'this show contains confetti'",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "actorspulse",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-26",
    "price": 15,
    "priceText": "A$15 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 55 分钟",
    "desc": "'this show contains confetti' 在The Actors Pulse Playhouse上演，演期 2026-09-22 至 2026-09-26，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/this-show-contains-confetti/",
    "booking": "https://sydneyfringe.com/events/this-show-contains-confetti/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "20:00",
        ""
      ],
      [
        "2026-09-23",
        "18:30",
        ""
      ],
      [
        "2026-09-24",
        "20:00",
        ""
      ],
      [
        "2026-09-25",
        "20:00",
        ""
      ],
      [
        "2026-09-26",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-22 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-03-2026-022353-6582.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "distortion",
    "title": "Distortion",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "actorspulse",
    "company": "",
    "start": "2026-09-20",
    "end": "2026-09-20",
    "price": 38,
    "priceText": "A$38 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 80 分钟",
    "desc": "Distortion 在The Actors Pulse Playhouse上演，演期 2026-09-20 至 2026-09-20，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/distortion/",
    "booking": "https://sydneyfringe.com/events/distortion/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-20",
        "14:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-20 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-024845-9828.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "holy-order-of-the-confusion-sound",
    "title": "Holy Order of the Confusion Sound",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "pbc",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 33,
    "priceText": "A$33 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 180 分钟",
    "desc": "Holy Order of the Confusion Sound 在Petersham Bowling Club上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/holy-order-of-the-confusion-sound/",
    "booking": "https://sydneyfringe.com/events/holy-order-of-the-confusion-sound/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-18-2026-153425-6374.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "epicaricacy",
    "title": "EPICARICACY",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "actorspulse",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 35,
    "priceText": "A$35 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "EPICARICACY 在The Actors Pulse Playhouse上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/epicaricacy/",
    "booking": "https://sydneyfringe.com/events/epicaricacy/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/08-21-2026-062746-2259.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "hamlet",
    "title": "\"Hamlet\"",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "greektheatre",
    "company": "",
    "start": "2026-09-23",
    "end": "2026-09-27",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 160 分钟",
    "desc": "\"Hamlet\" 在The Greek Theatre at Addi Road上演，演期 2026-09-23 至 2026-09-27，已公布 6 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/hamlet/",
    "booking": "https://sydneyfringe.com/events/hamlet/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-23",
        "19:00",
        ""
      ],
      [
        "2026-09-24",
        "19:00",
        ""
      ],
      [
        "2026-09-25",
        "19:30",
        ""
      ],
      [
        "2026-09-26",
        "14:00",
        ""
      ],
      [
        "2026-09-26",
        "19:30",
        ""
      ],
      [
        "2026-09-27",
        "16:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 6 场（2026-09-23 至 2026-09-27）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-07-2026-160912-1796.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "sorry-i-m-late",
    "title": "Sorry I'm Late",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "actorspulse",
    "company": "",
    "start": "2026-09-05",
    "end": "2026-09-05",
    "price": 38,
    "priceText": "A$38 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 70 分钟",
    "desc": "Sorry I'm Late 在The Actors Pulse Playhouse上演，演期 2026-09-05 至 2026-09-05，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/sorry-im-late/",
    "booking": "https://sydneyfringe.com/events/sorry-im-late/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-05",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-05 至 2026-09-05）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-29-2026-065948-5738.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "distillation",
    "title": "Distillation",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "vaucluse",
    "company": "",
    "start": "2026-09-22",
    "end": "2026-09-25",
    "price": 35.2,
    "priceText": "A$35.2 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Distillation 在Vaucluse House上演，演期 2026-09-22 至 2026-09-25，已公布 11 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/distillation/",
    "booking": "https://sydneyfringe.com/events/distillation/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-22",
        "13:00",
        ""
      ],
      [
        "2026-09-22",
        "17:00",
        ""
      ],
      [
        "2026-09-22",
        "20:00",
        ""
      ],
      [
        "2026-09-23",
        "13:00",
        ""
      ],
      [
        "2026-09-23",
        "17:00",
        ""
      ],
      [
        "2026-09-23",
        "20:00",
        ""
      ],
      [
        "2026-09-24",
        "13:00",
        ""
      ],
      [
        "2026-09-24",
        "17:00",
        ""
      ],
      [
        "2026-09-24",
        "20:00",
        ""
      ],
      [
        "2026-09-25",
        "13:00",
        ""
      ],
      [
        "2026-09-25",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 11 场（2026-09-22 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-28-2026-215917-9199.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "forget-me-please",
    "title": "Forget Me, Please",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "oldfitz",
    "company": "",
    "start": "2026-09-11",
    "end": "2026-09-11",
    "price": 30,
    "priceText": "A$30 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Forget Me, Please 在Old Fitz Theatre上演，演期 2026-09-11 至 2026-09-11，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/forget-me-please/",
    "booking": "https://sydneyfringe.com/events/forget-me-please/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-11",
        "21:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-11 至 2026-09-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-15-2026-071127-5611.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-judy-bailey-band-at-your-request",
    "title": "The Judy Bailey Band - At Your Request",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "lanecovecivic",
    "company": "",
    "start": "2026-09-11",
    "end": "2026-09-11",
    "price": 20,
    "priceText": "A$20 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 90 分钟",
    "desc": "The Judy Bailey Band - At Your Request 在Lane Cove Civic Centre上演，演期 2026-09-11 至 2026-09-11，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-judy-bailey-band-at-your-request/",
    "booking": "https://sydneyfringe.com/events/the-judy-bailey-band-at-your-request/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-11",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-11 至 2026-09-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-03-2025-021442-3068.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "breko-s-big-music-bingo",
    "title": "Breko’s BIG Music Bingo",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "paddorsl",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-25",
    "price": 55,
    "priceText": "A$55 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 180 分钟",
    "desc": "Breko’s BIG Music Bingo 在Paddo RSL上演，演期 2026-09-25 至 2026-09-25，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/brekos-big-music-bingo/",
    "booking": "https://sydneyfringe.com/events/brekos-big-music-bingo/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-25 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/03-30-2026-033636-7047.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "dear-stranger-at-lane-cove-festival",
    "title": "Dear Stranger at Lane Cove Festival",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "canopy",
    "company": "",
    "start": "2026-09-30",
    "end": "2026-10-04",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 240 分钟",
    "desc": "Dear Stranger at Lane Cove Festival 在The Canopy上演，演期 2026-09-30 至 2026-10-04，已公布 5 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/dear-stranger-at-lane-cove-festival/",
    "booking": "https://sydneyfringe.com/events/dear-stranger-at-lane-cove-festival/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-30",
        "10:00",
        ""
      ],
      [
        "2026-10-01",
        "10:00",
        ""
      ],
      [
        "2026-10-02",
        "10:00",
        ""
      ],
      [
        "2026-10-03",
        "10:00",
        ""
      ],
      [
        "2026-10-04",
        "10:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 5 场（2026-09-30 至 2026-10-04）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-04-2026-041756-1802.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "ghosts-where-the-stairway-leads",
    "title": "GHOSTS: Where the Stairway Leads...",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "campbellstchurch",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 50,
    "priceText": "A$50 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "GHOSTS: Where the Stairway Leads... 在Campbell St Presbyterian Church上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/ghosts-where-the-stairway-leads/",
    "booking": "https://sydneyfringe.com/events/ghosts-where-the-stairway-leads/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/04-06-2026-091629-9158.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "the-corporeal-life-of-seafaring",
    "title": "The Corporeal Life of Seafaring",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "churchststudios",
    "company": "",
    "start": "2026-09-06",
    "end": "2026-09-06",
    "price": 24,
    "priceText": "A$24 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "The Corporeal Life of Seafaring 在Church Street Studios上演，演期 2026-09-06 至 2026-09-06，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/the-corporeal-life-of-seafaring/",
    "booking": "https://sydneyfringe.com/events/the-corporeal-life-of-seafaring/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-06",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-06 至 2026-09-06）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-26-2026-125819-3805.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "date-and-time",
    "title": "Date and Time",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "lanecovecivic",
    "company": "",
    "start": "2026-09-19",
    "end": "2026-09-19",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 50 分钟",
    "desc": "Date and Time 在Lane Cove Civic Centre上演，演期 2026-09-19 至 2026-09-19，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/date-and-time/",
    "booking": "https://sydneyfringe.com/events/date-and-time/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-19",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-19 至 2026-09-19）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-24-2026-134102-6217.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "songs-from-our-backyard-soulfood-a-cappella",
    "title": "Songs from Our Backyard - Soulfood a Cappella",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "canopy",
    "company": "",
    "start": "2026-09-25",
    "end": "2026-09-25",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 80 分钟",
    "desc": "Songs from Our Backyard - Soulfood a Cappella 在The Canopy上演，演期 2026-09-25 至 2026-09-25，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/songs-from-our-backyard-soulfood-a-cappella/",
    "booking": "https://sydneyfringe.com/events/songs-from-our-backyard-soulfood-a-cappella/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-25",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-25 至 2026-09-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-17-2026-080713-1758.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "upward-spiral",
    "title": "Upward Spiral",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "vinechurch",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-26",
    "price": 45,
    "priceText": "A$45 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 90 分钟",
    "desc": "Upward Spiral 在Vine Church上演，演期 2026-09-26 至 2026-09-26，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/upward-spiral/",
    "booking": "https://sydneyfringe.com/events/upward-spiral/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-26 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-20-2026-155848-7144.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "match-percussion-trio",
    "title": "Match Percussion Trio",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "lanecovecivic",
    "company": "",
    "start": "2026-09-12",
    "end": "2026-09-12",
    "price": 25,
    "priceText": "A$25 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 60 分钟",
    "desc": "Match Percussion Trio 在Lane Cove Civic Centre上演，演期 2026-09-12 至 2026-09-12，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/match-percussion-trio/",
    "booking": "https://sydneyfringe.com/events/match-percussion-trio/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-12",
        "19:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-12 至 2026-09-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/06-09-2026-070020-6589.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "fever-dream",
    "title": "Fever Dream",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "lansdowne",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-26",
    "price": 38,
    "priceText": "A$38 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 120 分钟",
    "desc": "Fever Dream 在The Lansdowne Hotel上演，演期 2026-09-26 至 2026-09-26，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/fever-dream/",
    "booking": "https://sydneyfringe.com/events/fever-dream/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "20:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-26 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/05-31-2026-115946-9034.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "rituals",
    "title": "RITUALS",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "machinehall",
    "company": "",
    "start": "2026-09-13",
    "end": "2026-09-13",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 360 分钟",
    "desc": "RITUALS 在Machine Hall上演，演期 2026-09-13 至 2026-09-13，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/rituals/",
    "booking": "https://sydneyfringe.com/events/rituals/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-13",
        "14:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-13 至 2026-09-13）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-28-2026-085106-3771.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "rumours-fleetwood-mac-tribute-show",
    "title": "Rumours Fleetwood Mac Tribute Show",
    "genre": "其他",
    "scale": "独立制作",
    "venue": "canopy",
    "company": "",
    "start": "2026-09-26",
    "end": "2026-09-26",
    "price": 18,
    "priceText": "A$18 起 · 官方售票页标价",
    "priceNote": "票价来自官方售票页，可能不含手续费；优惠资格与具体场次请以官方为准。",
    "duration": "约 180 分钟",
    "desc": "Rumours Fleetwood Mac Tribute Show 在The Canopy上演，演期 2026-09-26 至 2026-09-26，已公布 1 场。本条目由官方售票页汇总，暂无官方剧情简介。",
    "source": "https://sydneyfringe.com/events/rumours-fleetwood-mac-tribute-show/",
    "booking": "https://sydneyfringe.com/events/rumours-fleetwood-mac-tribute-show/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-26",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-09-26 至 2026-09-26）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "festival": "悉尼艺穗节 2026",
    "image": "https://d1vlmco8ur52ud.cloudfront.net/07-01-2026-062504-7311.jpg",
    "imageCredit": "官方宣传图 © Sydney Fringe Festival"
  },
  {
    "id": "mack-the-knife",
    "title": "Mack the Knife",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "foundry",
    "company": "Hayes Theatre Co",
    "start": "2027-10-05",
    "end": "2027-11-07",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "以《乞丐歌剧》和《三分钱歌剧》人物为基础的沉浸式音乐剧：观众走进 Peachums 的酒吧与地下世界，卷入 Polly、Macheath 和政客 Tiger Brown 之间的权力交易、爱情与背叛。",
    "source": "https://hayestheatre.com.au/event/mack-the-knife-foundry/",
    "booking": "https://www.ticketmaster.com.au/artist/843025",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-10-05",
        "18:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "只列出官方单独注明日期和时间的演出，完整排期请查售票页。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-25",
    "image": "http://hayestheatre.com.au/wp-content/uploads/2026/09/Screenshot-2026-09-09-at-2.18.47-pm-725x1024.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "a-funny-thing-happened-on-the-way-to-the-forum",
    "title": "A Funny Thing Happened on the Way to the Forum",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "hayes",
    "company": "",
    "start": "2027-05-12",
    "end": "2027-05-12",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 135 分钟",
    "desc": "A Funny Thing Happened on the Way to the Forum 在Hayes Theatre上演，演期 2027-05-12 至 2027-05-12。本条目由官方节目单汇总，暂无官方剧情简介。",
    "source": "https://hayestheatre.com.au/event/a-funny-thing-happened-on-the-way-to-the-forum/",
    "booking": "https://boxoffice.hayestheatre.com.au/tiny/afunnythinghappened",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "已公布 0 场（2027-05-12 至 2027-05-12）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "dateNeedsReview": true,
    "dateNote": "官方仅公布起始日（From 12 May 2027），结束日期待公布。",
    "image": "https://hayestheatre.com.au/wp-content/uploads/2026/09/5-1.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "1776",
    "title": "1776",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "hayes",
    "company": "",
    "start": "2027-03-17",
    "end": "2027-03-17",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 135 分钟",
    "desc": "1776 在Hayes Theatre上演，演期 2027-03-17 至 2027-03-17。本条目由官方节目单汇总，暂无官方剧情简介。",
    "source": "https://hayestheatre.com.au/event/1776/",
    "booking": "https://boxoffice.hayestheatre.com.au/tiny/1776",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "已公布 0 场（2027-03-17 至 2027-03-17）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "dateNeedsReview": true,
    "dateNote": "官方仅公布起始日（From 17 March 2027），结束日期待公布。",
    "image": "https://hayestheatre.com.au/wp-content/uploads/2026/09/3-1.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "cos-fan-tutte",
    "title": "Così fan tutte",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "hayes",
    "company": "Operantics, Lyric Arts & Hayes Theatre Co",
    "start": "2027-08-13",
    "end": "2027-09-04",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 140 分钟",
    "desc": "一场鲁莽的赌局打乱了两对恋人的生活。乔装与误认接连发生，莫扎特的喜歌剧把四个人的爱情都推上了试验台。",
    "source": "https://hayestheatre.com.au/event/cosi-fan-tutte/",
    "booking": "https://hayestheatre.com.au/event/cosi-fan-tutte/",
    "bookingLabel": "查看官方演出公告",
    "sessions": [
      [
        "2027-08-15",
        "14:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "单场票将于 2027 年 5 月开售。只列出官方单独注明日期和时间的演出，完整排期请查售票页。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-25",
    "status": "announced",
    "onSaleFrom": "2027-05-05",
    "image": "http://hayestheatre.com.au/wp-content/uploads/2026/09/13.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "next-to-normal",
    "title": "Next to Normal",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "hayes",
    "company": "",
    "start": "2027-07-10",
    "end": "2027-08-08",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 150 分钟",
    "desc": "Next to Normal 在Hayes Theatre上演，演期 2027-07-10 至 2027-08-08（官方已官宣，尚未开票）。本条目由官方节目单汇总，暂无官方剧情简介。",
    "source": "https://hayestheatre.com.au/event/next-to-normal-2027/",
    "booking": "https://hayestheatre.com.au/event/next-to-normal-2027/",
    "bookingLabel": "查看官方演出公告",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "官方已公布演期 2027-07-10 至 2027-08-08，但尚未开票（2027-03-27 起公开发售）。逐场日历待开票后补充。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "status": "announced",
    "onSaleFrom": "2027-03-27",
    "image": "https://hayestheatre.com.au/wp-content/uploads/2026/09/7-1.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "swept-away",
    "title": "Swept Away",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "hayes",
    "company": "Curveball Creative, Strange Duck Productions & Hayes Theatre Co",
    "start": "2027-05-22",
    "end": "2027-06-20",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "1888 年，一艘捕鲸船沉没。两兄弟、船长和大副挤在一条救生艇上，面对生存和忠诚的艰难抉择。音乐剧采用艾维特兄弟的歌曲。",
    "source": "https://hayestheatre.com.au/event/swept-away/",
    "booking": "https://hayestheatre.com.au/event/swept-away/",
    "bookingLabel": "查看官方演出公告",
    "sessions": [
      [
        "2027-05-23",
        "13:00",
        ""
      ],
      [
        "2027-05-23",
        "18:00",
        ""
      ],
      [
        "2027-05-30",
        "13:00",
        ""
      ],
      [
        "2027-06-20",
        "13:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "单场票将于 2027 年 1 月开售。只列出官方单独注明日期和时间的演出，完整排期请查售票页。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-25",
    "status": "announced",
    "onSaleFrom": "2027-01-20",
    "image": "http://hayestheatre.com.au/wp-content/uploads/2026/09/15-1.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "house-of-rot",
    "title": "HOUSE OF ROT",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "hayes",
    "company": "",
    "start": "2027-04-23",
    "end": "2027-05-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "HOUSE OF ROT 在Hayes Theatre上演，演期 2027-04-23 至 2027-05-09（官方已官宣，尚未开票）。本条目由官方节目单汇总，暂无官方剧情简介。",
    "source": "https://hayestheatre.com.au/event/house-of-rot-2027/",
    "booking": "https://hayestheatre.com.au/event/house-of-rot-2027/",
    "bookingLabel": "查看官方演出公告",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "官方已公布演期 2027-04-23 至 2027-05-09，但尚未开票（2027-01-06 起公开发售）。逐场日历待开票后补充。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "status": "announced",
    "onSaleFrom": "2027-01-06",
    "image": "https://hayestheatre.com.au/wp-content/uploads/2026/09/4-1.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "be-more-chill",
    "title": "Be More Chill",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "hayes",
    "company": "Curveball Creative & Hayes Theatre Co",
    "start": "2027-09-14",
    "end": "2027-10-17",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 135 分钟",
    "desc": "杰里米吞下一枚据说能教他融入同学圈的超级电脑芯片。在它的指挥下，他离受欢迎越来越近，却开始怀疑自己究竟想成为什么样的人。",
    "source": "https://hayestheatre.com.au/event/be-more-chill/",
    "booking": "https://hayestheatre.com.au/event/be-more-chill/",
    "bookingLabel": "查看官方演出公告",
    "sessions": [
      [
        "2027-09-16",
        "13:30",
        ""
      ],
      [
        "2027-09-20",
        "18:30",
        ""
      ],
      [
        "2027-10-17",
        "13:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "单场票将于 2027 年 3 月开售。只列出官方单独注明日期和时间的演出，完整排期请查售票页。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-25",
    "status": "announced",
    "onSaleFrom": "2027-03-10",
    "image": "http://hayestheatre.com.au/wp-content/uploads/2026/09/14-1.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
  "id": "lucky-stiff",
  "title": "Lucky Stiff",
  "genre": "音乐剧",
  "scale": "专业制作",
  "venue": "hayes",
  "company": "",
  "start": "2027-02-12",
  "end": "2027-03-13",
  "price": null,
  "priceText": "票价见官方售票页",
  "priceNote": "售票接口未返回票价，未作估算。",
  "duration": "约 135 分钟",
  "desc": "英国鞋店推销员 Harry Witherspoon 想继承叔叔的巨额遗产，必须带着叔叔经过防腐处理的遗体去蒙特卡洛度假。他一边装作叔叔仍然活着，一边躲避持枪的前情人和执着的动物收容所代表。",
  "source": "https://hayestheatre.com.au/event/lucky-stiff/",
  "booking": "https://boxoffice.hayestheatre.com.au/tiny/lucky_stiff",
  "bookingLabel": "官方场次与购票",
  "sessions": [],
  "sessionsComplete": false,
  "schedule": "2027 年 2 月 12 日至 3 月 13 日，官方已提供购票入口；逐场安排以官方售票为准。",
  "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
  "verifiedAt": "2026-11-26",
  "image": "http://hayestheatre.com.au/wp-content/uploads/2026/09/2-1.png",
  "imageCredit": "官方宣传图 © Hayes Theatre Co"
},
  {
    "id": "dames-at-sea",
    "title": "Dames at Sea",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "hayes",
    "company": "",
    "start": "2027-10-20",
    "end": "2027-10-20",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 135 分钟",
    "desc": "Dames at Sea 在Hayes Theatre上演，演期 2027-10-20 至 2027-10-20。本条目由官方节目单汇总，暂无官方剧情简介。",
    "source": "https://hayestheatre.com.au/event/dames-at-sea/",
    "booking": "https://boxoffice.hayestheatre.com.au/tiny/dames_at_sea",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "已公布 0 场（2027-10-20 至 2027-10-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "dateNeedsReview": true,
    "dateNote": "官方仅公布起始日（From 20 October 2027），结束日期待公布。",
    "image": "https://hayestheatre.com.au/wp-content/uploads/2026/09/8-1.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "flowers-for-mrs-harris",
    "title": "Flowers for Mrs Harris",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "hayes",
    "company": "Joe Eccleston & Hayes Theatre Co",
    "start": "2027-10-29",
    "end": "2027-11-27",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 160 分钟",
    "desc": "艾达·哈里斯靠为别人打扫房屋谋生。一次偶然的发现让她决定为自己追求一个梦想，也让她和一路上遇到的人改变了彼此的生活。",
    "source": "https://hayestheatre.com.au/event/flowers-for-mrs-harris/",
    "booking": "https://hayestheatre.com.au/event/flowers-for-mrs-harris/",
    "bookingLabel": "查看官方演出公告",
    "sessions": [
      [
        "2027-11-21",
        "12:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "单场票将于 2027 年 4 月开售。只列出官方单独注明日期和时间的演出，完整排期请查售票页。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-25",
    "status": "announced",
    "onSaleFrom": "2027-04-28",
    "image": "https://hayestheatre.com.au/wp-content/uploads/2026/09/9-1.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
  "id": "peter-allen",
  "title": "Peter Allen",
  "genre": "音乐剧",
  "scale": "专业制作",
  "venue": "hayes",
  "company": "",
  "start": "2027-01-13",
  "end": "2027-02-06",
  "price": null,
  "priceText": "票价见官方售票页",
  "priceNote": "售票接口未返回票价，未作估算。",
  "duration": "",
  "desc": "四位歌手与现场乐队重新演绎 Peter Allen 的歌曲，以音乐和人生片段回顾这位澳洲艺人的舞台魅力、创作与影响。",
  "source": "https://hayestheatre.com.au/event/peter-allen-not-the-boy-next-door/",
  "booking": "https://boxoffice.hayestheatre.com.au/tiny/peter_allen",
  "bookingLabel": "官方场次与购票",
  "sessions": [],
  "sessionsComplete": false,
  "schedule": "2027 年 1 月 13 日至 2 月 6 日，官方已提供购票入口；逐场安排以官方售票为准。",
  "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
  "verifiedAt": "2026-11-26",
  "image": "https://hayestheatre.com.au/wp-content/uploads/2026/09/2027-Season-Square-images-1000-x-1000-px.png",
  "imageCredit": "官方宣传图 © Hayes Theatre Co"
},
  {
    "id": "victoria-falconer-s-parlour-night",
    "title": "Victoria Falconer’s Parlour Night",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "hayes",
    "company": "",
    "start": "2027-03-01",
    "end": "2027-03-01",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 90 分钟",
    "desc": "Victoria Falconer’s Parlour Night 在Hayes Theatre上演，演期 2027-03-01 至 2027-03-01。本条目由官方节目单汇总，暂无官方剧情简介。",
    "source": "https://hayestheatre.com.au/event/victoria-falconers-parlour-night-2027-mardi-gras-edition/",
    "booking": "https://boxoffice.hayestheatre.com.au/tiny/parlour_mardigras",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "已公布 0 场（2027-03-01 至 2027-03-01）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://hayestheatre.com.au/wp-content/uploads/2026/09/6-1.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "theys-at-the-hayes",
    "title": "Theys at the Hayes",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "hayes",
    "company": "",
    "start": "2027-02-22",
    "end": "2027-02-22",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "约 120 分钟",
    "desc": "Theys at the Hayes 在Hayes Theatre上演，演期 2027-02-22 至 2027-02-22。本条目由官方节目单汇总，暂无官方剧情简介。",
    "source": "https://hayestheatre.com.au/event/theys-at-the-hayes-2027/",
    "booking": "https://boxoffice.hayestheatre.com.au/tiny/theys_2027",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "已公布 0 场（2027-02-22 至 2027-02-22）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://hayestheatre.com.au/wp-content/uploads/2026/09/5-Theys-at-the-Hayes-scaled.jpg",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "phar-lap",
    "title": "Phar Lap",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "carriageworks",
    "company": "",
    "start": "2027-07-08",
    "end": "2027-08-08",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Phar Lap 在Carriageworks上演，演期 2027-07-08 至 2027-08-08。本条目由官方节目单汇总，暂无官方剧情简介。",
    "source": "https://hayestheatre.com.au/event/phar-lap-2027-carriageworks/",
    "booking": "https://boxoffice.hayestheatre.com.au/tiny/par_lap_carriageworks",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "已公布 0 场（2027-07-08 至 2027-08-08）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "dateNeedsReview": true,
    "dateNote": "官方页面未写明年份，年份取自官方链接（8 July - 8 August at Carriageworks）。演期待复核。",
    "image": "http://hayestheatre.com.au/wp-content/uploads/2026/09/11.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "2027-in-conversation",
    "title": "2027 In Conversation",
    "genre": "音乐剧",
    "scale": "专业制作",
    "venue": "hayes",
    "company": "",
    "start": "2027-09-29",
    "end": "2027-09-29",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "2027 In Conversation 在Hayes Theatre上演，演期 2027-09-29 至 2027-09-29。本条目由官方节目单汇总，暂无官方剧情简介。",
    "source": "https://hayestheatre.com.au/event/2027-in-conversation/",
    "booking": "https://boxoffice.hayestheatre.com.au/tiny/2027-in-conversation",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "已公布 0 场（2027-09-29 至 2027-09-29）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "http://hayestheatre.com.au/wp-content/uploads/2026/09/Launch-Socials-1.png",
    "imageCredit": "官方宣传图 © Hayes Theatre Co"
  },
  {
    "id": "theatre-club-wake-in-fright",
    "title": "Theatre Club: Wake in Fright",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "carriageworks",
    "company": "",
    "start": "2026-12-10",
    "end": "2026-12-10",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Theatre Club: Wake in Fright 在Carriageworks上演，演期 2026-12-10 至 2026-12-10。本条目由官方节目单汇总，暂无官方剧情简介。",
    "source": "https://griffintheatre.com.au/whats-on/theatre-club-wake-in-fright/",
    "booking": "https://welcome.griffintheatre.com.au/5027/5047",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "已公布 0 场（2026-12-10 至 2026-12-10）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://griffintheatre.com.au/wp-content/uploads/2026/09/IMG_1756-1-1-scaled.jpeg",
    "imageCredit": "官方宣传图 © Griffin Theatre Company"
  },
  {
    "id": "mum-club",
    "title": "Mum Club",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "company": "",
    "start": "2026-08-22",
    "end": "2026-09-20",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Mum Club 在Belvoir St Theatre上演，演期 2026-08-22 至 2026-09-20。本条目由官方节目单汇总，暂无官方剧情简介。",
    "source": "https://griffintheatre.com.au/whats-on/mum-club/",
    "booking": "https://welcome.griffintheatre.com.au/overview/4756",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "已公布 0 场（2026-08-22 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://griffintheatre.com.au/wp-content/uploads/2025/09/Mum_16_9-1-1024x576.png",
    "imageCredit": "官方宣传图 © Griffin Theatre Company"
  },
  {
    "id": "a-clockwork-orange",
    "title": "A Clockwork Orange",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "company": "",
    "start": "2027-05-08",
    "end": "2027-06-06",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "",
    "desc": "在一座深受青少年暴力困扰的城市，十五岁的亚历克斯钟情贝多芬，也热衷施暴。汤姆·赖特根据安东尼·伯吉斯的小说改编。",
    "source": "https://belvoir.com.au/productions/a-clockwork-orange/",
    "booking": "https://my.belvoir.com.au/overview/15585",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-05-08",
        "19:30",
        "Preview"
      ],
      [
        "2027-05-09",
        "18:30",
        "Preview"
      ],
      [
        "2027-05-11",
        "19:30",
        "Preview"
      ],
      [
        "2027-05-13",
        "19:30",
        ""
      ],
      [
        "2027-05-14",
        "19:30",
        ""
      ],
      [
        "2027-05-15",
        "14:00",
        ""
      ],
      [
        "2027-05-15",
        "19:30",
        ""
      ],
      [
        "2027-05-16",
        "17:00",
        ""
      ],
      [
        "2027-05-18",
        "18:30",
        ""
      ],
      [
        "2027-05-19",
        "18:30",
        ""
      ],
      [
        "2027-05-20",
        "19:30",
        ""
      ],
      [
        "2027-05-21",
        "19:30",
        ""
      ],
      [
        "2027-05-22",
        "14:00",
        ""
      ],
      [
        "2027-05-22",
        "19:30",
        ""
      ],
      [
        "2027-05-23",
        "17:00",
        ""
      ],
      [
        "2027-05-25",
        "18:30",
        ""
      ],
      [
        "2027-05-26",
        "18:30",
        ""
      ],
      [
        "2027-05-27",
        "13:00",
        ""
      ],
      [
        "2027-05-27",
        "19:30",
        ""
      ],
      [
        "2027-05-28",
        "19:30",
        ""
      ],
      [
        "2027-05-29",
        "14:00",
        ""
      ],
      [
        "2027-05-29",
        "19:30",
        ""
      ],
      [
        "2027-05-30",
        "17:00",
        ""
      ],
      [
        "2027-06-01",
        "18:30",
        ""
      ],
      [
        "2027-06-02",
        "18:30",
        ""
      ],
      [
        "2027-06-03",
        "13:00",
        ""
      ],
      [
        "2027-06-03",
        "19:30",
        ""
      ],
      [
        "2027-06-04",
        "19:30",
        ""
      ],
      [
        "2027-06-05",
        "14:00",
        ""
      ],
      [
        "2027-06-05",
        "19:30",
        ""
      ],
      [
        "2027-06-06",
        "14:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Upstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/09/Website_A-CLOCKWORK-ORANGE-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "game-set-match",
    "title": "GAME. SET. MATCH.",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "company": "",
    "start": "2027-01-07",
    "end": "2027-01-24",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "95 分钟，无中场",
    "desc": "乔希一直活在网球明星母亲的光环下。母亲葬礼当晚，他遇见了雷，两人在一来一回的交锋中道出了各自的往事。",
    "source": "https://belvoir.com.au/productions/game-set-match/",
    "booking": "https://my.belvoir.com.au/overview/15579",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-01-07",
        "19:30",
        "Preview"
      ],
      [
        "2027-01-08",
        "19:30",
        ""
      ],
      [
        "2027-01-10",
        "17:00",
        ""
      ],
      [
        "2027-01-12",
        "18:30",
        ""
      ],
      [
        "2027-01-13",
        "18:30",
        ""
      ],
      [
        "2027-01-14",
        "13:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Upstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/09/Website_GAME.-SET.-MATCH_2-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "up-late-with-bianca-hunt",
    "title": "Up Late with Bianca Hunt",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "company": "",
    "start": "2027-01-15",
    "end": "2027-01-17",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "",
    "desc": "比安卡·亨特连办三晚综艺秀，每晚邀请不同嘉宾登台，把访谈、喜剧短剧与现场表演串在一起。",
    "source": "https://belvoir.com.au/productions/up-late-with-bianca-hunt/",
    "booking": "https://my.belvoir.com.au/overview/15945",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-01-15",
        "21:30",
        ""
      ],
      [
        "2027-01-16",
        "21:30",
        ""
      ],
      [
        "2027-01-17",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Upstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/09/Website_UP-LATE-WITH-BIANCA-HUNT-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "the-book-of-everything",
    "title": "The Book Of Everything",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "company": "",
    "start": "2026-08-22",
    "end": "2026-09-20",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "The Book Of Everything 在Belvoir St Theatre上演，演期 2026-08-22 至 2026-09-20。本条目由官方节目单汇总，暂无官方剧情简介。",
    "source": "https://belvoir.com.au/productions/the-book-of-everything-3/",
    "booking": "https://my.belvoir.com.au/packages/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-09-18",
        "19:30",
        ""
      ],
      [
        "2026-09-19",
        "14:00",
        ""
      ],
      [
        "2026-09-19",
        "19:30",
        ""
      ],
      [
        "2026-09-20",
        "17:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 4 场（2026-08-22 至 2026-09-20）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/01/Book-of-Everything-1-235-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre"
  },
  {
    "id": "stereophonic",
    "title": "Stereophonic",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "company": "",
    "start": "2027-03-20",
    "end": "2027-04-25",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "",
    "desc": "一支即将成名的摇滚乐队进了录音棚。新专辑逐渐成形，成员之间的关系却在一遍遍重录中走向破裂。",
    "source": "https://belvoir.com.au/productions/stereophonic/",
    "booking": "https://my.belvoir.com.au/overview/15583",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-03-20",
        "19:30",
        "Preview"
      ],
      [
        "2027-03-21",
        "18:30",
        "Preview"
      ],
      [
        "2027-03-23",
        "19:30",
        "Preview"
      ],
      [
        "2027-03-25",
        "19:30",
        ""
      ],
      [
        "2027-03-27",
        "13:00",
        ""
      ],
      [
        "2027-03-27",
        "19:30",
        ""
      ],
      [
        "2027-03-28",
        "17:00",
        ""
      ],
      [
        "2027-03-30",
        "18:30",
        ""
      ],
      [
        "2027-03-31",
        "18:30",
        ""
      ],
      [
        "2027-04-01",
        "19:30",
        ""
      ],
      [
        "2027-04-02",
        "19:30",
        ""
      ],
      [
        "2027-04-03",
        "13:00",
        ""
      ],
      [
        "2027-04-03",
        "19:30",
        ""
      ],
      [
        "2027-04-04",
        "17:00",
        ""
      ],
      [
        "2027-04-06",
        "18:30",
        ""
      ],
      [
        "2027-04-07",
        "18:30",
        ""
      ],
      [
        "2027-04-08",
        "13:00",
        ""
      ],
      [
        "2027-04-08",
        "19:30",
        ""
      ],
      [
        "2027-04-09",
        "19:30",
        ""
      ],
      [
        "2027-04-10",
        "13:00",
        ""
      ],
      [
        "2027-04-10",
        "19:30",
        ""
      ],
      [
        "2027-04-11",
        "17:00",
        ""
      ],
      [
        "2027-04-13",
        "18:30",
        ""
      ],
      [
        "2027-04-14",
        "18:30",
        ""
      ],
      [
        "2027-04-15",
        "13:00",
        ""
      ],
      [
        "2027-04-15",
        "19:30",
        ""
      ],
      [
        "2027-04-16",
        "19:30",
        ""
      ],
      [
        "2027-04-17",
        "13:00",
        ""
      ],
      [
        "2027-04-17",
        "19:30",
        ""
      ],
      [
        "2027-04-18",
        "17:00",
        ""
      ],
      [
        "2027-04-20",
        "18:30",
        ""
      ],
      [
        "2027-04-21",
        "18:30",
        ""
      ],
      [
        "2027-04-22",
        "13:00",
        ""
      ],
      [
        "2027-04-22",
        "19:30",
        ""
      ],
      [
        "2027-04-23",
        "19:30",
        ""
      ],
      [
        "2027-04-24",
        "13:00",
        ""
      ],
      [
        "2027-04-24",
        "19:30",
        ""
      ],
      [
        "2027-04-25",
        "17:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Upstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/09/Website_STEREOPHONIC-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "dancing-at-lughnasa",
    "title": "Dancing at Lughnasa",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "company": "",
    "start": "2027-11-06",
    "end": "2027-12-12",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "",
    "desc": "1936 年，爱尔兰多尼戈尔郡。五个姐妹和小迈克尔挤在一间农舍里，哥哥杰克结束传教生涯回家，日子越发拮据。",
    "source": "https://belvoir.com.au/productions/dancing-at-lughnasa/",
    "booking": "https://belvoir.com.au/productions/dancing-at-lughnasa/",
    "bookingLabel": "查看官方演出公告",
    "sessions": [
      [
        "2027-11-06",
        "19:30",
        "Preview"
      ],
      [
        "2027-11-07",
        "18:30",
        "Preview"
      ],
      [
        "2027-11-09",
        "19:30",
        "Preview"
      ],
      [
        "2027-11-11",
        "19:30",
        ""
      ],
      [
        "2027-11-12",
        "19:30",
        ""
      ],
      [
        "2027-11-13",
        "14:00",
        ""
      ],
      [
        "2027-11-13",
        "19:30",
        ""
      ],
      [
        "2027-11-14",
        "17:00",
        ""
      ],
      [
        "2027-11-16",
        "18:30",
        ""
      ],
      [
        "2027-11-17",
        "18:30",
        ""
      ],
      [
        "2027-11-18",
        "19:30",
        ""
      ],
      [
        "2027-11-19",
        "19:30",
        ""
      ],
      [
        "2027-11-20",
        "14:00",
        ""
      ],
      [
        "2027-11-20",
        "19:30",
        ""
      ],
      [
        "2027-11-21",
        "17:00",
        ""
      ],
      [
        "2027-11-23",
        "18:30",
        ""
      ],
      [
        "2027-11-24",
        "18:30",
        ""
      ],
      [
        "2027-11-25",
        "19:30",
        ""
      ],
      [
        "2027-11-26",
        "19:30",
        ""
      ],
      [
        "2027-11-27",
        "14:00",
        ""
      ],
      [
        "2027-11-27",
        "19:30",
        ""
      ],
      [
        "2027-11-28",
        "17:00",
        ""
      ],
      [
        "2027-11-30",
        "18:30",
        ""
      ],
      [
        "2027-12-01",
        "18:30",
        ""
      ],
      [
        "2027-12-02",
        "13:00",
        ""
      ],
      [
        "2027-12-02",
        "19:30",
        ""
      ],
      [
        "2027-12-03",
        "19:30",
        ""
      ],
      [
        "2027-12-04",
        "14:00",
        ""
      ],
      [
        "2027-12-04",
        "19:30",
        ""
      ],
      [
        "2027-12-05",
        "17:00",
        ""
      ],
      [
        "2027-12-07",
        "18:30",
        ""
      ],
      [
        "2027-12-08",
        "18:30",
        ""
      ],
      [
        "2027-12-09",
        "13:00",
        ""
      ],
      [
        "2027-12-09",
        "19:30",
        ""
      ],
      [
        "2027-12-10",
        "19:30",
        ""
      ],
      [
        "2027-12-11",
        "14:00",
        ""
      ],
      [
        "2027-12-11",
        "19:30",
        ""
      ],
      [
        "2027-12-12",
        "17:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Upstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "status": "announced",
    "onSaleFrom": null,
    "image": "https://belvoir.com.au/wp-content/uploads/2026/09/Website_DANCING-AT-LUGHNASA-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "the-landlord",
    "title": "The Landlord",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "company": "",
    "start": "2027-09-25",
    "end": "2027-10-24",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "",
    "desc": "悉尼萨里山的两栋排屋都在约翰名下。六十五岁生日这晚，一双各有难处的成年儿女回到他身边，房产和继承成了全家的心事。",
    "source": "https://belvoir.com.au/productions/the-landlord/",
    "booking": "https://belvoir.com.au/productions/the-landlord/",
    "bookingLabel": "查看官方演出公告",
    "sessions": [
      [
        "2027-09-25",
        "19:30",
        "Preview"
      ],
      [
        "2027-09-26",
        "18:30",
        "Preview"
      ],
      [
        "2027-09-28",
        "19:30",
        "Preview"
      ],
      [
        "2027-09-30",
        "19:30",
        ""
      ],
      [
        "2027-10-01",
        "19:30",
        ""
      ],
      [
        "2027-10-02",
        "14:00",
        ""
      ],
      [
        "2027-10-02",
        "19:30",
        ""
      ],
      [
        "2027-10-03",
        "17:00",
        ""
      ],
      [
        "2027-10-05",
        "18:30",
        ""
      ],
      [
        "2027-10-06",
        "18:30",
        ""
      ],
      [
        "2027-10-07",
        "13:00",
        ""
      ],
      [
        "2027-10-07",
        "19:30",
        ""
      ],
      [
        "2027-10-08",
        "19:30",
        ""
      ],
      [
        "2027-10-09",
        "14:00",
        ""
      ],
      [
        "2027-10-09",
        "19:30",
        ""
      ],
      [
        "2027-10-10",
        "17:00",
        ""
      ],
      [
        "2027-10-12",
        "18:30",
        ""
      ],
      [
        "2027-10-13",
        "18:30",
        ""
      ],
      [
        "2027-10-14",
        "13:00",
        ""
      ],
      [
        "2027-10-14",
        "19:30",
        ""
      ],
      [
        "2027-10-15",
        "19:30",
        ""
      ],
      [
        "2027-10-16",
        "14:00",
        ""
      ],
      [
        "2027-10-16",
        "19:30",
        ""
      ],
      [
        "2027-10-17",
        "17:00",
        ""
      ],
      [
        "2027-10-19",
        "18:30",
        ""
      ],
      [
        "2027-10-20",
        "18:30",
        ""
      ],
      [
        "2027-10-21",
        "13:00",
        ""
      ],
      [
        "2027-10-21",
        "19:30",
        ""
      ],
      [
        "2027-10-22",
        "19:30",
        ""
      ],
      [
        "2027-10-23",
        "14:00",
        ""
      ],
      [
        "2027-10-23",
        "19:30",
        ""
      ],
      [
        "2027-10-24",
        "17:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Upstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "status": "announced",
    "onSaleFrom": null,
    "image": "https://belvoir.com.au/wp-content/uploads/2026/09/Website_THE-LANDLORD-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "wish-you-were-here",
    "title": "Wish You Were Here",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "company": "",
    "start": "2027-08-28",
    "end": "2027-09-19",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "",
    "desc": "1978 年，伊朗街头抗议不断。郊区的一群密友忙着筹备婚礼，革命逐渐改变了她们的日常生活和彼此的关系。",
    "source": "https://belvoir.com.au/productions/wish-you-were-here/",
    "booking": "https://belvoir.com.au/productions/wish-you-were-here/",
    "bookingLabel": "查看官方演出公告",
    "sessions": [
      [
        "2027-08-28",
        "19:30",
        "Preview"
      ],
      [
        "2027-08-29",
        "18:30",
        "Preview"
      ],
      [
        "2027-08-31",
        "19:30",
        "Preview"
      ],
      [
        "2027-09-02",
        "19:30",
        ""
      ],
      [
        "2027-09-03",
        "19:30",
        ""
      ],
      [
        "2027-09-04",
        "14:00",
        ""
      ],
      [
        "2027-09-04",
        "19:30",
        ""
      ],
      [
        "2027-09-05",
        "17:00",
        ""
      ],
      [
        "2027-09-07",
        "18:30",
        ""
      ],
      [
        "2027-09-08",
        "18:30",
        ""
      ],
      [
        "2027-09-09",
        "13:00",
        ""
      ],
      [
        "2027-09-09",
        "19:30",
        ""
      ],
      [
        "2027-09-10",
        "19:30",
        ""
      ],
      [
        "2027-09-11",
        "14:00",
        ""
      ],
      [
        "2027-09-11",
        "19:30",
        ""
      ],
      [
        "2027-09-12",
        "17:00",
        ""
      ],
      [
        "2027-09-14",
        "18:30",
        ""
      ],
      [
        "2027-09-15",
        "18:30",
        ""
      ],
      [
        "2027-09-16",
        "19:30",
        ""
      ],
      [
        "2027-09-17",
        "19:30",
        ""
      ],
      [
        "2027-09-18",
        "14:00",
        ""
      ],
      [
        "2027-09-18",
        "19:30",
        ""
      ],
      [
        "2027-09-19",
        "14:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Upstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "status": "announced",
    "onSaleFrom": null,
    "image": "https://belvoir.com.au/wp-content/uploads/2026/09/Website_WISH-YOU-WERE-HERE-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "the-search-for-signs-of-intelligent-life-in-the-universe",
    "title": "The Search for Signs of Intelligent Life in the Universe",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "company": "",
    "start": "2027-06-12",
    "end": "2027-07-18",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "",
    "desc": "外星人请特鲁迪帮忙，找出人类值得肯定的地方。简·瓦格纳笔下形形色色的人物轮番登场，给这份调查添上各自的证词。",
    "source": "https://belvoir.com.au/productions/the-search-for-signs-of-intelligent-life-in-the-universe/",
    "booking": "https://belvoir.com.au/productions/the-search-for-signs-of-intelligent-life-in-the-universe/",
    "bookingLabel": "查看官方演出公告",
    "sessions": [
      [
        "2027-06-12",
        "19:30",
        "Preview"
      ],
      [
        "2027-06-13",
        "18:30",
        "Preview"
      ],
      [
        "2027-06-15",
        "19:30",
        "Preview"
      ],
      [
        "2027-06-17",
        "19:30",
        ""
      ],
      [
        "2027-06-18",
        "19:30",
        ""
      ],
      [
        "2027-06-19",
        "14:00",
        ""
      ],
      [
        "2027-06-19",
        "19:30",
        ""
      ],
      [
        "2027-06-20",
        "17:00",
        ""
      ],
      [
        "2027-06-23",
        "18:30",
        ""
      ],
      [
        "2027-06-24",
        "19:30",
        ""
      ],
      [
        "2027-06-25",
        "19:30",
        ""
      ],
      [
        "2027-06-26",
        "14:00",
        ""
      ],
      [
        "2027-06-26",
        "19:30",
        ""
      ],
      [
        "2027-06-27",
        "17:00",
        ""
      ],
      [
        "2027-06-30",
        "18:30",
        ""
      ],
      [
        "2027-07-01",
        "13:00",
        ""
      ],
      [
        "2027-07-01",
        "19:30",
        ""
      ],
      [
        "2027-07-02",
        "19:30",
        ""
      ],
      [
        "2027-07-03",
        "14:00",
        ""
      ],
      [
        "2027-07-03",
        "19:30",
        ""
      ],
      [
        "2027-07-04",
        "17:00",
        ""
      ],
      [
        "2027-07-07",
        "18:30",
        ""
      ],
      [
        "2027-07-08",
        "13:00",
        ""
      ],
      [
        "2027-07-08",
        "19:30",
        ""
      ],
      [
        "2027-07-09",
        "19:30",
        ""
      ],
      [
        "2027-07-10",
        "14:00",
        ""
      ],
      [
        "2027-07-10",
        "19:30",
        ""
      ],
      [
        "2027-07-11",
        "17:00",
        ""
      ],
      [
        "2027-07-13",
        "18:30",
        ""
      ],
      [
        "2027-07-14",
        "18:30",
        ""
      ],
      [
        "2027-07-15",
        "13:00",
        ""
      ],
      [
        "2027-07-15",
        "19:30",
        ""
      ],
      [
        "2027-07-16",
        "19:30",
        ""
      ],
      [
        "2027-07-17",
        "14:00",
        ""
      ],
      [
        "2027-07-17",
        "19:30",
        ""
      ],
      [
        "2027-07-18",
        "17:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Upstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "status": "announced",
    "onSaleFrom": null,
    "image": "https://belvoir.com.au/wp-content/uploads/2026/09/Website_INTELLIGENT-LIFE-IN-THE-UNIVERSE-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "the-lark",
    "title": "The Lark",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "company": "",
    "start": "2027-02-10",
    "end": "2027-03-07",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "75 分钟，无中场",
    "desc": "罗斯在一家叫云雀的小酒馆生活、工作了一辈子。旧城区改建在即，她得想想离开这间就要拆除的酒馆后，自己还能去哪里。",
    "source": "https://belvoir.com.au/productions/the-lark/",
    "booking": "https://my.belvoir.com.au/overview/15581",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-02-10",
        "19:30",
        "Preview"
      ],
      [
        "2027-02-11",
        "19:30",
        "Preview"
      ],
      [
        "2027-02-13",
        "14:00",
        ""
      ],
      [
        "2027-02-13",
        "19:30",
        ""
      ],
      [
        "2027-02-14",
        "17:00",
        ""
      ],
      [
        "2027-02-17",
        "18:30",
        ""
      ],
      [
        "2027-02-18",
        "13:00",
        ""
      ],
      [
        "2027-02-18",
        "18:30",
        ""
      ],
      [
        "2027-02-19",
        "19:30",
        ""
      ],
      [
        "2027-02-20",
        "14:00",
        ""
      ],
      [
        "2027-02-20",
        "19:30",
        ""
      ],
      [
        "2027-02-21",
        "17:00",
        ""
      ],
      [
        "2027-02-24",
        "13:00",
        ""
      ],
      [
        "2027-02-24",
        "18:30",
        ""
      ],
      [
        "2027-02-25",
        "18:30",
        ""
      ],
      [
        "2027-02-26",
        "19:30",
        ""
      ],
      [
        "2027-02-27",
        "14:00",
        ""
      ],
      [
        "2027-02-27",
        "19:30",
        ""
      ],
      [
        "2027-02-28",
        "17:00",
        ""
      ],
      [
        "2027-03-03",
        "13:00",
        ""
      ],
      [
        "2027-03-03",
        "18:30",
        ""
      ],
      [
        "2027-03-04",
        "18:30",
        ""
      ],
      [
        "2027-03-05",
        "19:30",
        ""
      ],
      [
        "2027-03-06",
        "14:00",
        ""
      ],
      [
        "2027-03-06",
        "19:30",
        ""
      ],
      [
        "2027-03-07",
        "14:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Upstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/09/Website_THE-LARK-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "redfern-renaissance",
    "title": "Redfern Renaissance",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "company": "",
    "start": "2027-01-15",
    "end": "2027-01-23",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "60 分钟，无中场",
    "desc": "安杰琳·彭里斯策划的系列演出以朗读和对谈重访雷德芬的原住民戏剧史，向上世纪七十年代的国家黑人剧院致敬。",
    "source": "https://belvoir.com.au/productions/redfern-renaissance-2027/",
    "booking": "https://my.belvoir.com.au/overview/15951",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-01-15",
        "18:00",
        ""
      ],
      [
        "2027-01-16",
        "18:00",
        ""
      ],
      [
        "2027-01-22",
        "18:00",
        ""
      ],
      [
        "2027-01-23",
        "18:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Downstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/09/Website_REDFERN-RENAISSANCE-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "evidenceUrls": [
      "https://www.sydneyfestival.org.au/events/redfern-renaissance"
    ],
    "calendarCoverage": "partial"
  },
  {
    "id": "dirty-diamonds",
    "title": "Dirty Diamonds",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "company": "",
    "start": "2027-07-31",
    "end": "2027-08-22",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "",
    "desc": "上世纪九十年代，努恩加尔族 DJ 乔丹和卡尔卡杜恩族法证调查员卡西素不相识，却突然坐上同一辆车，身后还有人骑着摩托紧追不舍。",
    "source": "https://belvoir.com.au/productions/dirty-diamonds/",
    "booking": "https://belvoir.com.au/productions/dirty-diamonds/",
    "bookingLabel": "查看官方演出公告",
    "sessions": [
      [
        "2027-07-31",
        "19:30",
        "Preview"
      ],
      [
        "2027-08-01",
        "18:30",
        "Preview"
      ],
      [
        "2027-08-03",
        "19:30",
        ""
      ],
      [
        "2027-08-05",
        "19:30",
        ""
      ],
      [
        "2027-08-06",
        "19:30",
        ""
      ],
      [
        "2027-08-07",
        "14:00",
        ""
      ],
      [
        "2027-08-07",
        "19:30",
        ""
      ],
      [
        "2027-08-08",
        "17:00",
        ""
      ],
      [
        "2027-08-10",
        "18:30",
        ""
      ],
      [
        "2027-08-11",
        "18:30",
        ""
      ],
      [
        "2027-08-12",
        "19:30",
        ""
      ],
      [
        "2027-08-13",
        "19:30",
        ""
      ],
      [
        "2027-08-14",
        "14:00",
        ""
      ],
      [
        "2027-08-14",
        "19:30",
        ""
      ],
      [
        "2027-08-15",
        "17:00",
        ""
      ],
      [
        "2027-08-17",
        "18:30",
        ""
      ],
      [
        "2027-08-18",
        "18:30",
        ""
      ],
      [
        "2027-08-19",
        "19:30",
        ""
      ],
      [
        "2027-08-20",
        "19:30",
        ""
      ],
      [
        "2027-08-21",
        "14:00",
        ""
      ],
      [
        "2027-08-21",
        "19:30",
        ""
      ],
      [
        "2027-08-22",
        "14:00",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Upstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "status": "announced",
    "onSaleFrom": null,
    "image": "https://belvoir.com.au/wp-content/uploads/2026/09/Website_DIRTY-DIAMONDS-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "fairview",
    "title": "FAIRVIEW",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "belvoir",
    "company": "Belvoir 25A",
    "start": "2027-11-07",
    "end": "2027-11-27",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "100 分钟，无中场",
    "desc": "一家人聚在一起，多台摄像机同时开拍。随着这场情景喜剧的录制渐渐失控，观众也得面对一个问题：谁在看，谁又总是被看？",
    "source": "https://belvoir.com.au/productions/fairview/",
    "booking": "https://my.belvoir.com.au/overview/15334",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-11-07",
        "18:45",
        "Preview"
      ],
      [
        "2027-11-09",
        "19:45",
        "Preview"
      ],
      [
        "2027-11-11",
        "19:45",
        "Preview"
      ],
      [
        "2027-11-13",
        "14:15",
        ""
      ],
      [
        "2027-11-13",
        "19:45",
        ""
      ],
      [
        "2027-11-14",
        "17:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Downstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/07/Potential-Hero-Image-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "the-crocodile",
    "title": "THE CROCODILE",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "belvoir",
    "company": "Belvoir 25A",
    "start": "2027-09-26",
    "end": "2027-10-16",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "90 分钟，无中场",
    "desc": "一个小公务员被鳄鱼吞下，竟在腹中活了下来。外面的人争论该怎么救他，他自己却未必愿意出来。这部讽刺喜剧改编自陀思妥耶夫斯基的小说。",
    "source": "https://belvoir.com.au/productions/the-crocodile/",
    "booking": "https://my.belvoir.com.au/overview/15332",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-09-26",
        "18:45",
        "Preview"
      ],
      [
        "2027-09-28",
        "19:45",
        "Preview"
      ],
      [
        "2027-09-30",
        "19:45",
        "Preview"
      ],
      [
        "2027-10-02",
        "14:15",
        ""
      ],
      [
        "2027-10-02",
        "19:45",
        ""
      ],
      [
        "2027-10-03",
        "17:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Downstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/08/25A_2627_1897x1067.png",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "a-handful-of-soil",
    "title": "A HANDFUL OF SOIL",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "belvoir",
    "company": "Belvoir 25A",
    "start": "2027-08-29",
    "end": "2027-09-19",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "90 分钟，无中场",
    "desc": "萨蒂乌工作室出品，戴利·兰吉编剧并执导，作为贝尔沃剧院 25A 独立制作计划的一部分在楼下剧场上演。官方暂未公布剧情，演出含暴力场面、强音效和全黑灯光。",
    "source": "https://belvoir.com.au/productions/a-handful-of-soil/",
    "booking": "https://my.belvoir.com.au/overview/15330",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-08-29",
        "18:45",
        "Preview"
      ],
      [
        "2027-08-31",
        "19:45",
        "Preview"
      ],
      [
        "2027-09-02",
        "19:45",
        "Preview"
      ],
      [
        "2027-09-04",
        "14:15",
        ""
      ],
      [
        "2027-09-04",
        "19:45",
        ""
      ],
      [
        "2027-09-05",
        "17:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Downstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/08/handfulsoilhero_Alec-Council-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "first-summer",
    "title": "FIRST SUMMER",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "belvoir",
    "company": "Belvoir 25A",
    "start": "2027-08-01",
    "end": "2027-08-22",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "90 分钟，无中场",
    "desc": "1906 年，昆士兰甘蔗田里，面临驱逐的阿拉尼与一名工人秘密相恋。三十年后，两个年轻人在同一块地里挖出一件东西，那段往事重现。",
    "source": "https://belvoir.com.au/productions/first-summer/",
    "booking": "https://my.belvoir.com.au/overview/15328",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-08-01",
        "18:45",
        "Preview"
      ],
      [
        "2027-08-03",
        "19:45",
        "Preview"
      ],
      [
        "2027-08-05",
        "19:45",
        "Preview"
      ],
      [
        "2027-08-07",
        "14:15",
        ""
      ],
      [
        "2027-08-07",
        "19:45",
        ""
      ],
      [
        "2027-08-08",
        "17:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Downstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/07/FIRSTSUMMER_BLACKWHITE_LANDSCAPE1_POSTER-scaled.jpeg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "the-party-there",
    "title": "THE PARTY THERE",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "belvoir",
    "company": "Belvoir 25A",
    "start": "2027-06-13",
    "end": "2027-07-03",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "90 分钟，无中场",
    "desc": "从加迪加尔人的土地到加沙，一组交织的短场景写下封锁中的恋人、警局外的抗议者和秘密舞会上通宵跳舞的年轻人。",
    "source": "https://belvoir.com.au/productions/the-party-there/",
    "booking": "https://my.belvoir.com.au/overview/15326",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-06-13",
        "18:45",
        "Preview"
      ],
      [
        "2027-06-15",
        "19:45",
        "Preview"
      ],
      [
        "2027-06-17",
        "19:45",
        "Preview"
      ],
      [
        "2027-06-19",
        "14:15",
        ""
      ],
      [
        "2027-06-19",
        "19:45",
        ""
      ],
      [
        "2027-06-20",
        "17:15",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Downstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/07/2-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "a-well-known-stranger",
    "title": "A WELL-KNOWN STRANGER",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "belvoir",
    "company": "Belvoir 25A",
    "start": "2027-05-16",
    "end": "2027-06-06",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "90 分钟，无中场",
    "desc": "在今天的悉尼，一个家庭的几代人都相信努力工作会换来更好的生活。当付出和机会不再对等，他们开始重新审视从父辈那里接过的责任。",
    "source": "https://belvoir.com.au/productions/a-well-known-stranger/",
    "booking": "https://my.belvoir.com.au/overview/15324",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-05-16",
        "17:15",
        "Preview"
      ],
      [
        "2027-05-18",
        "18:45",
        "Preview"
      ],
      [
        "2027-05-19",
        "18:45",
        "Preview"
      ],
      [
        "2027-05-21",
        "19:45",
        ""
      ],
      [
        "2027-05-22",
        "14:15",
        ""
      ],
      [
        "2027-05-22",
        "19:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Downstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/08/25aimageA.W.K.S-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
    "id": "getaway",
    "title": "GETAWAY",
    "genre": "话剧",
    "scale": "独立制作",
    "venue": "belvoir",
    "company": "Belvoir 25A",
    "start": "2027-04-11",
    "end": "2027-05-01",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票种、余票及购票条件请以官方页面为准。",
    "duration": "90 分钟，无中场",
    "desc": "阿里没被邀请参加好友艾米莉的婚前派对，却执意赶到新州乡间劝她悔婚。旧日同学的积怨接连爆发，周末聚会变得危险起来。",
    "source": "https://belvoir.com.au/productions/getaway/",
    "booking": "https://my.belvoir.com.au/overview/15322",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2027-04-11",
        "17:15",
        "Preview"
      ],
      [
        "2027-04-13",
        "18:45",
        "Preview"
      ],
      [
        "2027-04-14",
        "18:45",
        "Preview"
      ],
      [
        "2027-04-16",
        "19:45",
        ""
      ],
      [
        "2027-04-17",
        "14:15",
        ""
      ],
      [
        "2027-04-17",
        "19:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "Downstairs Theatre。仅列已核实的场次，特殊场次的购票条件和完整日历请查官网。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-12-27",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/07/Getaway-25A-Hero-scaled.jpg",
    "imageCredit": "官方宣传图 © Belvoir St Theatre",
    "calendarCoverage": "partial"
  },
  {
  "id": "ripple",
  "title": "RIPPLE",
  "genre": "话剧",
  "scale": "独立制作",
  "venue": "belvoir",
  "company": "BRING THE DOG PRODUCTIONS / Belvoir 25A",
  "start": "2027-02-14",
  "end": "2027-03-06",
  "price": 25,
  "priceText": "A$25–35 · 成人",
  "priceNote": "预演 A$20–30；票种、余票及费用以官方售票页为准。",
  "duration": "90 分钟，无中场",
  "desc": "以一连串双人场景串起二十年、九段关系和十个片段，探问过去的亲密关系如何影响当下，以及个人爱情如何与历史和命运相连。",
  "source": "https://belvoir.com.au/productions/ripple/",
  "booking": "https://my.belvoir.com.au/overview/15320",
  "bookingLabel": "官方场次与购票",
  "sessions": [
    [
      "2027-02-14",
      "17:15",
      "Preview"
    ],
    [
      "2027-02-16",
      "18:45",
      "Preview"
    ],
    [
      "2027-02-17",
      "18:45",
      "Preview"
    ],
    [
      "2027-02-19",
      "19:45",
      ""
    ],
    [
      "2027-02-20",
      "14:15",
      ""
    ],
    [
      "2027-02-20",
      "19:45",
      ""
    ]
  ],
  "sessionsComplete": false,
  "schedule": "已录入官网明确列出的 6 场公开演出；不含 2 月 18 日受邀开幕场。完整场次及余票请查看官方。",
  "access": "官方内容提示待公布；无障碍安排请向剧院确认。",
  "verifiedAt": "2026-11-26",
  "image": "https://belvoir.com.au/wp-content/uploads/2026/08/25A_27_03_Ripple_1897x1067-1.png",
  "imageCredit": "官方宣传图 © Belvoir St Theatre",
  "space": "Downstairs Theatre",
  "evidenceUrls": [
    "https://belvoir.com.au/productions/ripple/"
  ]
},
  {
    "id": "the-king-who-was-a-king",
    "title": "THE KING WHO WAS A KING",
    "genre": "话剧",
    "scale": "专业制作",
    "venue": "belvoir",
    "company": "",
    "start": "2026-11-01",
    "end": "2026-11-22",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "THE KING WHO WAS A KING 在Belvoir St Theatre上演，演期 2026-11-01 至 2026-11-22。本条目由官方节目单汇总，暂无官方剧情简介。",
    "source": "https://belvoir.com.au/productions/the-king-who-was-a-king/",
    "booking": "https://my.belvoir.com.au/15391/15392",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-11-01",
        "17:15",
        ""
      ],
      [
        "2026-11-03",
        "18:45",
        ""
      ],
      [
        "2026-11-04",
        "18:45",
        ""
      ],
      [
        "2026-11-06",
        "19:45",
        ""
      ],
      [
        "2026-11-07",
        "14:15",
        ""
      ],
      [
        "2026-11-07",
        "19:45",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 6 场（2026-11-01 至 2026-11-22）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://belvoir.com.au/wp-content/uploads/2026/08/TKWAK_HeroImage_Option1_v260803_1.2.1-1024x576.png",
    "imageCredit": "官方宣传图 © Belvoir St Theatre"
  },
  {
    "id": "nikos-oikonomopoulos-20-year-anniversary-tour",
    "title": "Nikos Oikonomopoulos - 20 Year Anniversary Tour",
    "genre": "音乐剧",
    "scale": "商业巡演",
    "venue": "lyric",
    "company": "",
    "start": "2026-10-31",
    "end": "2026-10-31",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "售票接口未返回票价，未作估算。",
    "duration": "",
    "desc": "Nikos Oikonomopoulos - 20 Year Anniversary Tour 在Sydney Lyric上演，演期 2026-10-31 至 2026-10-31。本条目由官方节目单汇总，暂无官方剧情简介。",
    "source": "https://www.sydneylyric.com.au/nikos-oikonomopoulos---20-year-anniversary-tour",
    "booking": "https://www.ticketmaster.com.au:443/nikos-oikonomopoulos-20-year-anniversary-tour-pyrmont-31-10-2026/event/13006521B33B63DE",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-31",
        "20:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 1 场（2026-10-31 至 2026-10-31）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-20",
    "image": "https://foundation-prod.imgix.net/shows/headers/2048-x-1364.png",
    "imageCredit": "官方宣传图 © Sydney Lyric"
  },
  {
    "id": "gypsy",
    "title": "Gypsy",
    "genre": "音乐剧",
    "scale": "社区剧团",
    "venue": "bryanbrown",
    "company": "Bankstown Theatre Company",
    "start": "2026-11-06",
    "end": "2026-11-15",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Bankstown Theatre Company 在 Bryan Brown Theatre 上演的社区制作。演期为 2026-11-06 至 2026-11-15；详情请查看官方页面。",
    "source": "https://www.bankstowntheatrecompany.com/auditions.html",
    "booking": "https://AUBANKSTOWNTC.sales.ticketsearch.com/sales/salesevent/166939",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-11-06",
        "19:30",
        ""
      ],
      [
        "2026-11-07",
        "13:30",
        ""
      ],
      [
        "2026-11-07",
        "19:30",
        ""
      ],
      [
        "2026-11-08",
        "13:30",
        ""
      ],
      [
        "2026-11-13",
        "19:30",
        ""
      ],
      [
        "2026-11-14",
        "13:30",
        ""
      ],
      [
        "2026-11-14",
        "19:30",
        ""
      ],
      [
        "2026-11-15",
        "13:30",
        ""
      ]
    ],
    "sessionsComplete": true,
    "schedule": "已公布 8 场（2026-11-06 至 2026-11-15）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "image": "https://www.bankstowntheatrecompany.com/uploads/1/3/2/1/13211956/btc-website-news-square-gypsy-1_orig.png",
    "imageCredit": "图片来源：Bankstown Theatre Company",
    "evidenceUrls": [
      "https://www.bankstowntheatrecompany.com/auditions.html"
    ]
  },
  {
    "id": "grease",
    "title": "Grease",
    "genre": "音乐剧",
    "scale": "社区剧团",
    "venue": "rockdaletownhall",
    "company": "Rockdale Musical Society",
    "start": "2026-11-06",
    "end": "2026-11-14",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Rockdale Musical Society 在 Rockdale Town Hall 上演的社区制作。演期为 2026-11-06 至 2026-11-14；详情请查看官方页面。",
    "source": "https://www.rockdalemusicalsociety.com/",
    "booking": "https://www.trybooking.com/events/landing/1586096",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-11-06",
        "19:30",
        ""
      ],
      [
        "2026-11-07",
        "13:30",
        ""
      ],
      [
        "2026-11-07",
        "19:30",
        ""
      ],
      [
        "2026-11-08",
        "13:30",
        ""
      ],
      [
        "2026-11-12",
        "19:30",
        ""
      ],
      [
        "2026-11-13",
        "19:30",
        ""
      ],
      [
        "2026-11-14",
        "13:30",
        ""
      ],
      [
        "2026-11-14",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": true,
    "schedule": "已公布 8 场（2026-11-06 至 2026-11-14）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "evidenceUrls": [
      "https://www.rockdalemusicalsociety.com/"
    ]
  },
  {
    "id": "trial-by-jury-the-savoyards",
    "title": "Trial by Jury & The Savoyards",
    "genre": "歌剧",
    "scale": "社区剧团",
    "venue": "smithauditorium",
    "company": "Gilbert & Sullivan Opera Sydney",
    "start": "2026-10-09",
    "end": "2026-10-11",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Gilbert & Sullivan Opera Sydney 在 Smith Auditorium (Shore) 上演的社区制作。演期为 2026-10-09 至 2026-10-11；详情请查看官方页面。",
    "source": "https://www.gsosydney.com.au/booking.html",
    "booking": "https://www.trybooking.com/events/landing/1545591",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-09",
        "19:30",
        ""
      ],
      [
        "2026-10-10",
        "13:30",
        ""
      ],
      [
        "2026-10-10",
        "19:30",
        ""
      ],
      [
        "2026-10-11",
        "13:30",
        ""
      ]
    ],
    "sessionsComplete": true,
    "schedule": "已公布 4 场（2026-10-09 至 2026-10-11）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "evidenceUrls": [
      "https://www.gsosydney.com.au/booking.html"
    ]
  },
  {
    "id": "catch-me-if-you-can",
    "title": "Catch Me If You Can",
    "genre": "音乐剧",
    "scale": "社区剧团",
    "venue": "petershamtownhall",
    "company": "Inner West Theatre Company",
    "start": "2026-10-16",
    "end": "2026-10-24",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Inner West Theatre Company 在 Petersham Town Hall 上演的社区制作。演期为 2026-10-16 至 2026-10-24；详情请查看官方页面。",
    "source": "https://www.innerwesttheatre.com.au/productions/catch-me-if-you-can-2026",
    "booking": "https://www.trybooking.com/DOECJ",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-17",
        "14:00",
        ""
      ],
      [
        "2026-10-17",
        "19:30",
        ""
      ]
    ],
    "sessionsComplete": false,
    "schedule": "已公布 2 场（2026-10-16 至 2026-10-24）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "image": "https://images.squarespace-cdn.com/content/v1/64a0f4ce1048530c118e7e15/af9971e9-0492-4b46-9fc3-6185720a0b48/iwtc-cmify-logo",
    "imageCredit": "图片来源：Inner West Theatre Company",
    "evidenceUrls": [
      "https://www.innerwesttheatre.com.au/productions/catch-me-if-you-can-2026"
    ]
  },
  {
    "id": "reefer-madness",
    "title": "Reefer Madness",
    "genre": "音乐剧",
    "scale": "社区剧团",
    "venue": "pioneer",
    "company": "Hornsby Musical Society",
    "start": "2026-11-13",
    "end": "2026-11-22",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Hornsby Musical Society 在 Pioneer Theatre 上演的社区制作。演期为 2026-11-13 至 2026-11-22；详情请查看官方页面。",
    "source": "https://hornsbymusicalsociety.com.au/reefer-madness-2026/",
    "booking": "https://hornsbymusicalsociety.com.au/reefer-madness-2026/",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "官方已公布演期 2026-11-13 至 2026-11-22；逐场时间尚未核实，请查看官方购票页面。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "image": "https://hornsbymusicalsociety.com.au/wp-content/uploads/2025/06/509358891_1315301680600951_3404021008410223181_n.jpg",
    "imageCredit": "图片来源：Hornsby Musical Society",
    "evidenceUrls": [
      "https://hornsbymusicalsociety.com.au/reefer-madness-2026/"
    ]
  },
  {
    "id": "the-audience",
    "title": "The Audience",
    "genre": "话剧",
    "scale": "社区剧团",
    "venue": "pavilioncastlehill",
    "company": "Castle Hill Players",
    "start": "2026-11-13",
    "end": "2026-12-05",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Castle Hill Players 在 Pavilion Theatre 上演的社区制作。演期为 2026-11-13 至 2026-12-05；详情请查看官方页面。",
    "source": "https://paviliontheatre.org.au/the-audience/",
    "booking": "https://CHP1.sales.ticketsearch.com/sales/salesevent/155595",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "官方已公布演期 2026-11-13 至 2026-12-05；逐场时间尚未核实，请查看官方购票页面。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "image": "https://paviliontheatre.org.au/wp-content/uploads/2025/08/Audience-Square-Showpage-1024x1024.jpg",
    "imageCredit": "图片来源：Castle Hill Players",
    "evidenceUrls": [
      "https://paviliontheatre.org.au/the-audience/"
    ]
  },
  {
    "id": "yerma",
    "title": "Yerma",
    "genre": "话剧",
    "scale": "社区剧团",
    "venue": "genesian",
    "company": "Genesian Theatre Company",
    "start": "2026-10-23",
    "end": "2026-11-14",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Genesian Theatre Company 在 Genesian Theatre 上演的社区制作。演期为 2026-10-23 至 2026-11-14；详情请查看官方页面。",
    "source": "https://genesiantheatre.com.au/events/yerma/",
    "booking": "https://genesian.sales.ticketsearch.com/sales/salesevent/156448",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "官方已公布演期 2026-10-23 至 2026-11-14；逐场时间尚未核实，请查看官方购票页面。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "image": "https://genesiantheatre.com.au/wp-content/uploads/8-scaled.png",
    "imageCredit": "图片来源：Genesian Theatre Company",
    "evidenceUrls": [
      "https://genesiantheatre.com.au/events/yerma/"
    ]
  },
  {
    "id": "don-t-dress-for-dinner",
    "title": "Don't Dress for Dinner",
    "genre": "话剧",
    "scale": "社区剧团",
    "venue": "clubryde",
    "company": "Hunters Hill Theatre",
    "start": "2026-11-13",
    "end": "2026-12-06",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Hunters Hill Theatre 在 Hunters Hill Theatre at Club Ryde 上演的社区制作。演期为 2026-11-13 至 2026-12-06；详情请查看官方页面。",
    "source": "https://www.huntershilltheatre.com.au/",
    "booking": "https://huntershill.sales.ticketsearch.com/sales/salesevent/155537",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "官方已公布演期 2026-11-13 至 2026-12-06；逐场时间尚未核实，请查看官方购票页面。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "image": "https://www.huntershilltheatre.com.au/uploads/1/3/1/4/131416027/don-t-dress-for-dinner-a6-postcard-vs4_orig.jpg",
    "imageCredit": "图片来源：Hunters Hill Theatre",
    "evidenceUrls": [
      "https://www.huntershilltheatre.com.au/"
    ]
  },
  {
    "id": "come-from-away",
    "title": "Come From Away",
    "genre": "音乐剧",
    "scale": "社区剧团",
    "venue": "latviantheatre",
    "company": "Strathfield Musical Society",
    "start": "2026-10-23",
    "end": "2026-10-31",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Strathfield Musical Society 在 Latvian Theatre 上演的社区制作。演期为 2026-10-23 至 2026-10-31；详情请查看官方页面。",
    "source": "https://strathfieldmusicalsociety.com.au",
    "booking": "https://strathfieldmusicalsociety.com.au/bookings/",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "官方已公布演期 2026-10-23 至 2026-10-31；逐场时间尚未核实，请查看官方购票页面。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "image": "https://strathfieldmusicalsociety.com.au/sms/wp-content/uploads/2026/06/come-from-away-70.webp",
    "imageCredit": "图片来源：Strathfield Musical Society",
    "evidenceUrls": [
      "https://strathfieldmusicalsociety.com.au"
    ]
  },
  {
    "id": "a-christmas-carol-a-ghost-story-of-christmas",
    "title": "A Christmas Carol – A Ghost Story of Christmas",
    "genre": "话剧",
    "scale": "社区剧团",
    "venue": "zenith",
    "company": "Pymble Players",
    "start": "2026-11-13",
    "end": "2026-11-22",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Pymble Players 在 Zenith Theatre 上演的社区制作。演期为 2026-11-13 至 2026-11-22；详情请查看官方页面。",
    "source": "https://pymbleplayers.com.au/a-christmas-carol",
    "booking": "https://pymbleplayers.com.au/tickets",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-11-13",
        "19:30",
        ""
      ],
      [
        "2026-11-14",
        "16:00",
        ""
      ],
      [
        "2026-11-15",
        "16:00",
        ""
      ],
      [
        "2026-11-19",
        "19:30",
        ""
      ],
      [
        "2026-11-20",
        "19:30",
        ""
      ],
      [
        "2026-11-21",
        "14:30",
        ""
      ],
      [
        "2026-11-21",
        "19:30",
        ""
      ],
      [
        "2026-11-22",
        "16:00",
        ""
      ]
    ],
    "sessionsComplete": true,
    "schedule": "已公布 8 场（2026-11-13 至 2026-11-22）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "image": "https://images.squarespace-cdn.com/content/v1/5de5cc60fbd78f1f1810f88a/859909ed-7cff-4430-b07b-a1f6bc9c93dd/A4+Poster+-+A+Christmas+Carol.jpg",
    "imageCredit": "图片来源：Pymble Players",
    "evidenceUrls": [
      "https://pymbleplayers.com.au/a-christmas-carol"
    ]
  },
  {
    "id": "rhinestone-rex-miss-monica",
    "title": "Rhinestone Rex & Miss Monica",
    "genre": "话剧",
    "scale": "社区剧团",
    "venue": "northnarrabeen",
    "company": "Elanora Players",
    "start": "2026-10-02",
    "end": "2026-10-10",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Elanora Players 在 North Narrabeen Community Centre 上演的社区制作。演期为 2026-10-02 至 2026-10-10；详情请查看官方页面。",
    "source": "https://elanoraplayers.com.au/",
    "booking": "https://www.ticketebo.com.au/elanora-players-inc",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-02",
        "19:30",
        ""
      ],
      [
        "2026-10-03",
        "15:00",
        ""
      ],
      [
        "2026-10-03",
        "19:30",
        ""
      ],
      [
        "2026-10-04",
        "11:00",
        ""
      ],
      [
        "2026-10-04",
        "15:00",
        ""
      ],
      [
        "2026-10-09",
        "19:30",
        ""
      ],
      [
        "2026-10-10",
        "15:00",
        ""
      ]
    ],
    "sessionsComplete": true,
    "schedule": "已公布 7 场（2026-10-02 至 2026-10-10）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "evidenceUrls": [
      "https://elanoraplayers.com.au/"
    ]
  },
  {
    "id": "take-a-bow-70th-anniversary-concert",
    "title": "Take A Bow – 70th Anniversary Concert",
    "genre": "卡巴莱",
    "scale": "社区剧团",
    "venue": "thecube",
    "company": "Campbelltown Theatre Group",
    "start": "2026-11-01",
    "end": "2026-11-01",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Campbelltown Theatre Group 在 The CUBE 上演的社区制作。演期为 2026-11-01 至 2026-11-01；详情请查看官方页面。",
    "source": "https://www.ctgi.org.au/take-a-bow",
    "booking": "https://cathclub.sales.ticketsearch.com/sales/salesevent/169004",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-11-01",
        "14:00",
        ""
      ]
    ],
    "sessionsComplete": true,
    "schedule": "已公布 1 场（2026-11-01 至 2026-11-01）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "image": "https://static.wixstatic.com/media/94d264_ff74cbc801fb4f7eaa65dd1598347456~mv2.png/v1/fill/w_400,h_266,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/70th%20Anniversary_hero.png",
    "imageCredit": "图片来源：Campbelltown Theatre Group",
    "evidenceUrls": [
      "https://www.ctgi.org.au/take-a-bow"
    ]
  },
  {
    "id": "steel-magnolias",
    "title": "Steel Magnolias",
    "genre": "话剧",
    "scale": "社区剧团",
    "venue": "guild",
    "company": "The Guild Theatre",
    "start": "2026-11-06",
    "end": "2026-11-28",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "The Guild Theatre 在 The Guild Theatre 上演的社区制作。演期为 2026-11-06 至 2026-11-28；详情请查看官方页面。",
    "source": "https://www.guildtheatre.com.au/2026-season/steel-magnolias/",
    "booking": "https://www.guildtheatre.com.au/2026-season/steel-magnolias/",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "官方已公布演期 2026-11-06 至 2026-11-28；逐场时间尚未核实，请查看官方购票页面。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "image": "https://www.guildtheatre.com.au/site/wp-content/uploads/2025/12/Magnolias.jpg",
    "imageCredit": "图片来源：The Guild Theatre",
    "evidenceUrls": [
      "https://www.guildtheatre.com.au/2026-season/steel-magnolias/"
    ]
  },
  {
    "id": "arsenic-and-old-lace",
    "title": "Arsenic and Old Lace",
    "genre": "话剧",
    "scale": "社区剧团",
    "venue": "chester",
    "company": "Theatre on Chester",
    "start": "2026-11-06",
    "end": "2026-11-28",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Theatre on Chester 在 Theatre on Chester 上演的社区制作。演期为 2026-11-06 至 2026-11-28；详情请查看官方页面。",
    "source": "https://www.theatreonchester.com.au/post/arsenic-and-old-lace",
    "booking": "https://www.ticketor.com/theatreonchester/arsenic",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "官方已公布演期 2026-11-06 至 2026-11-28；逐场时间尚未核实，请查看官方购票页面。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "image": "https://static.wixstatic.com/media/12ee53_03c10ffca3b146a1bd5c0afd4045ed2e~mv2.jpg/v1/fill/w_305,h_305,fp_0.50_0.50,q_90,enc_avif,quality_auto/12ee53_03c10ffca3b146a1bd5c0afd4045ed2e~mv2.webp",
    "imageCredit": "图片来源：Theatre on Chester",
    "evidenceUrls": [
      "https://www.theatreonchester.com.au/post/arsenic-and-old-lace"
    ]
  },
  {
    "id": "the-wizard-of-oz",
    "title": "The Wizard of Oz",
    "genre": "音乐剧",
    "scale": "社区剧团",
    "venue": "engadine",
    "company": "Engadine Musical Society",
    "start": "2026-10-16",
    "end": "2026-10-25",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Engadine Musical Society 在 Engadine Community Centre 上演的社区制作。演期为 2026-10-16 至 2026-10-25；详情请查看官方页面。",
    "source": "https://www.engadinemusicalsociety.com.au/2026-the-wizard-of-oz.html",
    "booking": "https://www.engadinemusicalsociety.com.au/2026-the-wizard-of-oz.html",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-10-16",
        "19:30",
        ""
      ],
      [
        "2026-10-17",
        "13:30",
        ""
      ],
      [
        "2026-10-17",
        "19:30",
        ""
      ],
      [
        "2026-10-18",
        "13:30",
        ""
      ],
      [
        "2026-10-20",
        "19:30",
        ""
      ],
      [
        "2026-10-23",
        "19:30",
        ""
      ],
      [
        "2026-10-24",
        "13:30",
        ""
      ],
      [
        "2026-10-24",
        "19:30",
        ""
      ],
      [
        "2026-10-25",
        "13:30",
        ""
      ]
    ],
    "sessionsComplete": true,
    "schedule": "已公布 9 场（2026-10-16 至 2026-10-25）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "evidenceUrls": [
      "https://www.engadinemusicalsociety.com.au/2026-the-wizard-of-oz.html"
    ]
  },
  {
    "id": "faust",
    "title": "Faust",
    "genre": "歌剧",
    "scale": "社区剧团",
    "venue": "rockdaletownhall",
    "company": "Rockdale Opera Company",
    "start": "2026-12-05",
    "end": "2026-12-13",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Rockdale Opera Company 在 Rockdale Town Hall 上演的社区制作。演期为 2026-12-05 至 2026-12-13；详情请查看官方页面。",
    "source": "https://www.rockdaleopera.com.au/",
    "booking": "https://www.rockdaleopera.com.au/",
    "bookingLabel": "官方场次与购票",
    "sessions": [
      [
        "2026-12-05",
        "19:30",
        ""
      ],
      [
        "2026-12-06",
        "14:00",
        ""
      ],
      [
        "2026-12-12",
        "19:30",
        ""
      ],
      [
        "2026-12-13",
        "14:00",
        ""
      ]
    ],
    "sessionsComplete": true,
    "schedule": "已公布 4 场（2026-12-05 至 2026-12-13）。具体日期与时间见下方日历；不保证为全季总数。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "evidenceUrls": [
      "https://www.rockdaleopera.com.au/"
    ]
  },
  {
  "id": "rapunzel",
  "title": "Rapunzel",
  "genre": "亲子剧",
  "scale": "社区剧团",
  "venue": "beecroft",
  "company": "Beacon Musical Society",
  "start": "2026-11-14",
  "end": "2026-11-28",
  "price": null,
  "priceText": "票价见官方售票页",
  "priceNote": "票价请以官方售票页为准，本站未作估算。",
  "duration": "",
  "desc": "被困高塔的长发公主与她的变色龙伙伴，遇上了想揭开“空塔”秘密的播客主持人 Flynn。两人试图逃离女巫、找到公主的亲生父母；熟悉的童话在歌曲改编、笑料和观众互动中变成一出家庭哑剧。",
  "source": "https://beams.org.au/",
  "booking": "https://AUEASTWUCMS.sales.ticketsearch.com/sales?ev=169781&ismenuhide=true",
  "bookingLabel": "前往官方售票",
  "sessions": [
    [
      "2026-11-14",
      "11:00",
      ""
    ],
    [
      "2026-11-14",
      "14:30",
      ""
    ],
    [
      "2026-11-20",
      "19:30",
      ""
    ],
    [
      "2026-11-21",
      "11:00",
      ""
    ],
    [
      "2026-11-21",
      "14:30",
      ""
    ],
    [
      "2026-11-21",
      "19:30",
      ""
    ],
    [
      "2026-11-27",
      "19:30",
      ""
    ],
    [
      "2026-11-28",
      "11:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "schedule": "官网明确公布 8 场演出，已开放购票；日期与时间见下方。",
  "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
  "verifiedAt": "2026-11-26",
  "evidenceUrls": [
    "https://beams.org.au/",
    "https://communitytheatre.com.au/whats-on/rapunzel/"
  ]
},
  {
    "id": "xanadu-jr",
    "title": "Xanadu JR.",
    "genre": "音乐剧",
    "scale": "社区剧团",
    "venue": "potterylane",
    "company": "Lane Cove Theatre Company",
    "start": "2026-11-13",
    "end": "2026-11-29",
    "price": null,
    "priceText": "票价见官方售票页",
    "priceNote": "票价请以官方售票页为准，本站未作估算。",
    "duration": "",
    "desc": "Lane Cove Theatre Company 在 Pottery Lane Performance Space 上演的社区制作。演期为 2026-11-13 至 2026-11-29；详情请查看官方页面。",
    "source": "https://lanecovetheatrecompany.com.au/",
    "booking": "https://www.trybooking.com/au/event/1508649",
    "bookingLabel": "官方场次与购票",
    "sessions": [],
    "sessionsComplete": false,
    "schedule": "官方已公布演期 2026-11-13 至 2026-11-29；逐场时间尚未核实，请查看官方购票页面。",
    "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
    "verifiedAt": "2026-09-25",
    "evidenceUrls": [
      "https://lanecovetheatrecompany.com.au/",
      "https://www.trybooking.com/au/event/1508649"
    ]
  },
  {
  "id": "hay-fever",
  "title": "Hay Fever",
  "genre": "话剧",
  "scale": "社区剧团",
  "venue": "artscronulla",
  "company": "Arts Theatre Cronulla",
  "start": "2026-10-23",
  "end": "2026-11-28",
  "price": 33,
  "priceText": "A$33–36 · 一般票",
  "priceNote": "制作方列示周三及周日 A$33，周五及周六 A$36；官方售票页当前显示已售罄。",
  "duration": "",
  "desc": "Bliss 一家各自邀请客人到乡间度周末，却把来访者卷进一场情感闹剧。暗中的调情、错配的关系和突如其来的揭露，让宾客在这个毫无顾忌的家庭面前手足无措。",
  "source": "https://www.artstheatrecronulla.com.au/2026season",
  "booking": "https://www.trybooking.com/DHMCO",
  "bookingLabel": "官方售票（已售罄）",
  "sessions": [
    [
      "2026-10-25",
      "14:00",
      ""
    ],
    [
      "2026-11-01",
      "14:00",
      ""
    ],
    [
      "2026-11-15",
      "14:00",
      ""
    ],
    [
      "2026-11-22",
      "14:00",
      ""
    ],
    [
      "2026-11-28",
      "20:00",
      "Sold out"
    ]
  ],
  "sessionsComplete": false,
  "schedule": "官方售票页显示已售罄。已核实的部分场次见下方，末场为 11 月 28 日 20:00；未从每周时间表推算其他场次。",
  "access": "无障碍座位、迟到入场与观演提示请以官方售票页为准。",
  "verifiedAt": "2026-11-26",
  "evidenceUrls": [
    "https://www.artstheatrecronulla.com.au/2026season"
  ]
},
{
  "id": "dixon-and-daughters-oldfitz",
  "title": "Dixon & Daughters",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "Tiny Dog Productions",
  "start": "2026-09-18",
  "end": "2026-10-03",
  "price": 34.5,
  "priceText": "A$34.5 起 · 官网票价",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 90 分钟",
  "desc": "玛丽出狱后回到女儿们身边，家人必须面对旧日创伤与彼此的选择。",
  "source": "https://www.oldfitztheatre.com.au/dixon-and-daughters",
  "booking": "https://www.oldfitztheatre.com.au/dixon-and-daughters",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [],
  "sessionsComplete": false,
  "schedule": "官网已公布演期；逐场时间请到官方购票页查看。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://www.oldfitztheatre.com.au/dixon-and-daughters"
  ]
},
{
  "id": "catch-as-catch-can-oldfitz",
  "title": "Catch As Catch Can",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "Empress Theatre",
  "start": "2026-10-09",
  "end": "2026-10-31",
  "price": 34.5,
  "priceText": "A$34.5 起 · 官网票价",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 105 分钟",
  "desc": "两户相识多年的家庭因一名儿子的归来，重新面对亲情、身份与彼此的关系。",
  "source": "https://www.oldfitztheatre.com.au/catch-as-catch-can",
  "booking": "https://www.oldfitztheatre.com.au/catch-as-catch-can",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [],
  "sessionsComplete": false,
  "schedule": "官网已公布演期；逐场时间请到官方购票页查看。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://www.oldfitztheatre.com.au/catch-as-catch-can"
  ]
},
{
  "id": "dick-swingin-oldfitz",
  "title": "Dick Swingin'",
  "venue": "oldfitz",
  "genre": "卡巴莱",
  "scale": "独立制作",
  "company": "Legit Theatre Co.",
  "start": "2026-10-13",
  "end": "2026-10-18",
  "price": 24.5,
  "priceText": "A$24.5 起 · 官网票价",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 50 分钟",
  "desc": "一名歌舞表演者以爵士与杂耍演绎多个角色，探寻乡镇成长经历、男性气质与自我表达。",
  "source": "https://www.oldfitztheatre.com.au/dick-swingin",
  "booking": "https://www.oldfitztheatre.com.au/dick-swingin",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [],
  "sessionsComplete": false,
  "schedule": "官网已公布演期；逐场时间请到官方购票页查看。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://www.oldfitztheatre.com.au/dick-swingin"
  ]
},
{
  "id": "scenes-from-a-friendship-oldfitz",
  "title": "Scenes From A Friendship",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "Outhouse Theatre Co",
  "start": "2026-11-06",
  "end": "2026-11-28",
  "price": 56,
  "priceText": "A$56–86 · 常规成人票／动态定价",
  "priceNote": "官网另列优惠票 A$39.50–66，须符合资格；票价随需求调整，实际费用与余票以官方结账页为准。",
  "duration": "约 95 分钟，无中场",
  "desc": "Jess 与 Billy 在 1987 年相识，很快成为无话不谈的挚友。此后四十年，爱情、失去、家庭与生活变化不断考验两人的关系。Jane Upton 的话剧追随这段长久的非浪漫亲密关系，讲述见证彼此人生的人如何帮助我们记住和重新认识自己。",
  "source": "https://www.oldfitztheatre.com.au/scenes-from-a-friendship",
  "booking": "https://www.oldfitztheatre.com.au/scenes-from-a-friendship",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [
    [
      "2026-11-26",
      "19:00",
      ""
    ],
    [
      "2026-11-27",
      "19:00",
      ""
    ],
    [
      "2026-11-28",
      "14:00",
      ""
    ],
    [
      "2026-11-28",
      "19:00",
      ""
    ]
  ],
  "sessionsComplete": false,
  "schedule": "官方已延长至 2026-11-28；今日公开票务确认：2026-11-26 19:00；2026-11-27 19:00；2026-11-28 14:00；2026-11-28 19:00。这里只列本次核实的未来场次，不代表全季总数。",
  "access": "建议 18 岁以上；含成人主题与粗俗语言。无障碍安排请查官网。",
  "verifiedAt": "2026-11-26",
  "evidenceUrls": [
    "https://www.oldfitztheatre.com.au/scenes-from-a-friendship"
  ],
  "image": "https://system.spektrix.com/oldfitztheatre/files/7f2b3515-f8bc-4137-98b9-ca9f94b8c6f7.jpg",
  "imageCredit": "官方宣传图 © Old Fitz Theatre / 制作方"
},
{
  "id": "a-number-oldfitz",
  "title": "A Number",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "Lil Tacker Productions",
  "start": "2026-11-10",
  "end": "2026-11-15",
  "price": 24.5,
  "priceText": "A$24.5 起 · 官网票价",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 60 分钟",
  "desc": "布鲁克发现自己并非父亲创造的唯一克隆人，由此追问身份、亲情与失去的代价。",
  "source": "https://www.oldfitztheatre.com.au/a-number",
  "booking": "https://www.oldfitztheatre.com.au/a-number",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [],
  "sessionsComplete": false,
  "schedule": "官网已公布演期；逐场时间请到官方购票页查看。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://www.oldfitztheatre.com.au/a-number"
  ]
},
{
  "id": "comet-boombox-oldfitz",
  "title": "Comet Boombox",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "Witches of Waterloo Productions",
  "start": "2026-11-17",
  "end": "2026-11-27",
  "price": 29.5,
  "priceText": "A$29.50 · 普通票",
  "priceNote": "官网另列预演 A$24.50；本次未来场次按普通票价展示，实际费用与余票以官方结账页为准。",
  "duration": "约 65 分钟，无中场",
  "desc": "少女网红 Retro 与从小陪伴她的机器人 Comet 共同主持人机关系播客，一次隐秘的背叛却引爆公开丑闻。在人类与人工智能对立加深时，两位朋友必须面对友谊中的控制与依赖：如果一方决定另一方如何成长，彼此还能平等相处吗？",
  "source": "https://www.oldfitztheatre.com.au/comet-boombox",
  "booking": "https://www.oldfitztheatre.com.au/comet-boombox",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [
    [
      "2026-11-26",
      "21:00",
      ""
    ],
    [
      "2026-11-27",
      "21:00",
      ""
    ]
  ],
  "sessionsComplete": false,
  "schedule": "官方已延长至 2026-11-27；今日公开票务确认：2026-11-26 21:00；2026-11-27 21:00。这里只列本次核实的未来场次，不代表全季总数。",
  "access": "含粗俗语言、成人主题与性暗示；会提及观众，但不要求观众参与。无障碍安排请查官网。",
  "verifiedAt": "2026-11-26",
  "evidenceUrls": [
    "https://www.oldfitztheatre.com.au/comet-boombox"
  ],
  "image": "https://system.spektrix.com/oldfitztheatre/files/b1afc216-7d9b-4806-b094-715109ea2cb7.jpg",
  "imageCredit": "官方宣传图 © Old Fitz Theatre / 制作方"
},
{
  "id": "all-the-more-reason-oldfitz",
  "title": "All The More Reason",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "New Ghosts Theatre Company",
  "start": "2026-12-04",
  "end": "2026-12-20",
  "price": 34.5,
  "priceText": "A$34.5 起 · 官网票价",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 100 分钟",
  "desc": "四位朋友每隔六年在圣诞节前重逢，十八年间不断重新认识爱情、友谊与自己。",
  "source": "https://www.oldfitztheatre.com.au/all-the-more-reason",
  "booking": "https://www.oldfitztheatre.com.au/all-the-more-reason",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [],
  "sessionsComplete": false,
  "schedule": "官网已公布演期；逐场时间请到官方购票页查看。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://www.oldfitztheatre.com.au/all-the-more-reason"
  ]
},
{
  "id": "infinite-scroll-oldfitz",
  "title": "Infinite Scroll",
  "venue": "oldfitz",
  "genre": "喜剧",
  "scale": "独立制作",
  "company": "Percolator Productions",
  "start": "2026-12-08",
  "end": "2026-12-13",
  "price": 24.5,
  "priceText": "A$24.5 起 · 官网票价",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 50 分钟",
  "desc": "六名演员以短剧与荒诞角色呈现社交媒体带来的快乐、焦虑和注意力争夺。",
  "source": "https://www.oldfitztheatre.com.au/infinite-scroll",
  "booking": "https://www.oldfitztheatre.com.au/infinite-scroll",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [],
  "sessionsComplete": false,
  "schedule": "官网已公布演期；逐场时间请到官方购票页查看。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://www.oldfitztheatre.com.au/infinite-scroll"
  ]
},
{
  "id": "green-scenes-oldfitz",
  "title": "Green Scenes",
  "venue": "oldfitz",
  "genre": "其他",
  "scale": "独立制作",
  "company": "Blinking Light",
  "start": "2026-10-18",
  "end": "2026-10-18",
  "price": null,
  "priceText": "票价以官网为准",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 90 分钟",
  "desc": "一场以气候行动为主题的戏剧片段、歌曲和诗歌下午场。",
  "source": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=4801",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=4801",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [
    [
      "2026-10-18",
      "13:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "schedule": "已录入官网明确公布的单场时间；购票及变更请核对官方。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=4801"
  ]
},
{
  "id": "pornography-of-someone-you-know-oldfitz",
  "title": "pornography of someone you know by Charlie Murphy",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "",
  "start": "2026-11-13",
  "end": "2026-11-13",
  "price": null,
  "priceText": "票价以官网为准",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 90 分钟",
  "desc": "查理·墨菲剧作的公开朗读：一名跨性别女性与前真人秀明星之间的关系，牵出欲望、羞耻与现实生活的冲突。",
  "source": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=4201",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=4201",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [
    [
      "2026-11-13",
      "13:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "schedule": "已录入官网明确公布的单场时间；购票及变更请核对官方。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=4201"
  ]
},
{
  "id": "prey-reading-oldfitz",
  "title": "Prey by David Cole",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "",
  "start": "2026-09-30",
  "end": "2026-09-30",
  "price": null,
  "priceText": "票价以官网为准",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 60 分钟",
  "desc": "大卫·科尔剧作的公开朗读：两姐妹继承偏远农场，也卷入围绕父亲之死的谜团。",
  "source": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=4001",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=4001",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [
    [
      "2026-09-30",
      "13:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "schedule": "已录入官网明确公布的单场时间；购票及变更请核对官方。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=4001"
  ]
},
{
  "id": "way-back-now-reading-oldfitz",
  "title": "Way Back Now by Taylor Venter",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "",
  "start": "2026-10-15",
  "end": "2026-10-15",
  "price": null,
  "priceText": "票价以官网为准",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 75 分钟",
  "desc": "泰勒·文特尔剧作的公开朗读：一位芭蕾舞者在关键试镜前搬入合租公寓，逐渐发现室友的支持变成操控。",
  "source": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=4601",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=4601",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [
    [
      "2026-10-15",
      "13:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "schedule": "已录入官网明确公布的单场时间；购票及变更请核对官方。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=4601"
  ]
},
{
  "id": "arranged-reading-oldfitz",
  "title": "Arranged by Shekhar Raychaudhury",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "",
  "start": "2026-10-28",
  "end": "2026-10-28",
  "price": null,
  "priceText": "票价以官网为准",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 90 分钟",
  "desc": "一场由 Shekhar Raychaudhury 创作的公开剧本朗读。",
  "source": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=5001",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=5001",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [
    [
      "2026-10-28",
      "13:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "schedule": "已录入官网明确公布的单场时间；购票及变更请核对官方。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=5001"
  ]
},
{
  "id": "gentlemen-prefer-mestizas-reading-oldfitz",
  "title": "Gentlemen Prefer Mestizas by Dominique Purdue",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "",
  "start": "2026-10-29",
  "end": "2026-10-29",
  "price": null,
  "priceText": "票价以官网为准",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 60 分钟",
  "desc": "一场由 Dominique Purdue 创作的公开剧本朗读。",
  "source": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=6001",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=6001",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [
    [
      "2026-10-29",
      "13:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "schedule": "已录入官网明确公布的单场时间；购票及变更请核对官方。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=6001"
  ]
},
{
  "id": "jean-paul-sartre-have-my-babies-reading-oldfitz",
  "title": "Jean-Paul Sartre, Have My Babies by Taylor Fernandez",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "",
  "start": "2026-10-30",
  "end": "2026-10-30",
  "price": null,
  "priceText": "票价以官网为准",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 90 分钟",
  "desc": "一场由 Taylor Fernandez 创作的公开剧本朗读。",
  "source": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=5801",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=5801",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [
    [
      "2026-10-30",
      "13:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "schedule": "已录入官网明确公布的单场时间；购票及变更请核对官方。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=5801"
  ]
},
{
  "id": "power-lines-reading-oldfitz",
  "title": "Power Lines by Jared Stephenson",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "",
  "start": "2026-11-20",
  "end": "2026-11-20",
  "price": null,
  "priceText": "票价以官网为准",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 90 分钟",
  "desc": "一场由 Jared Stephenson 创作的公开剧本朗读。",
  "source": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=5201",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=5201",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [
    [
      "2026-11-20",
      "13:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "schedule": "已录入官网明确公布的单场时间；购票及变更请核对官方。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=5201"
  ]
},
{
  "id": "worn-reading-oldfitz",
  "title": "Worn by Lana Morgan",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "",
  "start": "2026-10-27",
  "end": "2026-10-27",
  "price": null,
  "priceText": "票价以官网为准",
  "priceNote": "实际票价、优惠及手续费以官方购票页为准。",
  "duration": "约 90 分钟",
  "desc": "一场由 Lana Morgan 创作的公开剧本朗读。",
  "source": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=5401",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=5401",
  "bookingLabel": "查看官网场次与购票",
  "sessions": [
    [
      "2026-10-27",
      "13:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "schedule": "已录入官网明确公布的单场时间；购票及变更请核对官方。",
  "access": "无障碍及观演提示请以官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=5401"
  ]
},
{
  "id": "wankernomics-show-v4-1-state",
  "title": "Wankernomics: Show_v4.1_Final_USETHIS",
  "venue": "state",
  "genre": "喜剧",
  "scale": "商业巡演",
  "company": "Wankernomics",
  "start": "2026-12-09",
  "end": "2026-12-09",
  "price": null,
  "priceText": "票价以官网为准",
  "priceNote": "具体票价及手续费以官方购票页为准。",
  "duration": "",
  "desc": "Wankernomics 带来一晚职场主题喜剧，用荒诞笑料调侃办公室文化与工作语言。",
  "source": "https://www.statetheatre.com.au/show-calendar/wankernomics/",
  "booking": "https://www.statetheatre.com.au/show-calendar/wankernomics/",
  "bookingLabel": "查看官方场次与购票",
  "sessions": [
    [
      "2026-12-09",
      "19:00",
      ""
    ]
  ],
  "sessionsComplete": true,
  "schedule": "2026 年 12 月 9 日 19:00，单晚演出；变更以官方为准。",
  "access": "无障碍与入场信息请以 State Theatre 官网为准。",
  "verifiedAt": "2026-09-29",
  "evidenceUrls": [
    "https://www.statetheatre.com.au/show-calendar/wankernomics/",
    "https://www.ticketmaster.com.au/wankernomics-showv41finalusethis-sydney-09-12-2026/event/130064C18F131DE8"
  ]
}
];
// Short-notice Hayes events verified against the producer's own event pages.
// The 2027 season launch page contradicts itself on year and time, so its
// existing listing is held for date review rather than shown as a 2027 show.
const hayesSeasonTalk=SHOWS.find(s=>s.id==='2027-in-conversation');
if(hayesSeasonTalk){
  Object.assign(hayesSeasonTalk,{start:'2026-09-29',end:'2026-09-29',genre:'其他',price:0,
    priceText:'免费；需在官网预约',priceNote:'官网同一页面对年份及开始时间有矛盾，请在主办方页面确认。',
    desc:'Hayes 的 2027 演出季分享会：艺术总监与创作人员介绍来年作品，并穿插现场表演。',
    booking:hayesSeasonTalk.source,bookingLabel:'核对官网日期并预约',sessions:[],sessionsComplete:false,
    schedule:'官网标题写 2027 年 9 月 29 日，但同页详情写 2026 年 9 月 29 日，开始时间也有差异；暂不提供确定场次时间。',
    dateNeedsReview:true,dateNote:'官网同页的年份和开演时间互相矛盾；2026 年 9 月 29 日与页面所写星期二一致。',verifiedAt:'2026-09-28'});
}
SHOWS.push(
  {id:'hayes-dolly-evening-2026',title:'An Evening With: The Music of Dolly Parton',genre:'卡巴莱',scale:'专业制作',venue:'hayes',company:'Hayes Theatre Co',start:'2026-10-19',end:'2026-10-19',price:280,priceText:'$280 · 全价',priceNote:'官网标明票价含 $160 捐款；具体税务处理及费用以官方页面为准。',duration:'约 140 分钟',desc:'Hayes 艺术家 Brittanie Shipway 与 Nick Gentile 联同嘉宾，以一晚现场演出致敬 Dolly Parton 的歌曲与创作。这是支持 Hayes Theatre Co 的筹款活动。',source:'https://hayestheatre.com.au/event/an-evening-with-the-music-of-dolly-parton/',booking:'https://boxoffice.hayestheatre.com.au/tiny/an-evening-with-dolly',bookingLabel:'官网购票',sessions:[['2026-10-19','19:30','']],sessionsComplete:true,schedule:'仅一晚：2026 年 10 月 19 日 19:30 开演；18:30 起有迎宾酒会。',access:'无障碍与入场安排请以主办方官网为准。',verifiedAt:'2026-09-28'},
  {id:'hayes-home-grown-october-2026',title:'Home Grown: From Little Things',genre:'卡巴莱',scale:'独立制作',venue:'hayes',company:'Hayes Theatre Co / Hedger and Nicholson',start:'2026-10-26',end:'2026-10-26',price:45,priceText:'$45 · 全价',priceNote:'官网另列 35 岁以下 $39；资格与手续费以官网为准。',duration:'约 120 分钟（含中场休息）',desc:'澳洲音乐剧创作者在一晚音乐会中呈现围绕气候与未来创作的歌曲，以纪念国际气候行动日。',source:'https://hayestheatre.com.au/event/home-grown-october-2026/',booking:'https://hayestheatre.com.au/event/home-grown-october-2026/',bookingLabel:'官网演出／购票',sessions:[['2026-10-26','19:30','']],sessionsComplete:true,schedule:'仅一晚：2026 年 10 月 26 日 19:30。',access:'官网建议 16 岁以上观看，含粗俗语言；无障碍安排以主办方为准。',verifiedAt:'2026-09-28'}
);
const SOURCES = [
  {
    "name": "Hayes Theatre Co",
    "url": "https://hayestheatre.com.au/",
    "group": "主要场馆与剧团",
    "note": "已收录四部；The Rink 售票日历已核对为 7 场，最后一场 10 月 4 日。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Sydney Opera House",
    "url": "https://www.sydneyoperahouse.com/whats-on",
    "group": "主要场馆与剧团",
    "note": "多厅、多类型节目；必须保留具体厅名。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Sydney Theatre Company",
    "url": "https://www.sydneytheatre.com.au/",
    "group": "主要场馆与剧团",
    "note": "按制作与实际场馆匹配，涵盖 Wharf、Roslyn Packer 等。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Belvoir",
    "url": "https://belvoir.com.au/",
    "group": "主要场馆与剧团",
    "note": "已收录主舞台及 25A 制作；区分 Upstairs、Downstairs 与受邀场。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Griffin Theatre Company",
    "url": "https://griffintheatre.com.au/current-season/",
    "group": "主要场馆与剧团",
    "note": "已收录 Wake in Fright 的 2026 年 12 月 Carriageworks 演期。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Ensemble Theatre",
    "url": "https://www.ensemble.com.au/",
    "group": "主要场馆与剧团",
    "note": "话剧、逐场演出时间、优惠和无障碍场次。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Sydney Lyric",
    "url": "https://www.sydneylyric.com.au/whats-on",
    "group": "主要场馆与剧团",
    "note": "商业音乐剧与巡演的场馆节目入口。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Capitol Theatre",
    "url": "https://www.capitoltheatre.com.au/",
    "group": "主要场馆与剧团",
    "note": "主流音乐剧与舞蹈节目；注意同名芭蕾的不同制作。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Theatre Royal Sydney",
    "url": "https://theatreroyalsydney.com/",
    "group": "主要场馆与剧团",
    "note": "SIX、Fiddler 与 Private Lives 已收录；Shawshank 结束日期仍需复核。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Seymour Centre",
    "url": "https://www.seymourcentre.com/",
    "group": "主要场馆与剧团",
    "note": "官方节目入口；筛除非演出的活动。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Carriageworks",
    "url": "https://carriageworks.com.au/",
    "group": "主要场馆与剧团",
    "note": "已核对场馆地址；Wake in Fright 实际演于 Bay 20。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Bell Shakespeare",
    "url": "https://www.bellshakespeare.com.au/",
    "group": "主要场馆与剧团",
    "note": "剧团与巡演信息；不要用公司地址替代演出地。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Riverside Theatres",
    "url": "https://riversideparramatta.com.au/",
    "group": "主要场馆与剧团",
    "note": "Parramatta；改造期间逐条核对演出场地。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "The Concourse",
    "url": "https://www.theconcourse.com.au/",
    "group": "主要场馆与剧团",
    "note": "Chatswood；专业及社区制作的交叉来源。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Glen Street Theatre",
    "url": "https://glenstreet.com.au/",
    "group": "主要场馆与剧团",
    "note": "Northern Beaches；话剧、舞蹈与亲子演出。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "The Joan",
    "url": "https://www.thejoan.com.au/",
    "group": "主要场馆与剧团",
    "note": "Penrith 节目来源，拓展西悉尼覆盖。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Liverpool Powerhouse（原 Casula Powerhouse）",
    "url": "https://www.liverpoolpowerhouse.com.au/",
    "group": "主要场馆与剧团",
    "note": "旧 Casula 网址已跳转；使用当前官方入口。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Bondi Pavilion",
    "url": "https://www.bondipavilion.com.au/discover/creative_spaces/theatre",
    "group": "主要场馆与剧团",
    "note": "东区剧场；含戏剧、舞蹈等节目。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Opera Australia",
    "url": "https://opera.org.au/whats-on/",
    "group": "舞蹈与歌剧",
    "note": "歌剧及音乐剧，按城市和当地演期拆分。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "The Australian Ballet",
    "url": "https://australianballet.com.au/whats-on?loc=sydney",
    "group": "舞蹈与歌剧",
    "note": "Sydney 筛选页；排除其他城市和课程。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Sydney Dance Company",
    "url": "https://www.sydneydancecompany.com/",
    "group": "舞蹈与歌剧",
    "note": "舞蹈节目、巡演；排除常规舞蹈课。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Bangarra Dance Theatre",
    "url": "https://www.bangarra.com.au/performances/",
    "group": "舞蹈与歌剧",
    "note": "舞蹈制作与巡演；按实际城市筛选。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Pinchgut Opera",
    "url": "https://www.pinchgutopera.com.au/shows/semele-2026",
    "group": "舞蹈与歌剧",
    "note": "原型使用 Semele，官网列出完整 5 场。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "City Recital Hall",
    "url": "https://www.cityrecitalhall.com/",
    "group": "舞蹈与歌剧",
    "note": "歌剧制作及场馆信息；普通音乐会另行分类。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "KXT on Broadway / bAKEHOUSE",
    "url": "https://www.kingsxtheatre.com/",
    "group": "独立与社区",
    "note": "独立制作；现址在 Ultimo，不沿用 Kings Cross 旧址。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Old Fitz Theatre",
    "url": "https://www.oldfitztheatre.com.au/",
    "group": "独立与社区",
    "note": "已核实当前及未来 13 部演出；新节目继续进入每日复核清单。",
    "status": "已采样",
    "checkedAt": "2026-09-29"
  },
  {
    "name": "New Theatre",
    "url": "https://newtheatre.org.au/",
    "group": "独立与社区",
    "note": "已核对两部制作、成人价格、明确列出的部分场次及官方票务入口。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Flight Path Theatre",
    "url": "https://www.flightpaththeatre.org/",
    "group": "独立与社区",
    "note": "Inner West 独立演出与 Fringe 节目。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Genesian Theatre",
    "url": "https://genesiantheatre.com.au/",
    "group": "独立与社区",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Willoughby Theatre Company",
    "url": "https://willoughbytheatreco.com.au/",
    "group": "独立与社区",
    "note": "社区音乐剧；原型已录入 2027 Billy Elliot。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Inner West Theatre Company",
    "url": "https://www.innerwesttheatre.com.au/",
    "group": "独立与社区",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Berowra Musical Society",
    "url": "https://www.bmsi.org.au/",
    "group": "独立与社区",
    "note": "社区目录列出；北悉尼补漏。",
    "status": "目录线索",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Hornsby Musical Society",
    "url": "https://hornsbymusicalsociety.com.au/",
    "group": "独立与社区",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "North Shore Theatre Company",
    "url": "https://www.northshoretheatrecompany.org/",
    "group": "独立与社区",
    "note": "两个社区目录均可发现；季目待采集。",
    "status": "目录线索",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Noteable Theatre Company",
    "url": "https://noteabletheatrecompany.com/",
    "group": "独立与社区",
    "note": "社区目录列出；季目待核实。",
    "status": "目录线索",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Sydney Youth Musical Theatre",
    "url": "https://www.symt.com.au/",
    "group": "独立与社区",
    "note": "公开售票演出可纳入，排除仅培训内容。",
    "status": "目录线索",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Dural Musical Society",
    "url": "https://www.duralmusicalsociety.org/",
    "group": "独立与社区",
    "note": "社区目录列出；覆盖西北区。",
    "status": "目录线索",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Hills Musical Theatre Company",
    "url": "https://www.hillsmtc.com/",
    "group": "独立与社区",
    "note": "社区目录列出；覆盖 Hills 区。",
    "status": "目录线索",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Engadine Musical Society",
    "url": "https://www.engadinemusicalsociety.com.au/",
    "group": "独立与社区",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Miranda Musical Theatre Company",
    "url": "https://www.mirandamusicaltheatrecompany.com.au/",
    "group": "独立与社区",
    "note": "社区目录列出；逐条核对购票渠道。",
    "status": "目录线索",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Rockdale Musical Society",
    "url": "https://www.rockdalemusicalsociety.com/",
    "group": "独立与社区",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Rockdale Opera Company",
    "url": "https://www.rockdaleopera.com.au/",
    "group": "独立与社区",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "The Regals Musical Society",
    "url": "https://theregals.com.au/",
    "group": "独立与社区",
    "note": "社区目录列出；按制作页建立记录。",
    "status": "目录线索",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Bankstown Theatre Company",
    "url": "https://www.bankstowntheatrecompany.com/",
    "group": "独立与社区",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Camden Musical Society",
    "url": "https://camdenmusicalsociety.com.au/",
    "group": "独立与社区",
    "note": "社区目录列出；大悉尼外围可筛选。",
    "status": "目录线索",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Campbelltown Theatre Group",
    "url": "https://www.ctgi.org.au/",
    "group": "独立与社区",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Blackout Theatre Company",
    "url": "https://www.blackouttheatre.com.au/",
    "group": "独立与社区",
    "note": "社区目录列出；演出页待采集。",
    "status": "目录线索",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Penrith Musical Comedy Company",
    "url": "https://www.penrithmusical.org/",
    "group": "独立与社区",
    "note": "社区目录列出；西悉尼补漏。",
    "status": "目录线索",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "The Theatre on Chester",
    "url": "https://www.theatreonchester.com.au/",
    "group": "独立与社区",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Ticketmaster Australia",
    "url": "https://www.ticketmaster.com.au/",
    "group": "票务平台",
    "note": "补充售票入口与场次，不能作为全量节目库。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Ticketek",
    "url": "https://premier.ticketek.com.au/",
    "group": "票务平台",
    "note": "补充授权购票入口；保留官方节目页。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "TodayTix Sydney",
    "url": "https://www.todaytix.com/?location=sydney",
    "group": "票务平台",
    "note": "演出发现、Rush 和 Lottery 的产品参考。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "TryBooking",
    "url": "https://www.trybooking.com/au/event/1586096",
    "group": "票务平台",
    "note": "社区制作购票渠道；已做两条公开活动页试点，逐场时间仍须回主办方官网核对。",
    "status": "两条影子样本已核验",
    "checkedAt": "2026-09-24"
  },
  {
    "name": "Humanitix",
    "url": "https://humanitix.com/au",
    "group": "票务平台",
    "note": "长尾售票渠道；逐条核对主办方归属。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Eventbrite Sydney Theatre",
    "url": "https://www.eventbrite.com.au/b/australia--sydney/arts/theatre/",
    "group": "票务平台",
    "note": "长尾活动线索；需排除课程、工作坊与非剧场活动。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Association of Community Theatre",
    "url": "https://communitytheatre.com.au/whats-on/",
    "group": "目录与艺术节",
    "note": "已读取悉尼名录可见分页：37 条记录、36 个不同名称；15 条节目详情。仅作线索，须经剧团官网核实。",
    "status": "已采样",
    "checkedAt": "2026-09-24"
  },
  {
    "name": "Sydney Community Musical Theatre",
    "url": "https://www.sydneycommunitymusicaltheatre.com/theatre-groups",
    "group": "目录与艺术节",
    "note": "按地区列出的社区音乐剧团；回官网核实每部节目。",
    "status": "已采样",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Sydney Fringe",
    "url": "https://sydneyfringe.com/",
    "group": "目录与艺术节",
    "note": "独立、小体量及临时场馆演出的重要入口。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Sydney Festival",
    "url": "https://www.sydneyfestival.org.au/",
    "group": "目录与艺术节",
    "note": "跨话剧、舞蹈等艺术门类；按艺术节年份建档。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "City of Sydney What’s On",
    "url": "https://whatson.cityofsydney.nsw.gov.au/",
    "group": "目录与艺术节",
    "note": "城市活动目录；用于发现线索并交叉核对。",
    "status": "已发现",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Holroyd Musical & Dramatic Society",
    "url": "https://www.hmds.org.au/",
    "group": "独立与社区",
    "status": "已发现",
    "note": "官网确认社区剧团及 Legally Blonde 入口；详情与售票页本轮读取失败，尚未录入演期。",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Private Lives — official production",
    "url": "https://privatelivesplay.com.au/tickets/sydney/",
    "group": "主要场馆与剧团",
    "status": "已采样",
    "note": "用于补核悉尼演出年份及授权票务归属。",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "The Shawshank Redemption — official production",
    "url": "https://www.shawshanklive.com.au/",
    "group": "主要场馆与剧团",
    "status": "已采样",
    "note": "确认悉尼 2027 年 1 月 2 日开演；未明确结束日期，保留待核对。",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "TicketSearch — New Theatre",
    "url": "https://aunewtheatre.sales.ticketsearch.com/sales/salesevent/156918",
    "group": "票务平台",
    "status": "已发现",
    "note": "New Theatre 官方节目页直接链接的售票系统；未核实实时库存。",
    "checkedAt": "2026-09-20"
  },
  {
    "name": "Gilbert & Sullivan Opera Sydney",
    "url": "https://www.gsosydney.com.au/booking.html",
    "group": "独立与社区",
    "status": "已采样",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。"
  },
  {
    "name": "Castle Hill Players",
    "url": "https://paviliontheatre.org.au/the-audience/",
    "group": "独立与社区",
    "status": "已采样",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。"
  },
  {
    "name": "Hunters Hill Theatre",
    "url": "https://www.huntershilltheatre.com.au/",
    "group": "独立与社区",
    "status": "已采样",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。"
  },
  {
    "name": "Strathfield Musical Society",
    "url": "https://strathfieldmusicalsociety.com.au",
    "group": "独立与社区",
    "status": "已采样",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。"
  },
  {
    "name": "Pymble Players",
    "url": "https://pymbleplayers.com.au/a-christmas-carol",
    "group": "独立与社区",
    "status": "已采样",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。"
  },
  {
    "name": "Elanora Players",
    "url": "https://elanoraplayers.com.au/",
    "group": "独立与社区",
    "status": "已采样",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。"
  },
  {
    "name": "The Guild Theatre",
    "url": "https://www.guildtheatre.com.au/2026-season/steel-magnolias/",
    "group": "独立与社区",
    "status": "已采样",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。"
  },
  {
    "name": "Beacon Musical Society",
    "url": "https://beams.org.au/",
    "group": "独立与社区",
    "status": "已采样",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。"
  },
  {
    "name": "Lane Cove Theatre Company",
    "url": "https://lanecovetheatrecompany.com.au/",
    "group": "独立与社区",
    "status": "已采样",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。"
  },
  {
    "name": "Arts Theatre Cronulla",
    "url": "https://www.artstheatrecronulla.com.au/2026season",
    "group": "独立与社区",
    "status": "已采样",
    "note": "已核实部分社区制作的演期、场馆与官方入口；有明确时间才录入场次，尚未开启全量自动更新。"
  },
  {
    "name": "Coliseum Theatre",
    "url": "https://coliseumtheatre.com.au/",
    "group": "主要场馆与剧团",
    "note": "已核实四部后续制作及 26 个官网明确时间；不含普通音乐会。",
    "status": "已采样",
    "checkedAt": "2026-09-27"
  }
];
// BEGIN VERIFIED HAYES 2027 END DATES
const HAYES_TICKETED_END_DATES = {"1776":"2027-03-19","a-funny-thing-happened-on-the-way-to-the-forum":"2027-05-14","dames-at-sea":"2027-10-22"};
SHOWS.forEach(show => { if(HAYES_TICKETED_END_DATES[show.id])show.end=HAYES_TICKETED_END_DATES[show.id]; });
// END VERIFIED HAYES 2027 END DATES

// Officially verified additions, 2 October 2026.
SHOWS.push({"id":"eggs-oldfitz","title":"Eggs","venue":"oldfitz","genre":"话剧","scale":"独立制作","company":"Kite Studios","start":"2026-10-24","end":"2026-10-30","price":24.5,"priceText":"A$24.50 起 · 官网票价","priceNote":"预演票 A$24.50，普通票 A$29.50；实际余票与手续费以官网为准。","duration":"约 60 分钟","desc":"2015 年元旦早上，两位多年好友在共同朋友 Rose 去世后逐渐走向不同的人生。面对生育、工作与社会期待，她们试着重新理解彼此，也重新理解自己。","source":"https://www.oldfitztheatre.com.au/eggs","booking":"https://www.oldfitztheatre.com.au/eggs","bookingLabel":"查看官网场次与购票","sessions":[],"sessionsComplete":false,"schedule":"官方票务系统列出 5 场公开演出；10 月 25 日首演为邀请场，未计入公开场次。","access":"含堕胎、自杀、暴力讨论及露骨语言；无障碍及入场安排请以官网为准。","verifiedAt":"2026-10-02","image":"https://system.spektrix.com/oldfitztheatre/files/a0b97339-ee90-4286-8f07-e4f2dfc8e620.jpg","imageCredit":"海报设计：Anupa Ranchagoda","evidenceUrls":["https://www.oldfitztheatre.com.au/eggs"]},{"id":"hayes-musical-bang-bang-nov-2026","title":"Musical Bang Bang","genre":"音乐剧","scale":"独立制作","venue":"hayes","company":"Hayes Theatre Co","start":"2026-11-02","end":"2026-11-02","price":45,"priceText":"$45 · 全价","priceNote":"官网全价为 $45；手续费以官方结账页为准。","duration":"约 90 分钟（含中场休息）","desc":"观众给出一个点子，悉尼即兴演员与音乐剧嘉宾就此现场创作一部全新的音乐剧。情节、歌曲与舞蹈当晚即兴生成，每场内容都不同。","source":"https://hayestheatre.com.au/event/musical-bang-bang-nov-2026/","booking":"https://hayestheatre.com.au/event/musical-bang-bang-nov-2026/","bookingLabel":"官网演出／购票","image":"https://hayestheatre.com.au/wp-content/uploads/2026/09/Musical-Bang-Bang-6.png","imageCredit":"Hayes Theatre Co 官方宣传图","sessions":[["2026-11-02","19:30",""]],"sessionsComplete":true,"schedule":"仅一晚：2026 年 11 月 2 日 19:30。","access":"演出可能含成人主题与粗俗语言；无障碍安排以官网为准。","verifiedAt":"2026-10-02"});

// BEGIN VERIFIED OPERA HITS EXTENSION 2026-10-09
// Opera Australia publishes individual future dates through 21 March 2027.
{
  const show=SHOWS.find(item=>item.id==='opera-hits');
  if(!show)throw new Error('Missing Great Opera Hits');
  show.end='2027-03-21';
  show.schedule='官网已明确公布至 2027 年 3 月 21 日的后续场次；列表同时保留此前核实的场次。';
  show.dateNote='当前已公布场次；非全年首演日期';
  show.verifiedAt='2026-10-09';
}
// END VERIFIED OPERA HITS EXTENSION 2026-10-09

// Official productions reviewed 23 October 2026.
SHOWS.push({
  "id": "pal-joey-belvoir-2027",
  "title": "Pal Joey",
  "genre": "音乐剧",
  "scale": "独立制作",
  "venue": "belvoir",
  "space": "Downstairs Theatre",
  "company": "Neglected Musicals",
  "start": "2027-02-03",
  "end": "2027-02-07",
  "price": 65,
  "priceText": "A$65 · 标准票",
  "priceNote": "官网标价可能随需求调整；实际票价及手续费以结账页为准。",
  "duration": "约 2 小时 20 分钟，含 20 分钟中场",
  "desc": "1930 年代末的芝加哥，机灵却机会主义的 Joey 在一家夜总会找到工作，又周旋于一位歌舞女郎与一位已婚的富有妇人之间。",
  "source": "https://belvoir.com.au/productions/pal-joey/",
  "booking": "https://my.belvoir.com.au/overview/15985",
  "bookingLabel": "前往官方售票",
  "schedule": "官方售票页列出八场演出，末场为 2027 年 2 月 7 日周日 18:00。",
  "access": "内容提示及无障碍安排请查官方页面。",
  "sessions": [
    [
      "2027-02-03",
      "14:00",
      "Sold out"
    ],
    [
      "2027-02-03",
      "19:30",
      ""
    ],
    [
      "2027-02-04",
      "19:30",
      ""
    ],
    [
      "2027-02-05",
      "19:30",
      ""
    ],
    [
      "2027-02-06",
      "14:00",
      ""
    ],
    [
      "2027-02-06",
      "19:30",
      ""
    ],
    [
      "2027-02-07",
      "13:00",
      ""
    ],
    [
      "2027-02-07",
      "18:00",
      ""
    ]
  ],
  "sessionsComplete": false,
  "image": "https://belvoir.com.au/wp-content/uploads/2026/10/Web-Pal-Joey-Clean-no-text-1897-x-1067-px.png",
  "imageCredit": "官方宣传图 © Belvoir St Theatre",
  "verifiedAt": "2026-12-10",
  "evidenceUrls": [
    "https://belvoir.com.au/productions/pal-joey/",
    "https://my.belvoir.com.au/15985/15994"
  ]
},{"id":"mrs-doubtfire-capitol-2027","title":"Mrs. Doubtfire - The Musical","genre":"音乐剧","scale":"商业巡演","venue":"capitol","company":"Mrs. Doubtfire - The Musical","start":"2027-03-25","end":"2027-04-14","price":null,"priceText":"票价以官网为准","priceNote":"官网未提供统一起价；不同日期及席位请在官方售票页核对。","duration":"约 2 小时 30 分钟，含中场","desc":"失业演员 Daniel Hillard 离婚后失去孩子抚养权。为了继续陪伴孩子，他化身苏格兰保姆 Euphegenia Doubtfire，却在双重身份中重新认识家庭、爱与父亲的意义。","source":"https://www.capitoltheatre.com.au/mrs-doubtfire","booking":"https://www.capitoltheatre.com.au/mrs-doubtfire","bookingLabel":"查看官网场次与购票","schedule":"已录入官网当前明确列出的 24 场；页面可继续查看其他日期，因此不视为全季场次总数。","access":"官网建议 6 岁以上观看；16 岁以下须与陪同成人同坐。无障碍安排请查官方。","sessions":[["2027-03-25","13:00",""],["2027-03-25","19:00",""],["2027-03-27","14:00",""],["2027-03-27","19:30",""],["2027-03-28","13:00",""],["2027-03-28","18:30",""],["2027-03-30","19:00",""],["2027-03-31","19:00",""],["2027-04-01","19:00",""],["2027-04-02","19:30",""],["2027-04-03","14:00",""],["2027-04-03","19:30",""],["2027-04-04","13:00",""],["2027-04-04","18:30",""],["2027-04-07","13:00",""],["2027-04-07","19:00",""],["2027-04-08","19:00",""],["2027-04-09","19:30",""],["2027-04-10","14:00",""],["2027-04-10","19:30",""],["2027-04-11","13:00",""],["2027-04-11","18:30",""],["2027-04-14","13:00",""],["2027-04-14","19:00",""]],"sessionsComplete":false,"image":"https://foundation-prod.imgix.net/shows/headers/mdf018-capitol-theatre-thumbnail-2048x1364.jpg","imageCredit":"官方宣传图 © Capitol Theatre","verifiedAt":"2026-10-23","evidenceUrls":["https://www.capitoltheatre.com.au/mrs-doubtfire"]});

// Official programme additions reviewed on 26 November 2026.
VENUES.push({"id": "atyp", "name": "The Popsy — ATYP", "area": "Walsh Bay", "region": "市区与东区", "address": "Pier 2/3, Suite 2/13A Hickson Road, Walsh Bay NSW 2000", "url": "https://griffintheatre.com.au/whats-on/interior-exterior/", "programme": "https://griffintheatre.com.au/whats-on/", "note": "位于 Walsh Bay 的 ATYP 剧场空间；请按具体演出的官方页面确认入场安排。"});
SHOWS.push({"id": "hayes-carols-by-cabaret-2026", "title": "Carols by Cabaret 2026", "genre": "卡巴莱", "scale": "专业制作", "venue": "hayes", "company": "LPD Productions / Hayes Theatre Co", "start": "2026-12-13", "end": "2026-12-13", "price": 99, "priceText": "A$99 · 全价", "priceNote": "官网列示票价；手续费以官方结账页为准。", "duration": "约 2 小时，含中场", "desc": "一晚圣诞卡巴莱音乐会，由剧场熟悉的演员和新面孔带来歌曲与节日喜剧。演出收益支持 Wayside Chapel 的社区慈善工作。", "source": "https://hayestheatre.com.au/event/carols-by-cabaret-2026/", "booking": "https://boxoffice.hayestheatre.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S262|RINT|VHTC|G~/WEBPAGES/EntaWebShow/ShowPerformance.aspx", "bookingLabel": "官方场次与购票", "schedule": "2026 年 12 月 13 日（周日）18:30，仅此一晚。", "access": "官网列有轮椅席；具体座位与入场安排请联系剧院。", "sessions": [["2026-12-13", "18:30", ""]], "sessionsComplete": true, "verifiedAt": "2026-11-26", "image": "https://hayestheatre.com.au/wp-content/uploads/2026/10/CbyC2026square0.jpg", "imageCredit": "官方宣传图 © Hayes Theatre Co", "evidenceUrls": ["https://hayestheatre.com.au/event/carols-by-cabaret-2026/"]},{"genre": "话剧", "scale": "独立制作", "venue": "atyp", "space": "The Popsy", "price": 45, "priceText": "A$45 起 · 官方一般发售票", "priceNote": "官网列起价；适用场次、资格与手续费以官方结账页为准。", "duration": "官方尚未公布", "bookingLabel": "官方场次与购票", "access": "具体无障碍安排和内容提示请查官方页面。", "sessions": [], "sessionsComplete": false, "verifiedAt": "2026-11-26", "imageCredit": "官方宣传图 © Griffin Theatre Company", "id": "interior-exterior", "title": "Interior Exterior", "company": "RaCreate / Griffin Theatre Company / ATYP", "start": "2027-04-15", "end": "2027-05-01", "source": "https://griffintheatre.com.au/whats-on/interior-exterior/", "booking": "https://welcome.griffintheatre.com.au/overview/5104", "desc": "演员 Reverie Ku 离开新加坡赴洛杉矶追求事业，在走红后却因一次着装引发的争议陷入危机。这个独角戏讲述她如何面对精心经营的公众形象、与母亲的关系，以及她试图逃离的家。", "schedule": "4 月 15–16 日预演，17 日开幕，19 日至 5 月 1 日正式演期；官网通常场次为周一至周六 19:30、周六 13:30。未据此推算逐场日历。", "image": "https://griffintheatre.com.au/wp-content/uploads/2026/11/GRT004_GriffinTheatre_2027MiniSeasonRollout_InteriorExterior_16-9.jpg", "evidenceUrls": ["https://griffintheatre.com.au/whats-on/interior-exterior/"]},{"genre": "音乐剧", "scale": "独立制作", "venue": "atyp", "space": "The Popsy", "price": 45, "priceText": "A$45 起 · 官方一般发售票", "priceNote": "官网列起价；适用场次、资格与手续费以官方结账页为准。", "duration": "官方尚未公布", "bookingLabel": "官方场次与购票", "access": "具体无障碍安排和内容提示请查官方页面。", "sessions": [], "sessionsComplete": false, "verifiedAt": "2026-11-26", "imageCredit": "官方宣传图 © Griffin Theatre Company", "id": "my-dad-never-saw-the-beatles", "title": "My Dad Never Saw The Beatles", "company": "Little Eggs Collective / Griffin Theatre Company / ATYP", "start": "2027-06-03", "end": "2027-06-18", "source": "https://griffintheatre.com.au/whats-on/my-dad-never-saw-the-beatles/", "booking": "https://welcome.griffintheatre.com.au/overview/5100", "desc": "1966 年，年轻的 Felix Orcullo 攒钱想看披头士在马尼拉的演出，却没能买到票。六十年后，女儿 Jules 用音乐、记忆与想象改写父亲的旅程，在家庭往事与菲律宾即将进入独裁的历史之间，探索另一个未来的可能。", "schedule": "6 月 3–4 日预演，5 日开幕，7–18 日正式演期；官网通常场次为周一至周六 19:30、周六 13:30。未据此推算逐场日历。", "image": "https://griffintheatre.com.au/wp-content/uploads/2026/11/GRT004_GriffinTheatre_2027MiniSeasonRollout_MyDadNeverSawTheBeatles_16-9.jpg", "evidenceUrls": ["https://griffintheatre.com.au/whats-on/my-dad-never-saw-the-beatles/"]});

// Old Fitz public API and official show pages reviewed 26 November 2026.
SHOWS.push({"id": "brief-candle-reading-oldfitz", "title": "Brief Candle by Simon Thomson", "venue": "oldfitz", "genre": "话剧", "scale": "独立制作", "company": "", "start": "2026-12-11", "end": "2026-12-11", "price": null, "priceText": "票价以官方售票页为准", "priceNote": "公开节目 API 未提供票价；本次未核实具体金额。", "duration": "约 88 分钟", "desc": "演员 Matt 长期没有像样的工作，只能不断出演糟糕的短片。当一个梦寐以求的角色突然送上门，他也被卷入浮士德式的交易：名望与成功触手可及，代价却可能是末日。这场剧本朗读追问艺术家的野心、命运与道德选择。", "source": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=6601", "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=6601", "bookingLabel": "查看官方场次与购票", "sessions": [["2026-12-11", "13:00", ""]], "sessionsComplete": true, "schedule": "官方公开票务列出单场：2026-12-11 13:00（悉尼当地时间）。本场为剧本朗读。", "access": "无障碍、适龄与内容提示请向剧院确认。", "verifiedAt": "2026-11-26", "image": "https://system.spektrix.com/oldfitztheatre/files/19d59900-cc36-44aa-b08f-47d1ecbeffc4.jpg", "imageCredit": "官方宣传图 © Old Fitz Theatre / 制作方", "evidenceUrls": ["https://api.system.spektrix.com/oldfitztheatre/api/v3/events", "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=6601"]},{"id": "viola-and-sebastian-reading-oldfitz", "title": "Viola and Sebastian by Ames May Nunn", "venue": "oldfitz", "genre": "话剧", "scale": "独立制作", "company": "", "start": "2026-12-10", "end": "2026-12-10", "price": null, "priceText": "票价以官方售票页为准", "priceNote": "公开节目 API 未提供票价；本次未核实具体金额。", "duration": "约 90 分钟", "desc": "在《第十二夜》开场风暴之前，二十岁的双胞胎 Viola 与 Sebastian 眼看家乡灯塔所在的岛屿被海水吞噬。一位神秘船长提出带他们乘魔法船离开，两人踏上前往 Illyria 的旅程，也开始怀疑这位向导的承诺。带有音乐的剧本朗读，以酷儿成长故事回应年轻人在气候变化下继承的焦虑。", "source": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=7201", "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=7201", "bookingLabel": "查看官方场次与购票", "sessions": [["2026-12-10", "13:30", ""]], "sessionsComplete": true, "schedule": "官方公开票务列出单场：2026-12-10 13:30（悉尼当地时间）。本场为剧本朗读。", "access": "无障碍、适龄与内容提示请向剧院确认。", "verifiedAt": "2026-11-26", "image": "https://system.spektrix.com/oldfitztheatre/files/328a06dd-5282-44a0-99b2-0dd1a02cae59.jpg", "imageCredit": "官方宣传图 © Old Fitz Theatre / 制作方", "evidenceUrls": ["https://api.system.spektrix.com/oldfitztheatre/api/v3/events", "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=7201"]},{"id": "scene-dating-oldfitz", "title": "Scene Dating", "venue": "oldfitz", "genre": "话剧", "scale": "独立制作", "company": "", "start": "2026-12-14", "end": "2026-12-14", "price": null, "priceText": "票价以官方售票页为准", "priceNote": "公开节目 API 未提供票价；本次未核实具体金额。", "duration": "约 80 分钟", "desc": "编剧、导演与演员在一天内相识、合作并排演全新的短剧，当晚就在 Old Fitz 向观众呈现。每个片段都在数小时内成形，组成一场风格各异的原创短剧展示，邀请观众见证创作与合作刚刚发生的时刻。", "source": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=6801", "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=6801", "bookingLabel": "查看官方场次与购票", "sessions": [["2026-12-14", "19:00", ""]], "sessionsComplete": true, "schedule": "官方公开票务列出单场：2026-12-14 19:00（悉尼当地时间）。", "access": "无障碍、适龄与内容提示请向剧院确认。", "verifiedAt": "2026-11-26", "image": "https://system.spektrix.com/oldfitztheatre/files/5bed6fc1-d02b-4228-99d4-6d6769509dfe.jpg", "imageCredit": "官方宣传图 © Old Fitz Theatre / 制作方", "evidenceUrls": ["https://api.system.spektrix.com/oldfitztheatre/api/v3/events", "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=6801"]});

VENUES.push({
  "id": "wharf1",
  "name": "Wharf 1 Theatre",
  "area": "Walsh Bay",
  "region": "市区与东区",
  "address": "Wharf 4/5, Hickson Road, Walsh Bay NSW 2000",
  "url": "https://www.sydneytheatre.com.au/whats-on/2027/productions/a-loved-woman",
  "programme": "https://www.sydneytheatre.com.au/whats-on",
  "note": "悉尼剧团在 Walsh Bay 的 Wharf 1 剧场。"
});
SHOWS.push({
  "id": "emma-oldfitz",
  "title": "E.M.M.A.",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "Wicked Wit Productions & The Artist Experiment",
  "start": "2027-01-22",
  "end": "2027-02-13",
  "price": 56,
  "priceText": "A$56–86 · 成人票",
  "priceNote": "预演票 A$34.50；优惠票及动态票价以剧院售票页为准。",
  "duration": "约 120 分钟",
  "desc": "艾玛·伍德豪斯开发了一款配对软件，承诺三周内找到真爱。在这部改编自简·奥斯汀小说的喜剧里，最后一名测试者却让她的上线计划陷入混乱。",
  "source": "https://oldfitztheatre.com.au/whats-on/e-m-m-a/",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=7601",
  "bookingLabel": "官方场次与购票",
  "sessions": [
    [
      "2027-01-22",
      "19:00",
      ""
    ],
    [
      "2027-01-26",
      "19:00",
      ""
    ],
    [
      "2027-01-27",
      "19:00",
      ""
    ],
    [
      "2027-01-28",
      "19:00",
      ""
    ],
    [
      "2027-01-29",
      "19:00",
      ""
    ],
    [
      "2027-01-30",
      "14:00",
      ""
    ],
    [
      "2027-01-30",
      "19:00",
      ""
    ],
    [
      "2027-01-31",
      "17:00",
      ""
    ],
    [
      "2027-02-02",
      "19:00",
      ""
    ],
    [
      "2027-02-03",
      "19:00",
      ""
    ],
    [
      "2027-02-04",
      "19:00",
      ""
    ],
    [
      "2027-02-05",
      "19:00",
      ""
    ],
    [
      "2027-02-06",
      "14:00",
      ""
    ],
    [
      "2027-02-06",
      "19:00",
      ""
    ],
    [
      "2027-02-07",
      "17:00",
      ""
    ],
    [
      "2027-02-09",
      "19:00",
      ""
    ],
    [
      "2027-02-10",
      "19:00",
      ""
    ],
    [
      "2027-02-11",
      "19:00",
      ""
    ],
    [
      "2027-02-12",
      "19:00",
      ""
    ],
    [
      "2027-02-13",
      "14:00",
      ""
    ],
    [
      "2027-02-13",
      "19:00",
      ""
    ]
  ],
  "sessionsComplete": false,
  "schedule": "列出剧院日历与公开售票记录共同确认的场次。受邀开幕场不对外列售。",
  "access": "适龄、内容提示及无障碍安排请查看剧院节目页。",
  "verifiedAt": "2026-12-23",
  "evidenceUrls": [
    "https://oldfitztheatre.com.au/whats-on/e-m-m-a/",
    "https://oldfitztheatre.com.au/whats-on/",
    "https://api.system.spektrix.com/oldfitztheatre/api/v3/events"
  ]
},
{
  "id": "come-here-to-die-oldfitz",
  "title": "Come Here To Die",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "",
  "start": "2027-02-19",
  "end": "2027-03-05",
  "price": 56,
  "priceText": "A$56–86 · 成人票",
  "priceNote": "预演票 A$34.50；优惠票及动态票价以剧院售票页为准。",
  "duration": "约 65 分钟",
  "desc": "安妮·博林重返人世，有机会向下令处死自己的亨利复仇。卡拉·加尔与索菲·戴维斯笔下的安妮必须面对一个问题：杀死加害者，能否终结暴力？",
  "source": "https://oldfitztheatre.com.au/whats-on/come-here-to-die/",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=8401",
  "bookingLabel": "官方场次与购票",
  "sessions": [
    [
      "2027-02-19",
      "18:45",
      ""
    ],
    [
      "2027-02-20",
      "14:00",
      ""
    ],
    [
      "2027-02-20",
      "20:30",
      ""
    ],
    [
      "2027-02-23",
      "20:30",
      ""
    ],
    [
      "2027-02-24",
      "18:45",
      ""
    ],
    [
      "2027-02-25",
      "20:30",
      ""
    ],
    [
      "2027-02-26",
      "18:45",
      ""
    ],
    [
      "2027-02-27",
      "20:30",
      ""
    ],
    [
      "2027-02-28",
      "18:45",
      ""
    ],
    [
      "2027-03-02",
      "20:30",
      ""
    ],
    [
      "2027-03-03",
      "18:45",
      ""
    ],
    [
      "2027-03-04",
      "20:30",
      ""
    ],
    [
      "2027-03-05",
      "18:45",
      ""
    ]
  ],
  "sessionsComplete": false,
  "schedule": "列出剧院日历与公开售票记录共同确认的场次。受邀开幕场不对外列售。",
  "access": "适龄、内容提示及无障碍安排请查看剧院节目页。",
  "verifiedAt": "2026-12-23",
  "evidenceUrls": [
    "https://oldfitztheatre.com.au/whats-on/come-here-to-die/",
    "https://oldfitztheatre.com.au/whats-on/",
    "https://api.system.spektrix.com/oldfitztheatre/api/v3/events"
  ]
},
{
  "id": "snakeskin-oldfitz",
  "title": "Snakeskin",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "Senseless Productions",
  "start": "2027-02-19",
  "end": "2027-03-05",
  "price": 56,
  "priceText": "A$56–86 · 成人票",
  "priceNote": "预演票 A$34.50；优惠票及动态票价以剧院售票页为准。",
  "duration": "约 65 分钟",
  "desc": "Sick Boy 饱受病痛折磨，也对医疗体系失去了信心。名叫 Snakeskin 的陌生人提出让他从此告别疾病，但这场交易自有代价。",
  "source": "https://oldfitztheatre.com.au/whats-on/snakeskin/",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=7801",
  "bookingLabel": "官方场次与购票",
  "sessions": [
    [
      "2027-02-19",
      "20:30",
      ""
    ],
    [
      "2027-02-20",
      "18:45",
      ""
    ],
    [
      "2027-02-23",
      "18:45",
      ""
    ],
    [
      "2027-02-24",
      "20:30",
      ""
    ],
    [
      "2027-02-25",
      "18:45",
      ""
    ],
    [
      "2027-02-26",
      "20:30",
      ""
    ],
    [
      "2027-02-27",
      "18:45",
      ""
    ],
    [
      "2027-02-28",
      "14:00",
      ""
    ],
    [
      "2027-02-28",
      "20:30",
      ""
    ],
    [
      "2027-03-02",
      "18:45",
      ""
    ],
    [
      "2027-03-03",
      "20:30",
      ""
    ],
    [
      "2027-03-04",
      "18:45",
      ""
    ],
    [
      "2027-03-05",
      "20:30",
      ""
    ]
  ],
  "sessionsComplete": false,
  "schedule": "列出剧院日历与公开售票记录共同确认的场次。受邀开幕场不对外列售。",
  "access": "适龄、内容提示及无障碍安排请查看剧院节目页。",
  "verifiedAt": "2026-12-23",
  "evidenceUrls": [
    "https://oldfitztheatre.com.au/whats-on/snakeskin/",
    "https://oldfitztheatre.com.au/whats-on/",
    "https://api.system.spektrix.com/oldfitztheatre/api/v3/events"
  ]
},
{
  "id": "hell-is-other-people-oldfitz",
  "title": "Hell Is Other People",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "New Ghosts Theatre Company",
  "start": "2027-03-12",
  "end": "2027-03-27",
  "price": 56,
  "priceText": "A$56–86 · 成人票",
  "priceNote": "预演票 A$34.50；优惠票及动态票价以剧院售票页为准。",
  "duration": "约 75 分钟",
  "desc": "选举之夜，一名政治顾问、一名声名狼藉的新闻主播和一名牧师被关在同一间屋子里。范·巴德姆改写萨特的《禁闭》，让三个惯于左右舆论的人直面彼此。",
  "source": "https://oldfitztheatre.com.au/whats-on/hell-is-other-people/",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=8001",
  "bookingLabel": "官方场次与购票",
  "sessions": [
    [
      "2027-03-12",
      "19:00",
      ""
    ],
    [
      "2027-03-13",
      "19:00",
      ""
    ],
    [
      "2027-03-16",
      "19:00",
      ""
    ],
    [
      "2027-03-17",
      "19:00",
      ""
    ],
    [
      "2027-03-18",
      "19:00",
      ""
    ],
    [
      "2027-03-19",
      "19:00",
      ""
    ],
    [
      "2027-03-20",
      "14:00",
      ""
    ],
    [
      "2027-03-20",
      "19:00",
      ""
    ],
    [
      "2027-03-21",
      "17:00",
      ""
    ],
    [
      "2027-03-23",
      "19:00",
      ""
    ],
    [
      "2027-03-24",
      "19:00",
      ""
    ],
    [
      "2027-03-25",
      "19:00",
      ""
    ],
    [
      "2027-03-26",
      "19:00",
      ""
    ],
    [
      "2027-03-27",
      "14:00",
      ""
    ],
    [
      "2027-03-27",
      "19:00",
      ""
    ]
  ],
  "sessionsComplete": false,
  "schedule": "列出剧院日历与公开售票记录共同确认的场次。受邀开幕场不对外列售。",
  "access": "适龄、内容提示及无障碍安排请查看剧院节目页。",
  "verifiedAt": "2026-12-23",
  "evidenceUrls": [
    "https://oldfitztheatre.com.au/whats-on/hell-is-other-people/",
    "https://oldfitztheatre.com.au/whats-on/",
    "https://api.system.spektrix.com/oldfitztheatre/api/v3/events"
  ]
},
{
  "id": "the-virgins-oldfitz",
  "title": "The Virgins",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "Sharehouse Productions",
  "start": "2027-03-16",
  "end": "2027-03-26",
  "price": 29.5,
  "priceText": "A$29.50 · 普通票",
  "priceNote": "预演票 A$24.50，手续费以结账页为准。",
  "duration": "约 85 分钟",
  "desc": "周五晚上，六个青少年独占一栋房子。随着酒意渐浓、关于性的建议满天飞，米里亚姆·巴蒂的剧本追问：渴望被喜欢，与准备好面对亲密关系之间，还隔着多远？",
  "source": "https://oldfitztheatre.com.au/whats-on/the-virgins/",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=8201",
  "bookingLabel": "官方场次与购票",
  "sessions": [
    [
      "2027-03-16",
      "21:00",
      ""
    ],
    [
      "2027-03-18",
      "21:00",
      ""
    ],
    [
      "2027-03-19",
      "21:00",
      ""
    ],
    [
      "2027-03-20",
      "21:00",
      ""
    ],
    [
      "2027-03-21",
      "19:00",
      ""
    ],
    [
      "2027-03-23",
      "21:00",
      ""
    ],
    [
      "2027-03-24",
      "21:00",
      ""
    ],
    [
      "2027-03-25",
      "21:00",
      ""
    ],
    [
      "2027-03-26",
      "21:00",
      ""
    ]
  ],
  "sessionsComplete": false,
  "schedule": "列出剧院日历与公开售票记录共同确认的场次。受邀开幕场不对外列售。",
  "access": "适龄、内容提示及无障碍安排请查看剧院节目页。",
  "verifiedAt": "2026-12-23",
  "evidenceUrls": [
    "https://oldfitztheatre.com.au/whats-on/the-virgins/",
    "https://oldfitztheatre.com.au/whats-on/",
    "https://api.system.spektrix.com/oldfitztheatre/api/v3/events"
  ]
},
{
  "id": "a-tryal-of-witches-oldfitz",
  "title": "A Tryal Of Witches",
  "venue": "oldfitz",
  "genre": "话剧",
  "scale": "独立制作",
  "company": "Secret House",
  "start": "2027-04-02",
  "end": "2027-04-17",
  "price": 56,
  "priceText": "A$56–86 · 成人票",
  "priceNote": "预演票 A$34.50；优惠票及动态票价以剧院售票页为准。",
  "duration": "约 140 分钟",
  "desc": "1645 年的英格兰，村民遇到疾病或分娩难题便向安妮·奥尔德曼求助。猎巫人马修·霍普金斯到来后，这些原本出于信任的往来竟成了指控她的理由。",
  "source": "https://oldfitztheatre.com.au/whats-on/a-tryal-of-witches/",
  "booking": "https://purchase.oldfitztheatre.com.au/EventAvailability?EventId=7802",
  "bookingLabel": "官方场次与购票",
  "sessions": [
    [
      "2027-04-02",
      "19:30",
      ""
    ],
    [
      "2027-04-03",
      "19:30",
      ""
    ],
    [
      "2027-04-06",
      "19:30",
      ""
    ],
    [
      "2027-04-07",
      "19:30",
      ""
    ],
    [
      "2027-04-08",
      "19:30",
      ""
    ],
    [
      "2027-04-09",
      "19:30",
      ""
    ],
    [
      "2027-04-10",
      "14:00",
      ""
    ],
    [
      "2027-04-10",
      "19:30",
      ""
    ],
    [
      "2027-04-11",
      "17:00",
      ""
    ],
    [
      "2027-04-13",
      "19:30",
      ""
    ],
    [
      "2027-04-14",
      "19:30",
      ""
    ],
    [
      "2027-04-15",
      "19:30",
      ""
    ],
    [
      "2027-04-16",
      "19:30",
      ""
    ],
    [
      "2027-04-17",
      "14:00",
      ""
    ],
    [
      "2027-04-17",
      "19:30",
      ""
    ]
  ],
  "sessionsComplete": false,
  "schedule": "列出剧院日历与公开售票记录共同确认的场次。受邀开幕场不对外列售。",
  "access": "适龄、内容提示及无障碍安排请查看剧院节目页。",
  "verifiedAt": "2026-12-23",
  "evidenceUrls": [
    "https://oldfitztheatre.com.au/whats-on/a-tryal-of-witches/",
    "https://oldfitztheatre.com.au/whats-on/",
    "https://api.system.spektrix.com/oldfitztheatre/api/v3/events"
  ]
},
{
  "id": "a-loved-woman-wharf",
  "title": "A Loved Woman",
  "venue": "wharf1",
  "genre": "话剧",
  "scale": "专业制作",
  "company": "Performing Lines / Griffin Theatre Company",
  "festival": "Sydney Festival",
  "start": "2027-01-08",
  "end": "2027-01-12",
  "price": 49.9,
  "priceText": "A$49.90–69.90 · 成人票",
  "priceNote": "购票手续费另计。",
  "duration": "约 80 分钟，无中场",
  "desc": "表演艺术家艾玛·梅·吉布森与曾获健美冠军的母亲卡明同台，翻出两代人共同经历的争吵、离别和演出服。母亲把什么传给了女儿？两人又能怎样原谅彼此？",
  "source": "https://griffintheatre.com.au/whats-on/a-loved-woman/",
  "booking": "https://www.sydneytheatre.com.au/whats-on/2027/productions/a-loved-woman",
  "bookingLabel": "查看场次与购票",
  "sessions": [
    [
      "2027-01-08",
      "18:00",
      ""
    ],
    [
      "2027-01-09",
      "13:00",
      "Audio described"
    ],
    [
      "2027-01-09",
      "18:00",
      ""
    ],
    [
      "2027-01-10",
      "14:00",
      "Relaxed performance"
    ],
    [
      "2027-01-12",
      "19:00",
      "Auslan interpreted"
    ]
  ],
  "sessionsComplete": true,
  "schedule": "Wharf 1 售票日历列出五场，含三场无障碍演出。",
  "access": "提供口述影像、宽松场和澳洲手语场。",
  "verifiedAt": "2027-01-01",
  "evidenceUrls": [
    "https://griffintheatre.com.au/whats-on/a-loved-woman/",
    "https://www.sydneytheatre.com.au/whats-on/2027/productions/a-loved-woman"
  ],
  "dateNote": "Griffin 的总演期涵盖两地；Wharf 1 为 1 月 8–12 日，PHIVE 为 21–23 日。"
},
{
  "id": "a-loved-woman-phive",
  "title": "A Loved Woman",
  "venue": "phive",
  "genre": "话剧",
  "scale": "专业制作",
  "company": "Performing Lines / Griffin Theatre Company",
  "festival": "Sydney Festival",
  "start": "2027-01-21",
  "end": "2027-01-23",
  "price": 53,
  "priceText": "A$53 起 · 非会员票价",
  "priceNote": "购票手续费另计。",
  "duration": "约 80 分钟，无中场",
  "desc": "表演艺术家艾玛·梅·吉布森与曾获健美冠军的母亲卡明同台，翻出两代人共同经历的争吵、离别和演出服。母亲把什么传给了女儿？两人又能怎样原谅彼此？",
  "source": "https://riversideparramatta.com.au/whats-on/a-loved-woman/",
  "booking": "https://riversideparramatta.com.au/whats-on/a-loved-woman/",
  "bookingLabel": "查看场次与购票",
  "sessions": [
    [
      "2027-01-21",
      "19:00",
      ""
    ],
    [
      "2027-01-22",
      "19:00",
      ""
    ],
    [
      "2027-01-23",
      "14:00",
      ""
    ]
  ],
  "sessionsComplete": false,
  "schedule": "帕拉马塔 PHIVE 的三场演出：1 月 21 日、22 日晚 7 点，23 日下午 2 点。",
  "access": "可使用轮椅席和辅助听力设备；接受 Companion Card。",
  "verifiedAt": "2026-12-24",
  "evidenceUrls": [
    "https://griffintheatre.com.au/whats-on/a-loved-woman/",
    "https://riversideparramatta.com.au/whats-on/a-loved-woman/"
  ],
  "calendarCoverage": "published"
});

VENUES.push({
  "id": "enmore",
  "name": "Enmore Theatre",
  "area": "Newtown",
  "region": "内西区",
  "address": "118–132 Enmore Road, Newtown NSW 2042",
  "url": "https://www.enmoretheatre.com.au/visit/",
  "programme": "https://www.enmoretheatre.com.au/",
  "note": "纽镇的历史剧场，常有喜剧、音乐和巡演节目。"
});
SHOWS.push(...[
  {
    "id": "ensemble-midnight-murder-on-the-christmas-cruise-of-death",
    "title": "Midnight Murder on the Christmas Cruise of Death",
    "aliases": [],
    "venue": "ensemble",
    "genre": "喜剧",
    "scale": "专业制作",
    "company": "Ensemble Theatre",
    "start": "2026-11-27",
    "end": "2027-01-10",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "135 分钟，含中场休息",
    "desc": "业余剧团的演员纷纷跳槽。为挽救剧团，导演决定排一出邮轮谋杀案，还要让整艘船在台上翻过来。",
    "source": "https://www.ensemble.com.au/shows/midnight-murder-on-the-christmas-cruise-of-death/",
    "booking": "https://boxoffice.ensemble.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S3195%7CVENS%7CG~/WebPages/EntaWebShow/ShowPerformance.aspx",
    "bookingLabel": "官方购票",
    "access": "建议 12 岁及以上观众观看。偶有粗口，舞台使用水雾效果。剧院设有轮椅通道和助听环路，部分场次提供口述影像。",
    "image": "https://www.ensemble.com.au/wp-content/uploads/2025/07/2026-1920-x-1080-Murder-.jpg",
    "imageSource": "https://www.ensemble.com.au/shows/midnight-murder-on-the-christmas-cruise-of-death/",
    "imageCredit": "官方宣传图 · Ensemble Theatre",
    "evidenceUrls": [
      "https://www.ensemble.com.au/shows/midnight-murder-on-the-christmas-cruise-of-death/",
      "https://www.ensemble.com.au/"
    ],
    "sessions": [
      [
        "2026-12-23",
        "19:30",
        ""
      ],
      [
        "2026-12-27",
        "17:00",
        ""
      ],
      [
        "2026-12-29",
        "11:00",
        ""
      ],
      [
        "2026-12-29",
        "19:30",
        ""
      ],
      [
        "2026-12-30",
        "19:30",
        ""
      ],
      [
        "2027-01-01",
        "19:30",
        ""
      ],
      [
        "2027-01-02",
        "15:00",
        ""
      ],
      [
        "2027-01-02",
        "19:30",
        ""
      ],
      [
        "2027-01-03",
        "17:00",
        ""
      ],
      [
        "2027-01-05",
        "19:30",
        ""
      ],
      [
        "2027-01-06",
        "19:30",
        "青少年免费"
      ],
      [
        "2027-01-07",
        "11:00",
        "口述影像"
      ],
      [
        "2027-01-07",
        "19:30",
        ""
      ],
      [
        "2027-01-08",
        "19:30",
        ""
      ],
      [
        "2027-01-09",
        "15:00",
        "口述影像"
      ],
      [
        "2027-01-09",
        "19:30",
        ""
      ],
      [
        "2027-01-10",
        "17:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": false,
    "schedule": "仅列出官方已逐场公布的时间，请向剧院确认其余安排。"
  },
  {
    "id": "ensemble-sleeping-dogs",
    "title": "Sleeping Dogs",
    "aliases": [],
    "venue": "ensemble",
    "genre": "喜剧",
    "scale": "专业制作",
    "company": "Ensemble Theatre",
    "start": "2027-01-22",
    "end": "2027-03-13",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "110 分钟，含中场休息",
    "desc": "昔日风光的电影导演马克斯即将获颁终身成就奖，一家人却在这时翻起旧账。戴维·威廉森以讽刺喜剧追问，一份荣誉能遮住多少往事。",
    "source": "https://www.ensemble.com.au/shows/sleeping-dogs/",
    "booking": "https://boxoffice.ensemble.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S3227%7CVENS%7CG~/WebPages/EntaWebShow/ShowPerformance.aspx",
    "bookingLabel": "官方购票",
    "access": "建议 12 岁及以上观众观看。涉及成人主题，偶有粗口。剧院设有轮椅通道和助听环路，部分场次提供口述影像。",
    "image": "https://www.ensemble.com.au/wp-content/uploads/2026/07/Ensemble2027_SLEEPING_DOGS_Colin_Moody_RGB_1920x1080.jpg",
    "imageSource": "https://www.ensemble.com.au/shows/sleeping-dogs/",
    "imageCredit": "官方宣传图 · Ensemble Theatre",
    "evidenceUrls": [
      "https://www.ensemble.com.au/shows/sleeping-dogs/",
      "https://www.ensemble.com.au/2027-season/"
    ],
    "sessions": [
      [
        "2027-01-22",
        "19:30",
        "Preview"
      ],
      [
        "2027-01-23",
        "14:00",
        "Preview"
      ],
      [
        "2027-01-23",
        "19:30",
        "Preview"
      ],
      [
        "2027-01-24",
        "17:00",
        "预演（核对时售罄）"
      ],
      [
        "2027-01-26",
        "11:00",
        ""
      ],
      [
        "2027-01-26",
        "19:30",
        ""
      ],
      [
        "2027-01-28",
        "19:30",
        ""
      ],
      [
        "2027-01-29",
        "19:30",
        ""
      ],
      [
        "2027-01-30",
        "15:00",
        ""
      ],
      [
        "2027-01-30",
        "19:30",
        ""
      ],
      [
        "2027-01-31",
        "17:00",
        ""
      ],
      [
        "2027-02-02",
        "19:30",
        ""
      ],
      [
        "2027-02-03",
        "19:30",
        ""
      ],
      [
        "2027-02-04",
        "11:00",
        "演后问答"
      ],
      [
        "2027-02-04",
        "19:30",
        ""
      ],
      [
        "2027-02-05",
        "19:30",
        ""
      ],
      [
        "2027-02-06",
        "15:00",
        ""
      ],
      [
        "2027-02-06",
        "19:30",
        ""
      ],
      [
        "2027-02-07",
        "17:00",
        ""
      ],
      [
        "2027-02-09",
        "11:00",
        ""
      ],
      [
        "2027-02-09",
        "19:30",
        ""
      ],
      [
        "2027-02-10",
        "19:30",
        ""
      ],
      [
        "2027-02-11",
        "11:00",
        ""
      ],
      [
        "2027-02-11",
        "19:30",
        ""
      ],
      [
        "2027-02-12",
        "19:30",
        ""
      ],
      [
        "2027-02-13",
        "15:00",
        ""
      ],
      [
        "2027-02-13",
        "19:30",
        ""
      ],
      [
        "2027-02-14",
        "17:00",
        ""
      ],
      [
        "2027-02-16",
        "11:00",
        "口述影像"
      ],
      [
        "2027-02-16",
        "19:30",
        ""
      ],
      [
        "2027-02-17",
        "19:30",
        ""
      ],
      [
        "2027-02-18",
        "19:30",
        ""
      ],
      [
        "2027-02-19",
        "19:30",
        "演后问答"
      ],
      [
        "2027-02-20",
        "15:00",
        "口述影像"
      ],
      [
        "2027-02-20",
        "19:30",
        ""
      ],
      [
        "2027-02-21",
        "17:00",
        ""
      ],
      [
        "2027-02-23",
        "19:30",
        ""
      ],
      [
        "2027-02-24",
        "19:30",
        ""
      ],
      [
        "2027-02-25",
        "11:00",
        ""
      ],
      [
        "2027-02-25",
        "19:30",
        ""
      ],
      [
        "2027-02-26",
        "19:30",
        ""
      ],
      [
        "2027-02-27",
        "15:00",
        ""
      ],
      [
        "2027-02-27",
        "19:30",
        ""
      ],
      [
        "2027-02-28",
        "17:00",
        ""
      ],
      [
        "2027-03-02",
        "19:30",
        ""
      ],
      [
        "2027-03-03",
        "19:30",
        ""
      ],
      [
        "2027-03-04",
        "11:00",
        ""
      ],
      [
        "2027-03-04",
        "19:30",
        ""
      ],
      [
        "2027-03-05",
        "19:30",
        ""
      ],
      [
        "2027-03-06",
        "15:00",
        ""
      ],
      [
        "2027-03-06",
        "19:30",
        ""
      ],
      [
        "2027-03-07",
        "17:00",
        ""
      ],
      [
        "2027-03-09",
        "11:00",
        ""
      ],
      [
        "2027-03-09",
        "19:30",
        ""
      ],
      [
        "2027-03-10",
        "19:30",
        "青少年免费"
      ],
      [
        "2027-03-11",
        "11:00",
        ""
      ],
      [
        "2027-03-11",
        "19:30",
        ""
      ],
      [
        "2027-03-12",
        "19:30",
        ""
      ],
      [
        "2027-03-13",
        "15:00",
        ""
      ],
      [
        "2027-03-13",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": true,
    "schedule": "按官网逐场日历列出，余票请查售票页。"
  },
  {
    "id": "ensemble-life-x-3",
    "title": "Life x 3",
    "aliases": [],
    "venue": "ensemble",
    "genre": "喜剧",
    "scale": "专业制作",
    "company": "Ensemble Theatre",
    "start": "2027-03-19",
    "end": "2027-04-18",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "90 分钟，无中场休息",
    "desc": "两位客人比约定早到一天，家里没有晚餐。雅丝米娜·雷扎让这场尴尬的聚会重演三次，每次都把两对夫妻带向不同的结局。",
    "source": "https://www.ensemble.com.au/shows/life-x-3/",
    "booking": "https://boxoffice.ensemble.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S3228%7CVENS%7CG~/WebPages/EntaWebShow/ShowPerformance.aspx",
    "bookingLabel": "官方购票",
    "access": "建议 14 岁及以上观众观看。涉及成人主题，偶有粗口。剧院设有轮椅通道和助听环路，部分场次提供口述影像。",
    "image": "https://www.ensemble.com.au/wp-content/uploads/2026/07/Ensemble2027_LIFEX3_Gareth_Davies_credit_Brett_Boardman_RGB_1920x1080.jpg",
    "imageSource": "https://www.ensemble.com.au/shows/life-x-3/",
    "imageCredit": "官方宣传图 · Ensemble Theatre",
    "evidenceUrls": [
      "https://www.ensemble.com.au/shows/life-x-3/",
      "https://www.ensemble.com.au/2027-season/"
    ],
    "sessions": [
      [
        "2027-03-19",
        "19:30",
        "Preview"
      ],
      [
        "2027-03-20",
        "14:00",
        "Preview"
      ],
      [
        "2027-03-20",
        "19:30",
        "Preview"
      ],
      [
        "2027-03-21",
        "17:00",
        "预演（核对时售罄）"
      ],
      [
        "2027-03-23",
        "11:00",
        "Sold out"
      ],
      [
        "2027-03-24",
        "20:15",
        ""
      ],
      [
        "2027-03-27",
        "16:30",
        ""
      ],
      [
        "2027-03-27",
        "20:15",
        ""
      ],
      [
        "2027-03-28",
        "17:00",
        ""
      ],
      [
        "2027-03-31",
        "20:15",
        "演后问答"
      ],
      [
        "2027-04-02",
        "18:15",
        ""
      ],
      [
        "2027-04-03",
        "13:30",
        ""
      ],
      [
        "2027-04-03",
        "18:15",
        ""
      ],
      [
        "2027-04-04",
        "17:00",
        ""
      ],
      [
        "2027-04-06",
        "20:00",
        ""
      ],
      [
        "2027-04-07",
        "11:00",
        "口述影像及问答"
      ],
      [
        "2027-04-07",
        "18:15",
        ""
      ],
      [
        "2027-04-08",
        "20:15",
        ""
      ],
      [
        "2027-04-09",
        "20:15",
        ""
      ],
      [
        "2027-04-10",
        "13:30",
        ""
      ],
      [
        "2027-04-10",
        "18:15",
        "口述影像"
      ],
      [
        "2027-04-11",
        "17:00",
        ""
      ],
      [
        "2027-04-13",
        "11:00",
        ""
      ],
      [
        "2027-04-13",
        "18:00",
        ""
      ],
      [
        "2027-04-14",
        "20:15",
        "青少年免费"
      ],
      [
        "2027-04-15",
        "11:00",
        ""
      ],
      [
        "2027-04-15",
        "18:15",
        ""
      ],
      [
        "2027-04-16",
        "20:15",
        ""
      ],
      [
        "2027-04-17",
        "13:30",
        ""
      ],
      [
        "2027-04-17",
        "18:15",
        ""
      ],
      [
        "2027-04-18",
        "14:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": true,
    "schedule": "按官网逐场日历列出，余票请查售票页。"
  },
  {
    "id": "ensemble-split-ends",
    "title": "Split Ends",
    "aliases": [],
    "venue": "ensemble",
    "genre": "喜剧",
    "scale": "专业制作",
    "company": "Ensemble Theatre",
    "start": "2027-03-30",
    "end": "2027-04-24",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "90 分钟，无中场休息",
    "desc": "在瓦拉甘巴小镇，比蒂的美发店是街坊交换秘密的地方。布里塔妮·希普韦让常客们在烫发和闲聊间，重新打量自己想过的生活。",
    "source": "https://www.ensemble.com.au/shows/split-ends/",
    "booking": "https://boxoffice.ensemble.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S3229%7CVENS%7CG~/WebPages/EntaWebShow/ShowPerformance.aspx",
    "bookingLabel": "官方购票",
    "access": "建议 12 岁及以上观众观看。涉及成人主题，含粗口。剧院设有轮椅通道和助听环路，部分场次提供口述影像。",
    "image": "https://www.ensemble.com.au/wp-content/uploads/2026/07/Ensemble2027_SPLIT_ENDS_Tom_Rodgers_Diane_Smith_credit_Brett_Boardman_RGB_1920x1080.jpg",
    "imageSource": "https://www.ensemble.com.au/shows/split-ends/",
    "imageCredit": "官方宣传图 · Ensemble Theatre",
    "evidenceUrls": [
      "https://www.ensemble.com.au/shows/split-ends/",
      "https://www.ensemble.com.au/2027-season/"
    ],
    "sessions": [
      [
        "2027-03-30",
        "19:30",
        "Preview"
      ],
      [
        "2027-03-31",
        "11:00",
        "Preview"
      ],
      [
        "2027-03-31",
        "18:15",
        "Preview"
      ],
      [
        "2027-04-02",
        "20:15",
        ""
      ],
      [
        "2027-04-03",
        "20:15",
        ""
      ],
      [
        "2027-04-04",
        "14:00",
        "Sold out"
      ],
      [
        "2027-04-06",
        "18:00",
        ""
      ],
      [
        "2027-04-07",
        "20:15",
        "演后问答"
      ],
      [
        "2027-04-08",
        "11:00",
        ""
      ],
      [
        "2027-04-08",
        "18:15",
        ""
      ],
      [
        "2027-04-09",
        "18:15",
        ""
      ],
      [
        "2027-04-10",
        "20:15",
        ""
      ],
      [
        "2027-04-11",
        "14:00",
        "Sold out"
      ],
      [
        "2027-04-13",
        "20:00",
        ""
      ],
      [
        "2027-04-14",
        "11:00",
        "口述影像"
      ],
      [
        "2027-04-14",
        "18:15",
        ""
      ],
      [
        "2027-04-15",
        "20:15",
        ""
      ],
      [
        "2027-04-16",
        "11:00",
        ""
      ],
      [
        "2027-04-16",
        "18:15",
        ""
      ],
      [
        "2027-04-17",
        "20:15",
        ""
      ],
      [
        "2027-04-18",
        "17:00",
        "口述影像"
      ],
      [
        "2027-04-20",
        "11:00",
        ""
      ],
      [
        "2027-04-20",
        "18:00",
        ""
      ],
      [
        "2027-04-21",
        "20:15",
        "青少年免费"
      ],
      [
        "2027-04-22",
        "11:00",
        ""
      ],
      [
        "2027-04-22",
        "18:15",
        ""
      ],
      [
        "2027-04-23",
        "20:15",
        ""
      ],
      [
        "2027-04-24",
        "13:30",
        "Sold out"
      ],
      [
        "2027-04-24",
        "18:15",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": true,
    "schedule": "按官网逐场日历列出，余票请查售票页。"
  },
  {
    "id": "ensemble-end-of-the-rainbow",
    "title": "End of the Rainbow",
    "aliases": [],
    "venue": "ensemble",
    "genre": "话剧",
    "scale": "专业制作",
    "company": "Ensemble Theatre",
    "start": "2027-04-30",
    "end": "2027-06-05",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "150 分钟，含中场休息",
    "desc": "1968 年的伦敦，朱迪·加兰准备在夜总会连开多场演唱会。彼得·奎尔特的舞台剧跟随她走进后台，写出她为重返舞台付出的代价。",
    "source": "https://www.ensemble.com.au/shows/end-of-the-rainbow/",
    "booking": "https://boxoffice.ensemble.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S3230%7CVENS%7CG~/WebPages/EntaWebShow/ShowPerformance.aspx",
    "bookingLabel": "官方购票",
    "access": "建议 14 岁及以上观众观看。涉及成人主题，含粗口。剧院设有轮椅通道和助听环路，部分场次提供口述影像。",
    "image": "https://www.ensemble.com.au/wp-content/uploads/2026/07/4.Ensemble2027_END_OF_THE_RAINBOW_Lucy_Maunder_credit_Brett_Boardman_1920x1080.jpg",
    "imageSource": "https://www.ensemble.com.au/shows/end-of-the-rainbow/",
    "imageCredit": "官方宣传图 · Ensemble Theatre",
    "evidenceUrls": [
      "https://www.ensemble.com.au/shows/end-of-the-rainbow/",
      "https://www.ensemble.com.au/2027-season/"
    ],
    "sessions": [
      [
        "2027-04-30",
        "19:30",
        "Preview"
      ],
      [
        "2027-05-01",
        "14:00",
        "Preview"
      ],
      [
        "2027-05-01",
        "19:30",
        "Preview"
      ],
      [
        "2027-05-02",
        "17:00",
        "Preview"
      ],
      [
        "2027-05-04",
        "11:00",
        ""
      ],
      [
        "2027-05-04",
        "19:30",
        ""
      ],
      [
        "2027-05-06",
        "19:30",
        ""
      ],
      [
        "2027-05-07",
        "19:30",
        ""
      ],
      [
        "2027-05-08",
        "15:00",
        ""
      ],
      [
        "2027-05-08",
        "19:30",
        ""
      ],
      [
        "2027-05-09",
        "17:00",
        ""
      ],
      [
        "2027-05-11",
        "19:30",
        ""
      ],
      [
        "2027-05-12",
        "19:30",
        ""
      ],
      [
        "2027-05-13",
        "11:00",
        "口述影像"
      ],
      [
        "2027-05-13",
        "19:30",
        ""
      ],
      [
        "2027-05-14",
        "19:30",
        ""
      ],
      [
        "2027-05-15",
        "15:00",
        ""
      ],
      [
        "2027-05-15",
        "19:30",
        "口述影像"
      ],
      [
        "2027-05-16",
        "17:00",
        ""
      ],
      [
        "2027-05-18",
        "19:30",
        ""
      ],
      [
        "2027-05-19",
        "19:30",
        ""
      ],
      [
        "2027-05-20",
        "11:00",
        ""
      ],
      [
        "2027-05-20",
        "19:30",
        ""
      ],
      [
        "2027-05-21",
        "19:30",
        ""
      ],
      [
        "2027-05-22",
        "15:00",
        ""
      ],
      [
        "2027-05-22",
        "19:30",
        ""
      ],
      [
        "2027-05-23",
        "17:00",
        ""
      ],
      [
        "2027-05-25",
        "11:00",
        ""
      ],
      [
        "2027-05-25",
        "19:30",
        ""
      ],
      [
        "2027-05-26",
        "19:30",
        ""
      ],
      [
        "2027-05-27",
        "19:30",
        ""
      ],
      [
        "2027-05-28",
        "19:30",
        ""
      ],
      [
        "2027-05-29",
        "15:00",
        ""
      ],
      [
        "2027-05-29",
        "19:30",
        ""
      ],
      [
        "2027-05-30",
        "17:00",
        ""
      ],
      [
        "2027-06-01",
        "11:00",
        ""
      ],
      [
        "2027-06-01",
        "19:30",
        ""
      ],
      [
        "2027-06-02",
        "19:30",
        "青少年免费"
      ],
      [
        "2027-06-03",
        "11:00",
        ""
      ],
      [
        "2027-06-03",
        "19:30",
        ""
      ],
      [
        "2027-06-04",
        "19:30",
        ""
      ],
      [
        "2027-06-05",
        "15:00",
        ""
      ],
      [
        "2027-06-05",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": true,
    "schedule": "按官网逐场日历列出，余票请查售票页。"
  },
  {
    "id": "ensemble-hedda-gabler",
    "title": "Hedda Gabler",
    "aliases": [],
    "venue": "ensemble",
    "genre": "话剧",
    "scale": "专业制作",
    "company": "Ensemble Theatre",
    "start": "2027-06-11",
    "end": "2027-07-10",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "140 分钟，含中场休息",
    "desc": "海达困在令她窒息的婚姻里，想重新掌握自己的生活。旧识归来，她开始插手别人的命运。马克·基尔默里执导易卜生的剧作。",
    "source": "https://www.ensemble.com.au/shows/hedda-gabler/",
    "booking": "https://boxoffice.ensemble.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S3231%7CVENS%7CG~/WebPages/EntaWebShow/ShowPerformance.aspx",
    "bookingLabel": "官方购票",
    "access": "建议 14 岁及以上观众观看。涉及成人主题。剧院设有轮椅通道和助听环路，部分场次提供口述影像。",
    "image": "https://www.ensemble.com.au/wp-content/uploads/2026/07/Ensemble2027_HEDDA_Janet_Anderson_credit_Brett_Boardman_RGB_1920x1080.jpg",
    "imageSource": "https://www.ensemble.com.au/shows/hedda-gabler/",
    "imageCredit": "官方宣传图 · Ensemble Theatre",
    "evidenceUrls": [
      "https://www.ensemble.com.au/shows/hedda-gabler/",
      "https://www.ensemble.com.au/2027-season/"
    ],
    "sessions": [
      [
        "2027-06-11",
        "19:30",
        "Preview"
      ],
      [
        "2027-06-12",
        "14:00",
        "Preview"
      ],
      [
        "2027-06-12",
        "19:30",
        "Preview"
      ],
      [
        "2027-06-13",
        "17:00",
        "Preview"
      ],
      [
        "2027-06-15",
        "11:00",
        ""
      ],
      [
        "2027-06-15",
        "19:30",
        ""
      ],
      [
        "2027-06-17",
        "19:30",
        ""
      ],
      [
        "2027-06-18",
        "19:30",
        ""
      ],
      [
        "2027-06-19",
        "15:00",
        ""
      ],
      [
        "2027-06-19",
        "19:30",
        ""
      ],
      [
        "2027-06-20",
        "17:00",
        ""
      ],
      [
        "2027-06-22",
        "19:30",
        ""
      ],
      [
        "2027-06-23",
        "19:30",
        ""
      ],
      [
        "2027-06-24",
        "11:00",
        ""
      ],
      [
        "2027-06-24",
        "19:30",
        ""
      ],
      [
        "2027-06-25",
        "19:30",
        ""
      ],
      [
        "2027-06-26",
        "15:00",
        ""
      ],
      [
        "2027-06-26",
        "19:30",
        ""
      ],
      [
        "2027-06-27",
        "17:00",
        ""
      ],
      [
        "2027-06-29",
        "19:30",
        ""
      ],
      [
        "2027-06-30",
        "19:30",
        ""
      ],
      [
        "2027-07-01",
        "11:00",
        "口述影像"
      ],
      [
        "2027-07-01",
        "19:30",
        ""
      ],
      [
        "2027-07-02",
        "19:30",
        ""
      ],
      [
        "2027-07-03",
        "15:00",
        "口述影像"
      ],
      [
        "2027-07-03",
        "19:30",
        ""
      ],
      [
        "2027-07-04",
        "17:00",
        ""
      ],
      [
        "2027-07-06",
        "11:00",
        ""
      ],
      [
        "2027-07-06",
        "19:30",
        ""
      ],
      [
        "2027-07-07",
        "19:30",
        "青少年免费"
      ],
      [
        "2027-07-08",
        "11:00",
        ""
      ],
      [
        "2027-07-08",
        "19:30",
        ""
      ],
      [
        "2027-07-09",
        "19:30",
        ""
      ],
      [
        "2027-07-10",
        "15:00",
        ""
      ],
      [
        "2027-07-10",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": true,
    "schedule": "按官网逐场日历列出，余票请查售票页。"
  },
  {
    "id": "ensemble-money-and-friends",
    "title": "Money and Friends",
    "aliases": [],
    "venue": "ensemble",
    "genre": "喜剧",
    "scale": "专业制作",
    "company": "Ensemble Theatre",
    "start": "2027-07-16",
    "end": "2027-08-21",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "120 分钟，含中场休息",
    "desc": "四对伴侣年年到海边度假。彼得陷入财务危机后，老友们必须决定愿意为彼此付出多少。戴维·威廉森写下这场人情考验。",
    "source": "https://www.ensemble.com.au/shows/money-and-friends/",
    "booking": "https://www.ensemble.com.au/shows/money-and-friends/",
    "bookingLabel": "剧院购票信息",
    "access": "建议 14 岁及以上观众观看。涉及成人主题，含粗口。剧院设有轮椅通道和助听环路，部分场次提供口述影像。剧院现提供下半季套票。单场开售时间请查剧院公告。",
    "image": "https://www.ensemble.com.au/wp-content/uploads/2026/07/Ensemble2027_MONEY_AND_FRIENDS_Jamie_Oxenbould_credit_Brett_Boardman_RGB_1920x1080.jpg",
    "imageSource": "https://www.ensemble.com.au/shows/money-and-friends/",
    "imageCredit": "官方宣传图 · Ensemble Theatre",
    "evidenceUrls": [
      "https://www.ensemble.com.au/shows/money-and-friends/",
      "https://www.ensemble.com.au/2027-season/"
    ],
    "sessions": [
      [
        "2027-07-16",
        "19:30",
        "Preview"
      ],
      [
        "2027-07-17",
        "14:00",
        "Preview"
      ],
      [
        "2027-07-17",
        "19:30",
        "Preview"
      ],
      [
        "2027-07-18",
        "17:00",
        "Preview"
      ],
      [
        "2027-07-20",
        "11:00",
        ""
      ],
      [
        "2027-07-20",
        "19:30",
        ""
      ],
      [
        "2027-07-22",
        "19:30",
        ""
      ],
      [
        "2027-07-23",
        "19:30",
        ""
      ],
      [
        "2027-07-24",
        "15:00",
        ""
      ],
      [
        "2027-07-24",
        "19:30",
        ""
      ],
      [
        "2027-07-25",
        "17:00",
        ""
      ],
      [
        "2027-07-27",
        "11:00",
        ""
      ],
      [
        "2027-07-27",
        "19:30",
        ""
      ],
      [
        "2027-07-28",
        "19:30",
        ""
      ],
      [
        "2027-07-29",
        "11:00",
        ""
      ],
      [
        "2027-07-29",
        "19:30",
        ""
      ],
      [
        "2027-07-30",
        "19:30",
        "演后问答"
      ],
      [
        "2027-07-31",
        "15:00",
        ""
      ],
      [
        "2027-07-31",
        "19:30",
        ""
      ],
      [
        "2027-08-01",
        "17:00",
        ""
      ],
      [
        "2027-08-03",
        "11:00",
        ""
      ],
      [
        "2027-08-03",
        "19:30",
        ""
      ],
      [
        "2027-08-04",
        "19:30",
        ""
      ],
      [
        "2027-08-05",
        "11:00",
        "口述影像"
      ],
      [
        "2027-08-05",
        "19:30",
        ""
      ],
      [
        "2027-08-06",
        "19:30",
        ""
      ],
      [
        "2027-08-07",
        "15:00",
        "口述影像"
      ],
      [
        "2027-08-07",
        "19:30",
        ""
      ],
      [
        "2027-08-08",
        "17:00",
        ""
      ],
      [
        "2027-08-10",
        "19:30",
        ""
      ],
      [
        "2027-08-11",
        "19:30",
        ""
      ],
      [
        "2027-08-12",
        "11:00",
        "演后问答"
      ],
      [
        "2027-08-12",
        "19:30",
        ""
      ],
      [
        "2027-08-13",
        "19:30",
        ""
      ],
      [
        "2027-08-14",
        "15:00",
        ""
      ],
      [
        "2027-08-14",
        "19:30",
        ""
      ],
      [
        "2027-08-15",
        "17:00",
        ""
      ],
      [
        "2027-08-17",
        "11:00",
        ""
      ],
      [
        "2027-08-17",
        "19:30",
        ""
      ],
      [
        "2027-08-18",
        "19:30",
        "青少年免费"
      ],
      [
        "2027-08-19",
        "11:00",
        ""
      ],
      [
        "2027-08-19",
        "19:30",
        ""
      ],
      [
        "2027-08-20",
        "19:30",
        ""
      ],
      [
        "2027-08-21",
        "15:00",
        ""
      ],
      [
        "2027-08-21",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": true,
    "schedule": "按官网逐场日历列出，余票请查售票页。"
  },
  {
    "id": "ensemble-bombshells-2",
    "title": "Bombshells 2",
    "aliases": [],
    "venue": "ensemble",
    "genre": "喜剧",
    "scale": "专业制作",
    "company": "Ensemble Theatre",
    "start": "2027-08-27",
    "end": "2027-09-26",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "90 分钟，无中场休息",
    "desc": "从笑脸迎人的空乘到快撑不住的母亲，莎伦·米勒奇普一人分饰五名女性，讲述她们各自生活中失去平衡的时刻。",
    "source": "https://www.ensemble.com.au/shows/bombshells-2/",
    "booking": "https://www.ensemble.com.au/shows/bombshells-2/",
    "bookingLabel": "剧院购票信息",
    "access": "建议 14 岁及以上观众观看。涉及成人主题，偶有粗口。剧院设有轮椅通道和助听环路，部分场次提供口述影像。剧院现提供下半季套票。单场开售时间请查剧院公告。",
    "image": "https://www.ensemble.com.au/wp-content/uploads/2026/07/Ensemble-2027_BOMBSHELLS_2_Sharon_Millerchip_credit_Brett_Boardman_RGB-1920x1080-1.jpg",
    "imageSource": "https://www.ensemble.com.au/shows/bombshells-2/",
    "imageCredit": "官方宣传图 · Ensemble Theatre",
    "evidenceUrls": [
      "https://www.ensemble.com.au/shows/bombshells-2/",
      "https://www.ensemble.com.au/2027-season/"
    ],
    "sessions": [
      [
        "2027-08-27",
        "19:30",
        "Preview"
      ],
      [
        "2027-08-28",
        "14:00",
        "Preview"
      ],
      [
        "2027-08-28",
        "19:30",
        "Preview"
      ],
      [
        "2027-08-29",
        "17:00",
        "Preview"
      ],
      [
        "2027-08-31",
        "11:00",
        ""
      ],
      [
        "2027-09-01",
        "19:30",
        ""
      ],
      [
        "2027-09-03",
        "19:30",
        ""
      ],
      [
        "2027-09-04",
        "16:30",
        ""
      ],
      [
        "2027-09-04",
        "20:15",
        ""
      ],
      [
        "2027-09-05",
        "13:30",
        ""
      ],
      [
        "2027-09-05",
        "17:00",
        ""
      ],
      [
        "2027-09-07",
        "20:00",
        ""
      ],
      [
        "2027-09-09",
        "11:00",
        "演后问答"
      ],
      [
        "2027-09-09",
        "18:15",
        ""
      ],
      [
        "2027-09-10",
        "20:15",
        ""
      ],
      [
        "2027-09-11",
        "13:30",
        ""
      ],
      [
        "2027-09-11",
        "18:15",
        ""
      ],
      [
        "2027-09-12",
        "17:00",
        ""
      ],
      [
        "2027-09-14",
        "11:00",
        "口述影像"
      ],
      [
        "2027-09-14",
        "18:00",
        ""
      ],
      [
        "2027-09-15",
        "20:15",
        ""
      ],
      [
        "2027-09-16",
        "20:15",
        "演后问答"
      ],
      [
        "2027-09-17",
        "18:15",
        ""
      ],
      [
        "2027-09-18",
        "13:30",
        "口述影像"
      ],
      [
        "2027-09-19",
        "17:00",
        ""
      ],
      [
        "2027-09-21",
        "11:00",
        ""
      ],
      [
        "2027-09-21",
        "18:00",
        ""
      ],
      [
        "2027-09-22",
        "20:15",
        "青少年免费"
      ],
      [
        "2027-09-23",
        "11:00",
        ""
      ],
      [
        "2027-09-23",
        "18:15",
        ""
      ],
      [
        "2027-09-24",
        "20:15",
        ""
      ],
      [
        "2027-09-25",
        "13:30",
        ""
      ],
      [
        "2027-09-26",
        "13:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": true,
    "schedule": "按官网逐场日历列出，余票请查售票页。"
  },
  {
    "id": "ensemble-the-year-in-tatters-2027-revue",
    "title": "The Year in Tatters",
    "aliases": [],
    "venue": "ensemble",
    "genre": "话剧",
    "scale": "专业制作",
    "company": "Ensemble Theatre",
    "start": "2027-09-06",
    "end": "2027-10-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "80 分钟，无中场休息",
    "desc": "《Tatters》团队重返 Ensemble，在全新的年度讽刺秀里，重访 2027 年澳大利亚文化生活的高光与尴尬时刻。",
    "source": "https://www.ensemble.com.au/shows/the-year-in-tatters-2027-revue/",
    "booking": "https://www.ensemble.com.au/shows/the-year-in-tatters-2027-revue/",
    "bookingLabel": "剧院购票信息",
    "access": "建议 14 岁及以上观众观看。涉及成人主题，偶有粗口。剧院设有轮椅通道和助听环路，部分场次提供口述影像。剧院现提供下半季套票。单场开售时间请查剧院公告。",
    "image": "https://www.ensemble.com.au/wp-content/uploads/2026/07/Ensemble2027_THE_YEAR_IN_TATTERS_2027REVUE_ChrisTaylor_MarkHumphries_AndrewHansen_EmilyTaheny_creditBrettBoardman_Dijana_Risteska_1920x1080.jpg",
    "imageSource": "https://www.ensemble.com.au/shows/the-year-in-tatters-2027-revue/",
    "imageCredit": "官方宣传图 · Ensemble Theatre",
    "evidenceUrls": [
      "https://www.ensemble.com.au/shows/the-year-in-tatters-2027-revue/",
      "https://www.ensemble.com.au/2027-season/"
    ],
    "sessions": [
      [
        "2027-09-06",
        "19:30",
        ""
      ],
      [
        "2027-09-07",
        "11:00",
        ""
      ],
      [
        "2027-09-07",
        "18:00",
        ""
      ],
      [
        "2027-09-09",
        "20:15",
        ""
      ],
      [
        "2027-09-10",
        "11:00",
        ""
      ],
      [
        "2027-09-10",
        "18:15",
        ""
      ],
      [
        "2027-09-11",
        "20:15",
        ""
      ],
      [
        "2027-09-14",
        "20:00",
        ""
      ],
      [
        "2027-09-15",
        "18:15",
        ""
      ],
      [
        "2027-09-16",
        "11:00",
        "演后问答"
      ],
      [
        "2027-09-16",
        "18:15",
        ""
      ],
      [
        "2027-09-17",
        "20:15",
        ""
      ],
      [
        "2027-09-18",
        "16:30",
        ""
      ],
      [
        "2027-09-18",
        "20:15",
        ""
      ],
      [
        "2027-09-19",
        "14:00",
        ""
      ],
      [
        "2027-09-22",
        "18:15",
        "口述影像"
      ],
      [
        "2027-09-23",
        "20:15",
        "演后问答"
      ],
      [
        "2027-09-24",
        "18:15",
        ""
      ],
      [
        "2027-09-25",
        "16:30",
        "口述影像"
      ],
      [
        "2027-09-25",
        "20:15",
        ""
      ],
      [
        "2027-09-26",
        "15:00",
        ""
      ],
      [
        "2027-09-28",
        "11:00",
        ""
      ],
      [
        "2027-09-28",
        "18:00",
        ""
      ],
      [
        "2027-09-29",
        "18:15",
        ""
      ],
      [
        "2027-09-30",
        "20:15",
        ""
      ],
      [
        "2027-10-01",
        "20:15",
        ""
      ],
      [
        "2027-10-02",
        "16:30",
        ""
      ],
      [
        "2027-10-02",
        "20:15",
        ""
      ],
      [
        "2027-10-03",
        "14:00",
        ""
      ],
      [
        "2027-10-05",
        "18:00",
        ""
      ],
      [
        "2027-10-06",
        "19:30",
        "青少年免费"
      ],
      [
        "2027-10-07",
        "11:00",
        ""
      ],
      [
        "2027-10-07",
        "19:30",
        ""
      ],
      [
        "2027-10-08",
        "19:30",
        ""
      ],
      [
        "2027-10-09",
        "16:30",
        ""
      ],
      [
        "2027-10-09",
        "20:15",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": true,
    "schedule": "按官网逐场日历列出，余票请查售票页。"
  },
  {
    "id": "ensemble-fallen-angels",
    "title": "Fallen Angels",
    "aliases": [],
    "venue": "ensemble",
    "genre": "喜剧",
    "scale": "专业制作",
    "company": "Ensemble Theatre",
    "start": "2027-10-15",
    "end": "2027-11-20",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "120 分钟，含中场休息",
    "desc": "丈夫们刚出门，两位好友就开了香槟。一名可能登门的旧情人让她们坐立难安，因为两人当年爱上的是同一个男人。",
    "source": "https://www.ensemble.com.au/shows/fallen-angels/",
    "booking": "https://www.ensemble.com.au/shows/fallen-angels/",
    "bookingLabel": "剧院购票信息",
    "access": "建议 14 岁及以上观众观看。涉及成人主题。剧院设有轮椅通道和助听环路，部分场次提供口述影像。剧院现提供下半季套票。单场开售时间请查剧院公告。",
    "image": "https://www.ensemble.com.au/wp-content/uploads/2026/07/Ensemble2027_FALLEN_ANGELS_Madeleine_Jones_Credit_Brett_Boardman_RGB_1920x1080.jpg",
    "imageSource": "https://www.ensemble.com.au/shows/fallen-angels/",
    "imageCredit": "官方宣传图 · Ensemble Theatre",
    "evidenceUrls": [
      "https://www.ensemble.com.au/shows/fallen-angels/",
      "https://www.ensemble.com.au/2027-season/"
    ],
    "sessions": [
      [
        "2027-10-15",
        "19:30",
        "Preview"
      ],
      [
        "2027-10-16",
        "14:00",
        "Preview"
      ],
      [
        "2027-10-16",
        "19:30",
        "Preview"
      ],
      [
        "2027-10-17",
        "17:00",
        "Preview"
      ],
      [
        "2027-10-19",
        "11:00",
        ""
      ],
      [
        "2027-10-19",
        "19:30",
        ""
      ],
      [
        "2027-10-21",
        "19:30",
        ""
      ],
      [
        "2027-10-22",
        "19:30",
        ""
      ],
      [
        "2027-10-23",
        "15:00",
        ""
      ],
      [
        "2027-10-23",
        "19:30",
        ""
      ],
      [
        "2027-10-24",
        "17:00",
        ""
      ],
      [
        "2027-10-26",
        "19:30",
        ""
      ],
      [
        "2027-10-27",
        "19:30",
        ""
      ],
      [
        "2027-10-28",
        "11:00",
        "口述影像"
      ],
      [
        "2027-10-28",
        "19:30",
        ""
      ],
      [
        "2027-10-29",
        "19:30",
        "演后问答"
      ],
      [
        "2027-10-30",
        "15:00",
        "口述影像"
      ],
      [
        "2027-10-30",
        "19:30",
        ""
      ],
      [
        "2027-10-31",
        "17:00",
        ""
      ],
      [
        "2027-11-02",
        "11:00",
        "演后问答"
      ],
      [
        "2027-11-02",
        "19:30",
        ""
      ],
      [
        "2027-11-03",
        "20:00",
        ""
      ],
      [
        "2027-11-04",
        "19:30",
        ""
      ],
      [
        "2027-11-05",
        "19:30",
        ""
      ],
      [
        "2027-11-06",
        "15:00",
        ""
      ],
      [
        "2027-11-06",
        "19:30",
        ""
      ],
      [
        "2027-11-07",
        "17:00",
        ""
      ],
      [
        "2027-11-09",
        "19:30",
        ""
      ],
      [
        "2027-11-10",
        "19:30",
        ""
      ],
      [
        "2027-11-11",
        "11:00",
        ""
      ],
      [
        "2027-11-11",
        "19:30",
        ""
      ],
      [
        "2027-11-12",
        "19:30",
        ""
      ],
      [
        "2027-11-13",
        "15:00",
        ""
      ],
      [
        "2027-11-13",
        "19:30",
        ""
      ],
      [
        "2027-11-14",
        "17:00",
        ""
      ],
      [
        "2027-11-16",
        "11:00",
        ""
      ],
      [
        "2027-11-16",
        "19:30",
        ""
      ],
      [
        "2027-11-17",
        "19:30",
        "青少年免费"
      ],
      [
        "2027-11-18",
        "11:00",
        ""
      ],
      [
        "2027-11-18",
        "19:30",
        ""
      ],
      [
        "2027-11-19",
        "19:30",
        ""
      ],
      [
        "2027-11-20",
        "15:00",
        ""
      ],
      [
        "2027-11-20",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": true,
    "schedule": "按官网逐场日历列出，余票请查售票页。"
  },
  {
    "id": "ensemble-joyful-and-triumphant",
    "title": "Joyful and Triumphant",
    "aliases": [],
    "venue": "ensemble",
    "genre": "话剧",
    "scale": "专业制作",
    "company": "Ensemble Theatre",
    "start": "2027-11-26",
    "end": "2028-01-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "155 分钟，含中场休息",
    "desc": "比肖普一家每年圣诞节都聚在一起。罗伯特·洛德用跨越四十年的家庭聚会，写出亲人之间的摩擦、牵挂与变化。",
    "source": "https://www.ensemble.com.au/shows/joyful-and-triumphant/",
    "booking": "https://www.ensemble.com.au/shows/joyful-and-triumphant/",
    "bookingLabel": "剧院购票信息",
    "access": "建议 12 岁及以上观众观看。涉及成人主题，偶有粗口。剧院设有轮椅通道和助听环路，部分场次提供口述影像。剧院现提供下半季套票。单场开售时间请查剧院公告。",
    "image": "https://www.ensemble.com.au/wp-content/uploads/2026/07/Ensemble2027_JOYFUL_AND_TRIUMPHANT_Rebecca_Massey_credit_Brett_Boardman_RGB_1920x1080.jpg",
    "imageSource": "https://www.ensemble.com.au/shows/joyful-and-triumphant/",
    "imageCredit": "官方宣传图 · Ensemble Theatre",
    "evidenceUrls": [
      "https://www.ensemble.com.au/shows/joyful-and-triumphant/",
      "https://www.ensemble.com.au/2027-season/"
    ],
    "sessions": [
      [
        "2027-11-26",
        "19:30",
        "Preview"
      ],
      [
        "2027-11-27",
        "14:00",
        "Preview"
      ],
      [
        "2027-11-27",
        "19:30",
        "Preview"
      ],
      [
        "2027-11-28",
        "17:00",
        "Preview"
      ],
      [
        "2027-11-30",
        "11:00",
        ""
      ],
      [
        "2027-11-30",
        "19:30",
        ""
      ],
      [
        "2027-12-02",
        "19:30",
        ""
      ],
      [
        "2027-12-03",
        "19:30",
        ""
      ],
      [
        "2027-12-04",
        "15:00",
        ""
      ],
      [
        "2027-12-04",
        "19:30",
        ""
      ],
      [
        "2027-12-05",
        "17:00",
        ""
      ],
      [
        "2027-12-07",
        "11:00",
        "演后问答"
      ],
      [
        "2027-12-07",
        "19:30",
        ""
      ],
      [
        "2027-12-08",
        "19:30",
        ""
      ],
      [
        "2027-12-09",
        "11:00",
        ""
      ],
      [
        "2027-12-09",
        "19:30",
        ""
      ],
      [
        "2027-12-10",
        "19:30",
        ""
      ],
      [
        "2027-12-11",
        "15:00",
        ""
      ],
      [
        "2027-12-11",
        "19:30",
        ""
      ],
      [
        "2027-12-12",
        "17:00",
        ""
      ],
      [
        "2027-12-14",
        "19:30",
        ""
      ],
      [
        "2027-12-15",
        "19:30",
        ""
      ],
      [
        "2027-12-16",
        "11:00",
        "口述影像"
      ],
      [
        "2027-12-16",
        "19:30",
        ""
      ],
      [
        "2027-12-17",
        "19:30",
        "演后问答"
      ],
      [
        "2027-12-18",
        "15:00",
        "口述影像"
      ],
      [
        "2027-12-18",
        "19:30",
        ""
      ],
      [
        "2027-12-19",
        "17:00",
        ""
      ],
      [
        "2027-12-21",
        "11:00",
        ""
      ],
      [
        "2027-12-21",
        "19:30",
        ""
      ],
      [
        "2027-12-22",
        "19:30",
        ""
      ],
      [
        "2027-12-23",
        "11:00",
        ""
      ],
      [
        "2027-12-23",
        "19:30",
        ""
      ],
      [
        "2027-12-28",
        "11:00",
        ""
      ],
      [
        "2027-12-28",
        "19:30",
        ""
      ],
      [
        "2027-12-29",
        "19:30",
        ""
      ],
      [
        "2027-12-30",
        "11:00",
        ""
      ],
      [
        "2027-12-30",
        "19:30",
        ""
      ],
      [
        "2028-01-02",
        "17:00",
        ""
      ],
      [
        "2028-01-04",
        "11:00",
        ""
      ],
      [
        "2028-01-04",
        "19:30",
        ""
      ],
      [
        "2028-01-05",
        "19:30",
        "青少年免费"
      ],
      [
        "2028-01-06",
        "19:30",
        ""
      ],
      [
        "2028-01-07",
        "19:30",
        ""
      ],
      [
        "2028-01-08",
        "15:00",
        ""
      ],
      [
        "2028-01-08",
        "19:30",
        ""
      ],
      [
        "2028-01-09",
        "17:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": true,
    "schedule": "按官网逐场日历列出，余票请查售票页。"
  },
  {
    "id": "kxt-wolfie-2027",
    "title": "Wolfie",
    "aliases": [],
    "venue": "kxt",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "Virginia Plain",
    "start": "2027-01-29",
    "end": "2027-02-13",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "售票日历所列时段为 90 分钟",
    "desc": "双胞胎 Z 和 A 出生后便分开，一个被人收养，另一个由狼养大。罗斯·威利斯把姐妹俩的记忆碎片拼成一则黑色童话。",
    "source": "https://www.kingsxtheatre.com/wolfie",
    "booking": "https://events.humanitix.com/wolfie",
    "bookingLabel": "官方购票",
    "access": "剧场与前厅均可通行轮椅，如需协助请提前联系 KXT。迟到者不得入场。",
    "image": "https://images.squarespace-cdn.com/content/v1/562b0be5e4b016f977a80f88/a25f371f-64e1-4858-99f6-50a869b02c87/Wolfie.png",
    "imageSource": "https://www.kingsxtheatre.com/wolfie",
    "imageCredit": "官方宣传图 · Virginia Plain",
    "evidenceUrls": [
      "https://www.kingsxtheatre.com/wolfie",
      "https://www.kingsxtheatre.com/summer-season-2027",
      "https://events.humanitix.com/wolfie"
    ],
    "sessions": [
      [
        "2027-01-29",
        "19:30",
        ""
      ],
      [
        "2027-01-30",
        "19:30",
        ""
      ],
      [
        "2027-01-31",
        "17:00",
        ""
      ],
      [
        "2027-02-02",
        "19:30",
        ""
      ],
      [
        "2027-02-03",
        "19:30",
        ""
      ],
      [
        "2027-02-04",
        "19:30",
        ""
      ],
      [
        "2027-02-05",
        "19:30",
        ""
      ],
      [
        "2027-02-06",
        "19:30",
        ""
      ],
      [
        "2027-02-07",
        "17:00",
        ""
      ],
      [
        "2027-02-09",
        "19:30",
        ""
      ],
      [
        "2027-02-10",
        "19:30",
        ""
      ],
      [
        "2027-02-11",
        "19:30",
        ""
      ],
      [
        "2027-02-12",
        "19:30",
        ""
      ],
      [
        "2027-02-13",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": true,
    "schedule": "按官网逐场日历列出，余票请查售票页。"
  },
  {
    "id": "kxt-the-flesh-2027",
    "title": "The Flesh",
    "aliases": [],
    "venue": "kxt",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "KXT on Broadway",
    "start": "2027-02-19",
    "end": "2027-03-06",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "售票日历所列时段为 90 分钟",
    "desc": "帕特和伴侣西比尔熬过数月的癌症治疗。前任弗里达带来一本声称能治病的书，意外牵出帕特家族的秘密。",
    "source": "https://www.kingsxtheatre.com/the-flesh",
    "booking": "https://events.humanitix.com/the-flesh",
    "bookingLabel": "官方购票",
    "access": "剧场与前厅均可通行轮椅，如需协助请提前联系 KXT。迟到者不得入场。",
    "image": "https://images.squarespace-cdn.com/content/v1/562b0be5e4b016f977a80f88/739abfd0-c71b-48b5-84e6-d8044dc266d5/The+Flesh+%282%29.png",
    "imageSource": "https://www.kingsxtheatre.com/the-flesh",
    "imageCredit": "官方宣传图 · KXT on Broadway",
    "evidenceUrls": [
      "https://www.kingsxtheatre.com/the-flesh",
      "https://www.kingsxtheatre.com/summer-season-2027",
      "https://events.humanitix.com/the-flesh"
    ],
    "sessions": [
      [
        "2027-02-19",
        "19:30",
        ""
      ],
      [
        "2027-02-20",
        "19:30",
        ""
      ],
      [
        "2027-02-21",
        "17:00",
        ""
      ],
      [
        "2027-02-23",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": false,
    "schedule": "仅列出官方已逐场公布的时间，请向剧院确认其余安排。"
  },
  {
    "id": "kxt-bogqueen-2027",
    "title": "Bogqueen",
    "aliases": [],
    "venue": "kxt",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "Good Time Theatrics",
    "start": "2027-03-12",
    "end": "2027-03-20",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "此处列出的 3 场预演各安排 90 分钟",
    "desc": "旱灾进入第三年，刚搬到坎纳穆拉的莫迪决定成为镇上的第一位变装国王。在格蕾丝·威尔逊的剧作中，舞台成了莫迪发声的地方。",
    "source": "https://www.kingsxtheatre.com/bogqueen",
    "booking": "https://events.humanitix.com/bogqueen",
    "bookingLabel": "官方购票",
    "access": "剧场与前厅均可通行轮椅，如需协助请提前联系 KXT。迟到者不得入场。",
    "image": "https://images.squarespace-cdn.com/content/v1/562b0be5e4b016f977a80f88/4a8457f4-81ea-4dd4-b698-f994af97935c/03+Bogqueen.png",
    "imageSource": "https://www.kingsxtheatre.com/bogqueen",
    "imageCredit": "官方宣传图 · Good Time Theatrics",
    "evidenceUrls": [
      "https://www.kingsxtheatre.com/bogqueen",
      "https://www.kingsxtheatre.com/summer-season-2027",
      "https://events.humanitix.com/bogqueen"
    ],
    "sessions": [
      [
        "2027-03-12",
        "19:30",
        ""
      ],
      [
        "2027-03-13",
        "19:30",
        ""
      ],
      [
        "2027-03-14",
        "17:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": false,
    "schedule": "仅列出官方已逐场公布的时间，请向剧院确认其余安排。"
  },
  {
    "id": "jonathan-pie-enmore",
    "title": "Jonathan Pie",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Bohm Presents",
    "start": "2027-02-23",
    "end": "2027-02-23",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "虚构记者乔纳森·派把镜头外的牢骚带上舞台，借一场末日生存指南，调侃政治、气候危机和人工智能。",
    "source": "https://www.enmoretheatre.com.au/event/jonathan-pie/",
    "booking": "https://premier.ticketek.com.au/events/JTHANPIE27/venues/NMO/performances/ENMO2027655BP",
    "bookingLabel": "官方购票",
    "access": "无障碍席位有限，请提前联系 Enmore Theatre 售票处。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/11/Ticketek_2340x765_TEXTFREE_.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/jonathan-pie/",
    "imageCredit": "官方宣传图 · Bohm Presents",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/jonathan-pie/",
      "https://www.bohmpresents.com/current-events/show/jonathan-pie-2",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-02-23",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-26",
    "sessionsComplete": true,
    "schedule": "按官网逐场日历列出，余票请查售票页。"
  }
]);

VENUES.push({
  "id": "seymour",
  "name": "Seymour Centre",
  "area": "Chippendale",
  "region": "内南区",
  "address": "Cnr City Rd and Cleveland St, Chippendale NSW 2008",
  "url": "https://www.seymourcentre.com/visit/location-transport/",
  "programme": "https://www.seymourcentre.com/what-s-on/theatre/",
  "note": "悉尼大学的表演艺术中心。请按演出详情前往 Everest 或 Reginald 剧场。"
});
SHOWS.push(...[
  {
    "id": "phive-the-boy-who-found-his-way-home-2027",
    "title": "The Boy Who Found His Way Home",
    "aliases": [],
    "venue": "phive",
    "genre": "亲子剧",
    "scale": "专业制作",
    "company": "Grin & Tonic Theatre Troupe",
    "start": "2027-01-11",
    "end": "2027-01-12",
    "price": 25,
    "priceText": "A$25 起",
    "duration": "约 60 分钟，无中场休息",
    "desc": "习惯了城市生活的伊奥塔莫回到托雷斯海峡。当地钓鱼比赛开锣，他既要应付爱打趣的阿姨们，也要重新认识自己的家人和文化。",
    "source": "https://riversideparramatta.com.au/whats-on/the-boy-who-found-his-way-home/",
    "booking": "https://boxoffice.riversideparramatta.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S9128%7CP49228%7CVPHI%7CG~/WEBPAGES/EntaWebShow/ShowCalendar.aspx&colour=EE5340",
    "bookingLabel": "官方购票",
    "access": "6 岁以上。涉及亲人离世，含少量粗口和舞台烟雾。 设有助听设备和无障碍通道。",
    "image": "https://riversideparramatta.com.au/wp-content/uploads/2026/10/The-Boy-Who-Found-His-Way-Home-WEB-760x560-1.jpg",
    "imageSource": "https://riversideparramatta.com.au/whats-on/the-boy-who-found-his-way-home/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://riversideparramatta.com.au/whats-on/the-boy-who-found-his-way-home/",
      "https://riversideparramatta.com.au/event-campaign/summer-season/",
      "https://riversideparramatta.com.au/your-visit/getting-to-live-at-phive/"
    ],
    "sessions": [
      [
        "2027-01-11",
        "19:00",
        ""
      ],
      [
        "2027-01-12",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "PHIVE · 以剧院公布的逐场时间为准。"
  },
  {
    "id": "phive-the-quizzical-mr-jeff-2027",
    "title": "The Quizzical Mr Jeff",
    "aliases": [],
    "venue": "phive",
    "genre": "马戏",
    "scale": "独立制作",
    "company": "Wordsworth Productions",
    "start": "2027-01-13",
    "end": "2027-01-16",
    "price": 25,
    "priceText": "A$25 起",
    "duration": "约 60 分钟，无中场休息",
    "desc": "杰夫先生把呼啦圈、物件杂耍和魔术编成一场喜剧。观众刚以为看穿了诀窍，手里的道具又不听重力使唤了。",
    "source": "https://riversideparramatta.com.au/whats-on/the-quizzical-mr-jeff/",
    "booking": "https://boxoffice.riversideparramatta.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S9110%7CP49190%7CVPHI%7CG~/WEBPAGES/EntaWebShow/ShowCalendar.aspx&colour=EE5340",
    "bookingLabel": "官方购票",
    "access": "适合 5 岁以上儿童。 设有助听设备和无障碍通道。",
    "image": "https://riversideparramatta.com.au/wp-content/uploads/2026/09/Mr-Jeff-WEB-760x560-1.jpg",
    "imageSource": "https://riversideparramatta.com.au/whats-on/the-quizzical-mr-jeff/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://riversideparramatta.com.au/whats-on/the-quizzical-mr-jeff/",
      "https://riversideparramatta.com.au/event-campaign/summer-season/",
      "https://riversideparramatta.com.au/your-visit/getting-to-live-at-phive/"
    ],
    "sessions": [
      [
        "2027-01-13",
        "18:00",
        ""
      ],
      [
        "2027-01-14",
        "10:15",
        ""
      ],
      [
        "2027-01-14",
        "13:00",
        ""
      ],
      [
        "2027-01-15",
        "10:15",
        ""
      ],
      [
        "2027-01-15",
        "13:00",
        ""
      ],
      [
        "2027-01-16",
        "10:15",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "PHIVE · 以剧院公布的逐场时间为准。"
  },
  {
    "id": "phive-goat-yarns-a-lunar-new-year-festival-2027",
    "title": "Goat Yarns",
    "aliases": [],
    "venue": "phive",
    "genre": "话剧",
    "scale": "专业制作",
    "company": "National Theatre of Parramatta / Slanted Theatre",
    "start": "2027-02-03",
    "end": "2027-02-04",
    "price": 25,
    "priceText": "A$25",
    "duration": "约 90 分钟，无中场休息",
    "desc": "为迎接农历羊年，帕拉马塔国家剧院与 Slanted Theatre 邀请亚裔澳大利亚创作者，用两个夜晚讲述跨越世代的生活故事。",
    "source": "https://riversideparramatta.com.au/whats-on/goat-yarns-a-lunar-new-year-festival/",
    "booking": "https://boxoffice.riversideparramatta.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S9156%7CP49375%7CVPHI%7CG~/WEBPAGES/EntaWebShow/ShowCalendar.aspx&colour=EE5340",
    "bookingLabel": "官方购票",
    "access": "含成人内容。 设有助听设备和无障碍通道。",
    "image": "https://riversideparramatta.com.au/wp-content/uploads/2026/10/Goat-Yarns-WEB-760x560-1.jpg",
    "imageSource": "https://riversideparramatta.com.au/whats-on/goat-yarns-a-lunar-new-year-festival/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://riversideparramatta.com.au/whats-on/goat-yarns-a-lunar-new-year-festival/",
      "https://riversideparramatta.com.au/event-campaign/summer-season/",
      "https://riversideparramatta.com.au/your-visit/getting-to-live-at-phive/"
    ],
    "sessions": [
      [
        "2027-02-03",
        "19:00",
        ""
      ],
      [
        "2027-02-04",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "PHIVE · 以剧院公布的逐场时间为准。"
  },
  {
    "id": "phive-raw-comedy-2027",
    "title": "RAW Comedy 2027",
    "aliases": [],
    "venue": "phive",
    "genre": "喜剧",
    "scale": "专业制作",
    "company": "Riverside Theatres",
    "start": "2027-02-05",
    "end": "2027-02-05",
    "price": 20,
    "priceText": "A$20",
    "duration": "约 120 分钟，含中场休息",
    "desc": "澳大利亚新人喜剧比赛来到帕拉马塔。参赛者轮番上台，用自己的新段子争取晋级。",
    "source": "https://riversideparramatta.com.au/whats-on/raw-comedy/",
    "booking": "https://boxoffice.riversideparramatta.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S9132%7CP49239%7CVPHI%7CG~/WEBPAGES/EntaWebShow/ShowCalendar.aspx&colour=EE5340",
    "bookingLabel": "官方购票",
    "access": "含粗口及成人内容。 设有助听设备和无障碍通道。",
    "image": "https://riversideparramatta.com.au/wp-content/uploads/2026/10/RAW2_760x560.jpg",
    "imageSource": "https://riversideparramatta.com.au/whats-on/raw-comedy/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://riversideparramatta.com.au/whats-on/raw-comedy/",
      "https://riversideparramatta.com.au/event-campaign/summer-season/",
      "https://riversideparramatta.com.au/your-visit/getting-to-live-at-phive/"
    ],
    "sessions": [
      [
        "2027-02-05",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "PHIVE · 以剧院公布的逐场时间为准。"
  },
  {
    "id": "phive-peter-allen-not-the-boy-next-door-2027",
    "title": "Peter Allen: Not The Boy Next Door",
    "aliases": [],
    "venue": "phive",
    "genre": "卡巴莱",
    "scale": "专业制作",
    "company": "Hayes Theatre Co",
    "start": "2027-02-10",
    "end": "2027-02-14",
    "price": 75,
    "priceText": "A$75 起",
    "duration": "约 75 分钟，无中场休息",
    "desc": "四位歌手和史蒂文·克雷默带领的现场乐队重访彼得·艾伦的作品。海斯剧团把这场歌舞秀带到帕拉马塔，这是 PHIVE 站的演期。",
    "source": "https://riversideparramatta.com.au/whats-on/peter-allen-not-the-boy-next-door/",
    "booking": "https://boxoffice.riversideparramatta.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S9131%7CP49232%7CVPHI%7CG~/WEBPAGES/EntaWebShow/ShowCalendar.aspx&colour=EE5340",
    "bookingLabel": "官方购票",
    "access": "2 月 11 日晚 7:30 场有开放字幕。使用频闪灯光。 设有助听设备和无障碍通道。",
    "image": "https://riversideparramatta.com.au/wp-content/uploads/2026/10/PA27_760x560.jpg",
    "imageSource": "https://riversideparramatta.com.au/whats-on/peter-allen-not-the-boy-next-door/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://riversideparramatta.com.au/whats-on/peter-allen-not-the-boy-next-door/",
      "https://riversideparramatta.com.au/event-campaign/summer-season/",
      "https://riversideparramatta.com.au/your-visit/getting-to-live-at-phive/"
    ],
    "sessions": [
      [
        "2027-02-10",
        "19:30",
        ""
      ],
      [
        "2027-02-11",
        "14:00",
        ""
      ],
      [
        "2027-02-11",
        "19:30",
        "开放字幕"
      ],
      [
        "2027-02-12",
        "19:30",
        ""
      ],
      [
        "2027-02-13",
        "14:00",
        ""
      ],
      [
        "2027-02-13",
        "19:30",
        ""
      ],
      [
        "2027-02-14",
        "14:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "PHIVE · 以剧院公布的逐场时间为准。"
  },
  {
    "id": "phive-slurs-from-the-heart-2027",
    "title": "Slurs From The Heart",
    "aliases": [],
    "venue": "phive",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "Asfour Pictures",
    "start": "2027-02-17",
    "end": "2027-02-20",
    "price": 35,
    "priceText": "A$35 起",
    "duration": "约 80 分钟，无中场休息",
    "desc": "加布里埃尔和热纳维耶芙合住一间公寓，始终说不清彼此的关系。第三位室友米拉是两人的心声，住在笼子里，却最敢讲真话。",
    "source": "https://riversideparramatta.com.au/whats-on/slurs-from-the-heart/",
    "booking": "https://boxoffice.riversideparramatta.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S9139%7CP49246%7CVPHI%7CG~/WEBPAGES/EntaWebShow/ShowCalendar.aspx&colour=EE5340",
    "bookingLabel": "官方购票",
    "access": "含强烈粗口和成人内容。 设有助听设备和无障碍通道。",
    "image": "https://riversideparramatta.com.au/wp-content/uploads/2026/10/Slurs-from-the-Heart-WEB-760x560-1.jpg",
    "imageSource": "https://riversideparramatta.com.au/whats-on/slurs-from-the-heart/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://riversideparramatta.com.au/whats-on/slurs-from-the-heart/",
      "https://riversideparramatta.com.au/event-campaign/summer-season/",
      "https://riversideparramatta.com.au/your-visit/getting-to-live-at-phive/"
    ],
    "sessions": [
      [
        "2027-02-17",
        "19:00",
        ""
      ],
      [
        "2027-02-18",
        "19:00",
        ""
      ],
      [
        "2027-02-19",
        "19:00",
        ""
      ],
      [
        "2027-02-20",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "PHIVE · 以剧院公布的逐场时间为准。"
  },
  {
    "id": "phive-its-iconic-2027",
    "title": "ITS Iconic",
    "aliases": [],
    "venue": "phive",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Improv Theatre Sydney / Riverside Theatres",
    "start": "2027-02-25",
    "end": "2027-02-25",
    "price": 25,
    "priceText": "A$25",
    "duration": "约 90 分钟，无中场休息",
    "desc": "悉尼即兴剧团的酷儿演员从萨福到海莉·清子等偶像身上汲取灵感，即兴演出一场跨越时代的喜剧。",
    "source": "https://riversideparramatta.com.au/whats-on/its-iconic/",
    "booking": "https://boxoffice.riversideparramatta.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S9133%7CP49240%7CVPHI%7CG~/WEBPAGES/EntaWebShow/ShowCalendar.aspx&colour=EE5340",
    "bookingLabel": "官方购票",
    "access": "含粗口和成人内容。 设有助听设备和无障碍通道。",
    "image": "https://riversideparramatta.com.au/wp-content/uploads/2026/10/ITS-Iconic-WEB-760x560-1.png",
    "imageSource": "https://riversideparramatta.com.au/whats-on/its-iconic/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://riversideparramatta.com.au/whats-on/its-iconic/",
      "https://riversideparramatta.com.au/event-campaign/summer-season/",
      "https://riversideparramatta.com.au/your-visit/getting-to-live-at-phive/"
    ],
    "sessions": [
      [
        "2027-02-25",
        "17:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "PHIVE · 以剧院公布的逐场时间为准。"
  },
  {
    "id": "phive-a-beginners-guide-to-ancient-egypt-2027",
    "title": "A Beginner’s Guide to Ancient Egypt",
    "aliases": [],
    "venue": "phive",
    "genre": "喜剧",
    "scale": "专业制作",
    "company": "Riverside Theatres / AJ Lamarque",
    "start": "2027-02-26",
    "end": "2027-02-26",
    "price": 33,
    "priceText": "A$33 起",
    "duration": "约 60 分钟，无中场休息",
    "desc": "喜剧演员兼业余埃及学爱好者 AJ 拉马克开了一堂特别的历史课，从金字塔、象形文字一路聊到古埃及的丧葬风俗。",
    "source": "https://riversideparramatta.com.au/whats-on/a-beginners-guide-to-ancient-egypt/",
    "booking": "https://boxoffice.riversideparramatta.com.au/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S9122%7CP49215%7CVPHI%7CG~/WEBPAGES/EntaWebShow/ShowCalendar.aspx&colour=EE5340",
    "bookingLabel": "官方购票",
    "access": "含粗口和成人内容。 设有助听设备和无障碍通道。",
    "image": "https://riversideparramatta.com.au/wp-content/uploads/2026/09/ABeginnersGuide-WEB-760x560-1.jpg",
    "imageSource": "https://riversideparramatta.com.au/whats-on/a-beginners-guide-to-ancient-egypt/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://riversideparramatta.com.au/whats-on/a-beginners-guide-to-ancient-egypt/",
      "https://riversideparramatta.com.au/event-campaign/summer-season/",
      "https://riversideparramatta.com.au/your-visit/getting-to-live-at-phive/"
    ],
    "sessions": [
      [
        "2027-02-26",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "PHIVE · 以剧院公布的逐场时间为准。"
  },
  {
    "id": "seymour-truck-driver-2027",
    "title": "Truck Driver",
    "aliases": [],
    "venue": "seymour",
    "genre": "话剧",
    "scale": "专业制作",
    "company": "Soft Tread Productions / Sydney Festival",
    "start": "2027-01-19",
    "end": "2027-01-23",
    "price": 59.9,
    "priceText": "A$59.90 · A 区",
    "duration": "约 95 分钟，无中场休息",
    "desc": "跟随卡车司机贝夫穿越澳大利亚内陆。漫长公路上，他一边开车一边讲辛辣笑话，也说出自己面对家乡巨变时的孤独。",
    "source": "https://www.seymourcentre.com/event/truck-driver/",
    "booking": "https://booknow.seymourcentre.com/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S718%7CRINT%7CVET%7CG~/WEBPAGES/EntaWebShow/ShowDatesCombo.aspx",
    "bookingLabel": "官方购票",
    "access": "Everest Theatre。建议 15 岁以上。含强烈粗口、闪光、毒品及性话题。",
    "image": "https://www.seymourcentre.com/media/zelflict/1200x630-truck-driver-1.png?mode=pad&width=1200&height=630",
    "imageSource": "https://www.seymourcentre.com/event/truck-driver/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://www.seymourcentre.com/event/truck-driver/",
      "https://www.seymourcentre.com/what-s-on/theatre/",
      "https://www.seymourcentre.com/visit/location-transport/"
    ],
    "sessions": [
      [
        "2027-01-19",
        "19:00",
        ""
      ],
      [
        "2027-01-20",
        "18:30",
        ""
      ],
      [
        "2027-01-21",
        "18:30",
        "演后问答"
      ],
      [
        "2027-01-22",
        "18:30",
        ""
      ],
      [
        "2027-01-23",
        "14:00",
        ""
      ],
      [
        "2027-01-23",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Everest Theatre · 以剧院公布的逐场时间为准。",
    "festival": "Sydney Festival"
  },
  {
    "id": "seymour-statues-2027",
    "title": "Statues",
    "aliases": [],
    "venue": "seymour",
    "genre": "话剧",
    "scale": "专业制作",
    "company": "Seymour / Little Goat Arts & Entertainment",
    "start": "2027-02-18",
    "end": "2027-03-13",
    "price": 41,
    "priceText": "预演 A$41，周二至周四全票 A$59",
    "duration": "约 75 分钟，无中场休息",
    "desc": "父亲穆斯塔法去世后，优素福找到一盒旧磁带。那个平日沉默寡言的男人，竟曾在上世纪九十年代的伦敦和好友组队说唱，做过明星梦。",
    "source": "https://www.seymourcentre.com/event/statues/",
    "booking": "https://booknow.seymourcentre.com/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S721%7CRINT%7CVREG%7CG~/WEBPAGES/EntaWebShow/ShowDatesCombo.aspx",
    "bookingLabel": "官方购票",
    "access": "Reginald Theatre。建议 15 岁以上。涉及丧亲、暴力、种族歧视和心理健康，含烟雾及突发音效。",
    "image": "https://www.seymourcentre.com/media/nabdmxub/statues-3-a.png?mode=pad&width=1200&height=630",
    "imageSource": "https://www.seymourcentre.com/event/statues/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://www.seymourcentre.com/event/statues/",
      "https://www.seymourcentre.com/what-s-on/theatre/",
      "https://www.seymourcentre.com/visit/location-transport/"
    ],
    "sessions": [
      [
        "2027-02-18",
        "19:30",
        "预演"
      ],
      [
        "2027-02-19",
        "19:30",
        "预演"
      ],
      [
        "2027-02-20",
        "19:30",
        ""
      ],
      [
        "2027-02-23",
        "18:30",
        ""
      ],
      [
        "2027-02-24",
        "19:30",
        ""
      ],
      [
        "2027-02-25",
        "19:30",
        ""
      ],
      [
        "2027-02-26",
        "19:30",
        ""
      ],
      [
        "2027-02-27",
        "14:00",
        ""
      ],
      [
        "2027-02-27",
        "19:30",
        ""
      ],
      [
        "2027-03-02",
        "18:30",
        ""
      ],
      [
        "2027-03-03",
        "19:30",
        ""
      ],
      [
        "2027-03-04",
        "19:30",
        ""
      ],
      [
        "2027-03-05",
        "19:30",
        ""
      ],
      [
        "2027-03-06",
        "14:00",
        ""
      ],
      [
        "2027-03-06",
        "19:30",
        ""
      ],
      [
        "2027-03-09",
        "18:30",
        ""
      ],
      [
        "2027-03-10",
        "19:30",
        ""
      ],
      [
        "2027-03-11",
        "19:30",
        ""
      ],
      [
        "2027-03-12",
        "19:30",
        ""
      ],
      [
        "2027-03-13",
        "14:00",
        ""
      ],
      [
        "2027-03-13",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Reginald Theatre · 以剧院公布的逐场时间为准。"
  },
  {
    "id": "seymour-black-is-the-color-of-my-voice-2027",
    "title": "Black Is the Color of My Voice",
    "aliases": [],
    "venue": "seymour",
    "genre": "话剧",
    "scale": "专业制作",
    "company": "James Seabright / Apphia Campbell",
    "start": "2027-02-24",
    "end": "2027-02-27",
    "price": 50,
    "priceText": "A$50 · B 区",
    "duration": "约 75 分钟，无中场休息",
    "desc": "阿菲娅·坎贝尔以妮娜·西蒙的经历为灵感，饰演一位刚失去父亲的歌手兼民权活动家。她在回忆和现场演唱中回望自己的选择。",
    "source": "https://www.seymourcentre.com/event/black-is-the-color-of-my-voice/",
    "booking": "https://booknow.seymourcentre.com/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S509%7CRINT%7CVET%7CG~/WEBPAGES/EntaWebShow/ShowDatesCombo.aspx",
    "bookingLabel": "官方购票",
    "access": "Everest Theatre。建议 12 岁以上。含枪声音效。",
    "image": "https://www.seymourcentre.com/media/v0qlbuyr/bitcomv_1080x1080px.jpg?mode=pad&width=1200&height=630",
    "imageSource": "https://www.seymourcentre.com/event/black-is-the-color-of-my-voice/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://www.seymourcentre.com/event/black-is-the-color-of-my-voice/",
      "https://www.seymourcentre.com/what-s-on/theatre/",
      "https://www.seymourcentre.com/visit/location-transport/"
    ],
    "sessions": [
      [
        "2027-02-24",
        "19:30",
        ""
      ],
      [
        "2027-02-25",
        "19:30",
        ""
      ],
      [
        "2027-02-26",
        "19:30",
        ""
      ],
      [
        "2027-02-27",
        "14:30",
        ""
      ],
      [
        "2027-02-27",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Everest Theatre · 以剧院公布的逐场时间为准。"
  },
  {
    "id": "seymour-a-month-in-the-country-2027",
    "title": "A Month in the Country",
    "aliases": [],
    "venue": "seymour",
    "genre": "话剧",
    "scale": "专业制作",
    "company": "Seymour / Secret House",
    "start": "2027-07-08",
    "end": "2027-07-31",
    "price": 41,
    "priceText": "预演 A$41，周二至周四全票 A$59",
    "duration": "约 150 分钟，含中场休息",
    "desc": "一位年轻家庭教师来到乡间庄园，原本百无聊赖的夏天顿时充满试探与嫉妒。布赖恩·弗里尔根据屠格涅夫的剧作改编。",
    "source": "https://www.seymourcentre.com/event/a-month-in-the-country/",
    "booking": "https://booknow.seymourcentre.com/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S722%7CRINT%7CVREG%7CG~/WEBPAGES/EntaWebShow/ShowDatesCombo.aspx",
    "bookingLabel": "官方购票",
    "access": "Reginald Theatre。建议 12 岁以上。",
    "image": "https://www.seymourcentre.com/media/0wglokut/square.jpg?mode=pad&width=1200&height=630",
    "imageSource": "https://www.seymourcentre.com/event/a-month-in-the-country/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://www.seymourcentre.com/event/a-month-in-the-country/",
      "https://www.seymourcentre.com/what-s-on/theatre/",
      "https://www.seymourcentre.com/visit/location-transport/"
    ],
    "sessions": [
      [
        "2027-07-08",
        "19:30",
        "预演"
      ],
      [
        "2027-07-09",
        "19:30",
        "预演"
      ],
      [
        "2027-07-10",
        "19:30",
        ""
      ],
      [
        "2027-07-13",
        "18:30",
        ""
      ],
      [
        "2027-07-14",
        "19:30",
        ""
      ],
      [
        "2027-07-15",
        "19:30",
        ""
      ],
      [
        "2027-07-16",
        "19:30",
        ""
      ],
      [
        "2027-07-17",
        "14:00",
        ""
      ],
      [
        "2027-07-17",
        "19:30",
        ""
      ],
      [
        "2027-07-20",
        "18:30",
        ""
      ],
      [
        "2027-07-21",
        "19:30",
        ""
      ],
      [
        "2027-07-22",
        "19:30",
        ""
      ],
      [
        "2027-07-23",
        "19:30",
        ""
      ],
      [
        "2027-07-24",
        "14:00",
        ""
      ],
      [
        "2027-07-24",
        "19:30",
        ""
      ],
      [
        "2027-07-27",
        "18:30",
        ""
      ],
      [
        "2027-07-28",
        "19:30",
        ""
      ],
      [
        "2027-07-29",
        "19:30",
        ""
      ],
      [
        "2027-07-30",
        "19:30",
        ""
      ],
      [
        "2027-07-31",
        "14:00",
        ""
      ],
      [
        "2027-07-31",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Reginald Theatre · 以剧院公布的逐场时间为准。"
  },
  {
    "id": "seymour-the-luck-child-2027",
    "title": "The Luck Child",
    "aliases": [],
    "venue": "seymour",
    "genre": "亲子剧",
    "scale": "专业制作",
    "company": "Seymour / David Collins",
    "start": "2027-07-09",
    "end": "2027-07-10",
    "price": 39,
    "priceText": "A$39",
    "duration": "约 45 分钟，无中场休息",
    "desc": "大卫·柯林斯以肢体喜剧讲述一个幸运男孩的奇遇。面对邪恶的国王、神秘的巫师和奇异的生物，男孩还得靠自己的勇气。",
    "source": "https://www.seymourcentre.com/event/the-luck-child/",
    "booking": "https://booknow.seymourcentre.com/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S730%7CRINT%7CVET%7CG~/WEBPAGES/EntaWebShow/ShowDatesCombo.aspx",
    "bookingLabel": "官方购票",
    "access": "Everest Theatre。适合 4 至 10 岁儿童及家庭。含烟雾和突发音效。",
    "image": "https://www.seymourcentre.com/media/ewjjpv25/davidcollins_1080x1080.png?mode=pad&width=1200&height=630",
    "imageSource": "https://www.seymourcentre.com/event/the-luck-child/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://www.seymourcentre.com/event/the-luck-child/",
      "https://www.seymourcentre.com/what-s-on/theatre/",
      "https://www.seymourcentre.com/visit/location-transport/"
    ],
    "sessions": [
      [
        "2027-07-09",
        "10:00",
        ""
      ],
      [
        "2027-07-09",
        "12:00",
        ""
      ],
      [
        "2027-07-10",
        "10:00",
        ""
      ],
      [
        "2027-07-10",
        "12:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Everest Theatre · 以剧院公布的逐场时间为准。"
  },
  {
    "id": "seymour-offset-2027",
    "title": "Offset",
    "aliases": [],
    "venue": "seymour",
    "genre": "话剧",
    "scale": "专业制作",
    "company": "Seymour / La Boite Theatre",
    "start": "2027-09-30",
    "end": "2027-10-23",
    "price": 41,
    "priceText": "预演 A$41，周二至周四全票 A$59",
    "duration": "约 80 分钟，无中场休息",
    "desc": "凌晨两点，保险丝烧断了。地产经纪叫来电工，得到一张天价账单。安楚莉·费利西娅·金的双人剧从这场紧急维修写起。",
    "source": "https://www.seymourcentre.com/event/offset/",
    "booking": "https://booknow.seymourcentre.com/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S713%7CRINT%7CVREG%7CG~/WEBPAGES/EntaWebShow/ShowDatesCombo.aspx",
    "bookingLabel": "官方购票",
    "access": "Reginald Theatre。建议 15 岁以上。含粗口和性话题。",
    "image": "https://www.seymourcentre.com/media/lxyblecs/google-ads-square-1.png?mode=pad&width=1200&height=630",
    "imageSource": "https://www.seymourcentre.com/event/offset/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://www.seymourcentre.com/event/offset/",
      "https://www.seymourcentre.com/what-s-on/theatre/",
      "https://www.seymourcentre.com/visit/location-transport/"
    ],
    "sessions": [
      [
        "2027-09-30",
        "19:30",
        "预演"
      ],
      [
        "2027-10-01",
        "19:30",
        "预演"
      ],
      [
        "2027-10-02",
        "19:30",
        ""
      ],
      [
        "2027-10-05",
        "18:30",
        ""
      ],
      [
        "2027-10-06",
        "19:30",
        ""
      ],
      [
        "2027-10-07",
        "19:30",
        ""
      ],
      [
        "2027-10-08",
        "19:30",
        ""
      ],
      [
        "2027-10-09",
        "14:00",
        ""
      ],
      [
        "2027-10-09",
        "19:30",
        ""
      ],
      [
        "2027-10-12",
        "18:30",
        ""
      ],
      [
        "2027-10-13",
        "19:30",
        ""
      ],
      [
        "2027-10-14",
        "19:30",
        ""
      ],
      [
        "2027-10-15",
        "19:30",
        ""
      ],
      [
        "2027-10-16",
        "14:00",
        ""
      ],
      [
        "2027-10-16",
        "19:30",
        ""
      ],
      [
        "2027-10-19",
        "18:30",
        ""
      ],
      [
        "2027-10-20",
        "19:30",
        ""
      ],
      [
        "2027-10-21",
        "19:30",
        ""
      ],
      [
        "2027-10-22",
        "19:30",
        ""
      ],
      [
        "2027-10-23",
        "14:00",
        ""
      ],
      [
        "2027-10-23",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Reginald Theatre · 以剧院公布的逐场时间为准。"
  },
  {
    "id": "seymour-3-winters-2027",
    "title": "3 Winters",
    "aliases": [],
    "venue": "seymour",
    "genre": "话剧",
    "scale": "专业制作",
    "company": "Seymour / Daniel Cottier Productions / Sestra Films",
    "start": "2027-11-04",
    "end": "2027-11-27",
    "price": 41,
    "priceText": "预演 A$41，周二至周四全票 A$59",
    "duration": "约 140 分钟，含中场休息",
    "desc": "克罗地亚萨格勒布的一栋老屋见证了科斯家族四代女性的命运。七十年间，政权更迭，家人也不断争论这栋房子该属于谁。",
    "source": "https://www.seymourcentre.com/event/3-winters/",
    "booking": "https://booknow.seymourcentre.com/WebPages/EntaWebGateway/gateway.aspx?E=N&QL=S720%7CRINT%7CVREG%7CG~/WEBPAGES/EntaWebShow/ShowDatesCombo.aspx",
    "bookingLabel": "官方购票",
    "access": "Reginald Theatre。建议 15 岁以上。含暴力、粗口、成人内容、烟雾和强烈音效。",
    "image": "https://www.seymourcentre.com/media/rt2mjthy/3-winters-square.png?mode=pad&width=1200&height=630",
    "imageSource": "https://www.seymourcentre.com/event/3-winters/",
    "imageCredit": "剧院官方宣传图",
    "evidenceUrls": [
      "https://www.seymourcentre.com/event/3-winters/",
      "https://www.seymourcentre.com/what-s-on/theatre/",
      "https://www.seymourcentre.com/visit/location-transport/"
    ],
    "sessions": [
      [
        "2027-11-04",
        "19:30",
        "预演"
      ],
      [
        "2027-11-05",
        "19:30",
        "预演"
      ],
      [
        "2027-11-06",
        "19:30",
        "预演"
      ],
      [
        "2027-11-09",
        "18:30",
        "预演"
      ],
      [
        "2027-11-10",
        "19:30",
        ""
      ],
      [
        "2027-11-11",
        "19:30",
        ""
      ],
      [
        "2027-11-12",
        "19:30",
        ""
      ],
      [
        "2027-11-13",
        "14:00",
        ""
      ],
      [
        "2027-11-13",
        "19:30",
        ""
      ],
      [
        "2027-11-16",
        "18:30",
        ""
      ],
      [
        "2027-11-17",
        "19:30",
        ""
      ],
      [
        "2027-11-18",
        "19:30",
        ""
      ],
      [
        "2027-11-19",
        "19:30",
        ""
      ],
      [
        "2027-11-20",
        "14:00",
        ""
      ],
      [
        "2027-11-20",
        "19:30",
        ""
      ],
      [
        "2027-11-23",
        "18:30",
        ""
      ],
      [
        "2027-11-24",
        "19:30",
        ""
      ],
      [
        "2027-11-25",
        "19:30",
        ""
      ],
      [
        "2027-11-26",
        "19:30",
        ""
      ],
      [
        "2027-11-27",
        "14:00",
        ""
      ],
      [
        "2027-11-27",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Reginald Theatre · 以剧院公布的逐场时间为准。"
  },
  {
    "id": "enmore-john-achkar-2-2027",
    "title": "John Achkar",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "John Achkar",
    "start": "2027-01-29",
    "end": "2027-01-29",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "约翰·阿什卡尔用阿拉伯语讲述家庭、信仰和成长中的矛盾，回头审视这些经历如何塑造了自己。",
    "source": "https://www.enmoretheatre.com.au/event/john-achkar-2/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=JOACH27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。阿拉伯语演出，部分内容可能引起不适。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/08/Untitled-design-2026-08-25T172406.141.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/john-achkar-2/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/john-achkar-2/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-01-29",
        "20:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-fin-taylor-2027",
    "title": "Fin Taylor: The Pre-Emptive Comeback Special",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Fin Taylor",
    "start": "2027-02-01",
    "end": "2027-02-02",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "芬·泰勒把网络短视频里的犀利喜剧搬上舞台，抢在自己需要复出之前先办一场复出秀。",
    "source": "https://www.enmoretheatre.com.au/event/fin-taylor/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=TAYFIN27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://centurywpproduction.s3.ap-southeast-2.amazonaws.com/wp-content/uploads/sites/2/2026/11/17214517/FT-Clean-1600x900-1.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/fin-taylor/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/fin-taylor/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-02-01",
        "19:30",
        ""
      ],
      [
        "2027-02-02",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-alok-2-2027",
    "title": "ALOK: Eat Pray Leave",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "ALOK",
    "start": "2027-02-21",
    "end": "2027-02-21",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "诗人兼喜剧演员 ALOK 带着单口喜剧《Eat Pray Leave》来到悉尼，这是澳大利亚与新西兰巡演的恩莫尔站。",
    "source": "https://www.enmoretheatre.com.au/event/alok-2/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=ALOKEPL27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://braze-images.com/appboy/communication/assets/image_assets/images/6b19e53de6ced00087669a8b/original.jpg?1796859197",
    "imageSource": "https://www.enmoretheatre.com.au/event/alok-2/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/alok-2/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-02-21",
        "18:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-tom-allen-2027",
    "title": "Tom Allen: Totally",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Tom Allen",
    "start": "2027-04-07",
    "end": "2027-04-07",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "汤姆·艾伦想练习活在当下，却总被公交车上外放音乐的乘客分心。他把日常礼仪里的小摩擦讲成一场单口喜剧。",
    "source": "https://www.enmoretheatre.com.au/event/tom-allen/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=NELLTOMA27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/11/TomAllen-SCF-PCF-1600x9001.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/tom-allen/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/tom-allen/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-07",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-eli-matthewson-blood-bender-2027",
    "title": "Eli Matthewson: Blood Bender",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Eli Matthewson",
    "start": "2027-04-22",
    "end": "2027-04-25",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "伊莱·马修森搬到伦敦追逐明星梦，最后却浑身是血。他在这场单口喜剧里倒叙中间出了什么岔子。",
    "source": "https://www.enmoretheatre.com.au/event/eli-matthewson-blood-bender/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173413?utm_source=www.enmoretheatre.com.au&utm_medium=CV_site",
    "bookingLabel": "官方购票",
    "access": "Enmore Loft。周日场提前至 17:30。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/CE27-ELI-MATTHEWSON-HERO-1600-x-900-px.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/eli-matthewson-blood-bender/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/eli-matthewson-blood-bender/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-22",
        "18:30",
        ""
      ],
      [
        "2027-04-23",
        "18:30",
        ""
      ],
      [
        "2027-04-24",
        "18:30",
        ""
      ],
      [
        "2027-04-25",
        "17:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Enmore Loft · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-abby-howells-hyena-2027",
    "title": "Abby Howells: Hyena",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Abby Howells",
    "start": "2027-04-22",
    "end": "2027-04-23",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "新西兰喜剧演员艾比·豪厄尔斯拿自己的工作开涮，讲述女性在喜剧圈里争取笑声的经历。",
    "source": "https://www.enmoretheatre.com.au/event/abby-howells-hyena/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173013?utm_source=www.enmoretheatre.com.au&utm_medium=CV_site",
    "bookingLabel": "官方购票",
    "access": "Enmore Comedy Club。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/HOW27_SCF_1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/abby-howells-hyena/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/abby-howells-hyena/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-22",
        "18:30",
        ""
      ],
      [
        "2027-04-23",
        "18:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-david-cross-fake-joy-2027",
    "title": "David Cross: Fake Joy",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "David Cross",
    "start": "2027-04-22",
    "end": "2027-04-22",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "演员兼喜剧编剧大卫·克罗斯以单口喜剧的形式登台，在悉尼演出世界巡演作品《Fake Joy》。",
    "source": "https://www.enmoretheatre.com.au/event/david-cross-fake-joy/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=DAVCSCF27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://centurywpproduction.s3.ap-southeast-2.amazonaws.com/wp-content/uploads/sites/14/2026/11/16204413/SCF_PCF_Website_1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/david-cross-fake-joy/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/david-cross-fake-joy/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-22",
        "18:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-hasanal-habib-2027",
    "title": "Hasan Al-Habib",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Hasan Al-Habib",
    "start": "2027-04-22",
    "end": "2027-04-25",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "英籍伊拉克裔喜剧演员哈桑·哈比卜从父母离异讲到与亲人断绝往来，也坦白自己从小到大对打针的恐惧。",
    "source": "https://www.enmoretheatre.com.au/event/hasanal-habib/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173384?utm_source=www.enmoretheatre.com.au&utm_medium=CV_site",
    "bookingLabel": "官方购票",
    "access": "Enmore Loft。周日场提前至 18:50。涉及癌症及家庭关系破裂。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/CE27-HASAN-AL-HABIB-HERO-1600-x-900-px.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/hasanal-habib/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/hasanal-habib/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-22",
        "19:50",
        ""
      ],
      [
        "2027-04-23",
        "19:50",
        ""
      ],
      [
        "2027-04-24",
        "19:50",
        ""
      ],
      [
        "2027-04-25",
        "18:50",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Enmore Loft · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-bron-lewis-2027",
    "title": "Bron Lewis: Brutal",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Bron Lewis",
    "start": "2027-06-05",
    "end": "2027-07-25",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "布朗·刘易斯白天要忍住对家庭琐事的吐槽，晚上站上舞台却不用再客气。孩子、伴侣和疲惫的社交生活都成了她的喜剧素材。",
    "source": "https://www.enmoretheatre.com.au/event/bron-lewis/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=LEWBRON27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://centurywpproduction.s3.ap-southeast-2.amazonaws.com/wp-content/uploads/sites/11/2026/11/05221231/bronlewis_27_clean_1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/bron-lewis/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/bron-lewis/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-06-05",
        "19:45",
        ""
      ],
      [
        "2027-07-22",
        "19:00",
        ""
      ],
      [
        "2027-07-23",
        "19:00",
        ""
      ],
      [
        "2027-07-24",
        "19:45",
        ""
      ],
      [
        "2027-07-25",
        "18:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-27",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  }
]);

SHOWS.push(...[
  {
    "id": "enmore-hassan-phills-genuinely-legendary-2027",
    "title": "Hassan Phills: Genuinely Legendary",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Hassan Phills",
    "start": "2027-04-22",
    "end": "2027-04-25",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "加拿大喜剧演员哈桑·菲尔斯把自己的故事讲到一半就转向观众。台下的一句回答，可以把这场单口喜剧带往完全不同的方向。",
    "source": "https://www.enmoretheatre.com.au/event/hassan-phills-genuinely-legendary/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/171430",
    "bookingLabel": "官方购票",
    "access": "Enmore Comedy Club。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/SCF_PCF_Website_1600x900-2.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/hassan-phills-genuinely-legendary/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/hassan-phills-genuinely-legendary/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-22",
        "19:50",
        ""
      ],
      [
        "2027-04-23",
        "19:50",
        ""
      ],
      [
        "2027-04-24",
        "19:50",
        ""
      ],
      [
        "2027-04-25",
        "18:50",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-patrick-spicer-the-big-daddy-spice-tour-2027",
    "title": "Patrick Spicer: The Big Daddy Spice Tour",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Patrick Spicer",
    "start": "2027-04-22",
    "end": "2027-04-25",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "帕特里克·斯派塞带着第二轮国际巡演来到澳洲。他一边讲亲身经历，一边接住观众的临场回应。",
    "source": "https://www.enmoretheatre.com.au/event/patrick-spicer-the-big-daddy-spice-tour/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172211",
    "bookingLabel": "官方购票",
    "access": "4 月 24 日 17:00 和 25 日 16:00 在 Enmore Comedy Club，其他四场在 Enmore Loft。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/CE27-PATRICK-SPICER-HERO-1600-x-900-px.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/patrick-spicer-the-big-daddy-spice-tour/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/patrick-spicer-the-big-daddy-spice-tour/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-22",
        "21:10",
        ""
      ],
      [
        "2027-04-23",
        "21:10",
        ""
      ],
      [
        "2027-04-24",
        "17:00",
        ""
      ],
      [
        "2027-04-24",
        "21:10",
        ""
      ],
      [
        "2027-04-25",
        "16:00",
        ""
      ],
      [
        "2027-04-25",
        "20:10",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club / Enmore Loft · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-carlo-ritchie-no-icebergs-round-here-mate-2027",
    "title": "Carlo Ritchie: No Icebergs Round Here, Mate",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Carlo Ritchie",
    "start": "2027-04-23",
    "end": "2027-04-23",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "卡洛·里奇从结交朋友讲到二战，又把话题带回小镇酒馆，邀观众一道找出这些话题的联系。",
    "source": "https://www.enmoretheatre.com.au/event/carlo-ritchie-no-icebergs-round-here-mate/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172533",
    "bookingLabel": "官方购票",
    "access": "Enmore Comedy Club。无障碍座位请提前联系剧院。 剧院标注为 15 岁以上。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/CARLO-RITCHIE_1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/carlo-ritchie-no-icebergs-round-here-mate/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/carlo-ritchie-no-icebergs-round-here-mate/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-23",
        "17:10",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-nishkumar-angry-humour-from-a-really-nice-guy-2027",
    "title": "Nish Kumar: Angry Humour from a Really Nice Guy",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Nish Kumar",
    "start": "2027-04-23",
    "end": "2027-04-23",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "贫富差距拉大，政党分崩离析。尼什·库马尔带着好脾气上台，试试看面对这些新闻能撑多久。",
    "source": "https://www.enmoretheatre.com.au/event/nishkumar-angry-humour-from-a-really-nice-guy/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=NISHSCF27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/Ticketek_2340x765_TEXTFREE.jpeg",
    "imageSource": "https://www.enmoretheatre.com.au/event/nishkumar-angry-humour-from-a-really-nice-guy/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/nishkumar-angry-humour-from-a-really-nice-guy/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-23",
        "20:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-ray-bradshaw-coda-2027",
    "title": "Ray Bradshaw: CODA",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Ray Bradshaw",
    "start": "2027-04-24",
    "end": "2027-04-25",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "在雷·布拉德肖家里，大家用手语交流。爸爸只要闭上眼就能赢下争论，圣诞节玩比手画脚更是全家拿手。",
    "source": "https://www.enmoretheatre.com.au/event/ray-bradshaw-coda/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173575",
    "bookingLabel": "官方购票",
    "access": "Enmore Comedy Club。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/WebFile-1-1.jpeg",
    "imageSource": "https://www.enmoretheatre.com.au/event/ray-bradshaw-coda/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/ray-bradshaw-coda/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-24",
        "18:30",
        ""
      ],
      [
        "2027-04-25",
        "17:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-sara-pascoe-jazz-2027",
    "title": "Sara Pascoe: Jazz",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Sara Pascoe",
    "start": "2027-04-24",
    "end": "2027-04-24",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "萨拉·帕斯科的父亲把乔伊斯的《尤利西斯》改编成了十八张爵士乐唱片。她很想拿这件事开玩笑，前提是先把它们听完。",
    "source": "https://www.enmoretheatre.com.au/event/sara-pascoe-jazz/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=SAPASCF27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/CE27-SARA-PASCOE-HERO-16_9-11.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/sara-pascoe-jazz/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/sara-pascoe-jazz/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-24",
        "20:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-rhys-darby-fools-journey-2027",
    "title": "Rhys Darby: A Fool’s Journey",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Rhys Darby",
    "start": "2027-04-27",
    "end": "2027-04-27",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "里斯·达比走进脑海里一座中世纪宫殿，搜寻遗失的记忆。路上遇到的怪事，随时可能被他即兴唱出来。",
    "source": "https://www.enmoretheatre.com.au/event/rhys-darby-fools-journey/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=RHYSCF27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/RhysDarby27-2340x765-textfree.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/rhys-darby-fools-journey/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/rhys-darby-fools-journey/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-27",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-laura-davis-flog-2027",
    "title": "Laura Davis: Flog",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Laura Davis",
    "start": "2027-04-29",
    "end": "2027-04-30",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "劳拉·戴维斯想要致富，偏偏选了最费劲的路。这场在小剧场上演的单口喜剧讲述了这番折腾。",
    "source": "https://www.enmoretheatre.com.au/event/laura-davis-flog/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent?ev=173712",
    "bookingLabel": "官方购票",
    "access": "Enmore Loft。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/laura-davis-flog/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/laura-davis-flog/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-29",
        "18:30",
        ""
      ],
      [
        "2027-04-30",
        "18:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Loft · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-urvi-majumdar-freak-2027",
    "title": "Urvi Majumdar: Freak",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Urvi Majumdar",
    "start": "2027-04-29",
    "end": "2027-05-02",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "代课老师乌尔维·马宗达尔想让学生服气，也想让印度家人放心。到了约会软件上，装得像个普通人依旧很难。",
    "source": "https://www.enmoretheatre.com.au/event/urvi-majumdar-freak/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172642",
    "bookingLabel": "官方购票",
    "access": "Enmore Laneway。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/URVI-MAJUMDAR_1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/urvi-majumdar-freak/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/urvi-majumdar-freak/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-29",
        "18:30",
        ""
      ],
      [
        "2027-04-30",
        "18:30",
        ""
      ],
      [
        "2027-05-01",
        "18:30",
        ""
      ],
      [
        "2027-05-02",
        "17:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Laneway · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-amyruffle-vampire-2027",
    "title": "Amy Ruffle: Vampire",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Amy Ruffle",
    "start": "2027-04-29",
    "end": "2027-05-02",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "艾米·拉弗尔首次登上悉尼喜剧节的舞台，从大脑讲到身体，还聊起一个出现在意外地点的墨西哥卷饼。",
    "source": "https://www.enmoretheatre.com.au/event/amyruffle-vampire/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/173471",
    "bookingLabel": "官方购票",
    "access": "Enmore Laneway。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Vampire-1600x900-1.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/amyruffle-vampire/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/amyruffle-vampire/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-29",
        "19:50",
        ""
      ],
      [
        "2027-04-30",
        "19:50",
        ""
      ],
      [
        "2027-05-01",
        "19:50",
        ""
      ],
      [
        "2027-05-02",
        "18:50",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Laneway · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-nick-white-soft-2027",
    "title": "Nick White: Soft",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Nick White",
    "start": "2027-04-29",
    "end": "2027-05-02",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "灵媒说小尼克格外敏感，却没告诉他妈妈这件事会持续多久。长大后的尼克·怀特用自己的经历谈敏感与柔软。",
    "source": "https://www.enmoretheatre.com.au/event/nick-white-soft/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172883",
    "bookingLabel": "官方购票",
    "access": "Enmore Comedy Club。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/NWH27_REC_1920x1005.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/nick-white-soft/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/nick-white-soft/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-29",
        "19:50",
        ""
      ],
      [
        "2027-04-30",
        "19:50",
        ""
      ],
      [
        "2027-05-01",
        "19:50",
        ""
      ],
      [
        "2027-05-02",
        "18:50",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-jimeoin-2027",
    "title": "Jimeoin: Ballyhoo",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Jimeoin",
    "start": "2027-04-30",
    "end": "2027-04-30",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "吉米欧因从生活琐事里挑出一个小细节，用表情、动作和即兴发挥，把它一步步推向荒诞。",
    "source": "https://www.enmoretheatre.com.au/event/jimeoin/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=JEOINSPM27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://centurywpproduction.s3.ap-southeast-2.amazonaws.com/wp-content/uploads/sites/14/2026/11/04233645/1600-x-900-px-3.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/jimeoin/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/jimeoin/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-30",
        "20:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-abijit-ganguly-2027",
    "title": "Abijit Ganguly",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Abijit Ganguly",
    "start": "2027-05-01",
    "end": "2027-05-01",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "阿比吉特·甘古利回顾从德里搬到孟买、再到班加罗尔的生活，聊朋友、婚姻、当爸爸和人到中年的烦恼。",
    "source": "https://www.enmoretheatre.com.au/event/abijit-ganguly/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172150",
    "bookingLabel": "官方购票",
    "access": "Enmore Comedy Club。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/AG-16x91.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/abijit-ganguly/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/abijit-ganguly/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-01",
        "16:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-judith-lucy-well-well-well-the-book-tour-2027",
    "title": "Judith Lucy: Well Well Well",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Judith Lucy",
    "start": "2027-05-01",
    "end": "2027-05-01",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "朱迪思·露西在台上跟自己对谈，盘点为了找到内心平静试过的种种办法，连和马一起冥想都没放过。",
    "source": "https://www.enmoretheatre.com.au/event/judith-lucy-well-well-well-the-book-tour-the-enmore-theatre/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=JULUSCF27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/JUD27_SCF_1600x900-1.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/judith-lucy-well-well-well-the-book-tour-the-enmore-theatre/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/judith-lucy-well-well-well-the-book-tour-the-enmore-theatre/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-01",
        "16:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-bronwyn-kuss-little-digs-2027",
    "title": "Bronwyn Kuss: Little Digs",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Bronwyn Kuss",
    "start": "2027-05-01",
    "end": "2027-05-02",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "布朗温·库斯用一小时讲些带刺的笑话。她打算把这套段子留给在场观众，散场后也不剪成短视频。",
    "source": "https://www.enmoretheatre.com.au/event/bronwyn-kuss-little-digs/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/173008",
    "bookingLabel": "官方购票",
    "access": "Enmore Comedy Club。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/KUS27_SCF_1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/bronwyn-kuss-little-digs/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/bronwyn-kuss-little-digs/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-01",
        "18:30",
        ""
      ],
      [
        "2027-05-02",
        "17:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-rhys-nicholson-here-we-all-are-2027",
    "title": "Rhys Nicholson: Here We All Are",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Rhys Nicholson",
    "start": "2027-05-01",
    "end": "2027-05-01",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "里斯·尼科尔森给巡演编了一个危险的开场理由。投资出了大问题，一家人的安危竟要看门票卖得怎么样。",
    "source": "https://www.enmoretheatre.com.au/event/rhys-nicholson-here-we-all-are-the-enmore-theatre/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=RHYNSCF27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Rhys-Nicholson-SCF-1600-x-900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/rhys-nicholson-here-we-all-are-the-enmore-theatre/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/rhys-nicholson-here-we-all-are-the-enmore-theatre/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-01",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-jess-fuchs-feral-2027",
    "title": "Jess Fuchs: Feral",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Jess Fuchs",
    "start": "2027-05-02",
    "end": "2027-05-02",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "杰丝·福克斯把这场个人单口喜剧演成一趟闹哄哄的姐妹之夜，招牌是快节奏的笑话和毫不掩饰的直率。",
    "source": "https://www.enmoretheatre.com.au/event/jess-fuchs-feral/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173800",
    "bookingLabel": "官方购票",
    "access": "Enmore Comedy Club。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/1600-x-900-full-.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/jess-fuchs-feral/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/jess-fuchs-feral/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-02",
        "16:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-tom-burton-vulgar-antiquity-2027",
    "title": "Tom Burton: Vulgar Antiquity",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Tom Burton",
    "start": "2027-05-06",
    "end": "2027-05-09",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "历史书总记得赢家，汤姆·伯顿却想替那些被遗忘的输家演一场。他一人分饰多角，把古代故事改成喜剧短剧。",
    "source": "https://www.enmoretheatre.com.au/event/tom-burton-vulgar-antiquity/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173357",
    "bookingLabel": "官方购票",
    "access": "Enmore Laneway。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/VULG_SYCF_1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/tom-burton-vulgar-antiquity/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/tom-burton-vulgar-antiquity/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-06",
        "18:30",
        ""
      ],
      [
        "2027-05-07",
        "18:30",
        ""
      ],
      [
        "2027-05-08",
        "18:30",
        ""
      ],
      [
        "2027-05-09",
        "17:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Laneway · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-kirsty-webeck-2-2027",
    "title": "Kirsty Webeck: Count Me In",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Kirsty Webeck",
    "start": "2027-05-06",
    "end": "2027-05-07",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "三十年前上过一次课，出发前又看了七分钟视频，柯斯蒂·韦贝克觉得滑雪不必再请教练。二十分钟后，她就后悔了。",
    "source": "https://www.enmoretheatre.com.au/event/kirsty-webeck-2/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/173035",
    "bookingLabel": "官方购票",
    "access": "Enmore Comedy Club。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Website-1600x9001.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/kirsty-webeck-2/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/kirsty-webeck-2/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-06",
        "18:30",
        ""
      ],
      [
        "2027-05-07",
        "18:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-sam-zito-italian-greyhound-2027",
    "title": "Sam Zito: Italian Greyhound",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Sam Zito",
    "start": "2027-05-06",
    "end": "2027-05-09",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "萨姆·齐托有意大利血统，却不会说意大利语。他从自己与祖辈的距离讲起，试着找回对家族文化的归属感。",
    "source": "https://www.enmoretheatre.com.au/event/sam-zito-italian-greyhound/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173096",
    "bookingLabel": "官方购票",
    "access": "Enmore Laneway。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/SCF-Website-1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/sam-zito-italian-greyhound/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/sam-zito-italian-greyhound/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-06",
        "19:50",
        ""
      ],
      [
        "2027-05-07",
        "19:50",
        ""
      ],
      [
        "2027-05-08",
        "19:50",
        ""
      ],
      [
        "2027-05-09",
        "19:50",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Laneway · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-anand-raman-sundeep-fernandes-2027",
    "title": "Sundeep & Anand: Hell Down Under",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Sundeep & Anand",
    "start": "2027-05-06",
    "end": "2027-05-06",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "以荒唐求职面试走红的喜剧搭档把网络笑料带上舞台。这场英语演出穿插单口、故事和观众互动。",
    "source": "https://www.enmoretheatre.com.au/event/anand-raman-sundeep-fernandes/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172357",
    "bookingLabel": "官方购票",
    "access": "Enmore Comedy Club。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/Main-image-1.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/anand-raman-sundeep-fernandes/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/anand-raman-sundeep-fernandes/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-06",
        "21:10",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-nazeem-hussain-i-am-being-calm-2027",
    "title": "Nazeem Hussain: I Am Being Calm!",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Nazeem Hussain",
    "start": "2027-05-07",
    "end": "2027-05-09",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "纳齐姆·侯赛因坚持说自己很冷静，连嗓门都没提高。这一小时的新段子正好让观众听听他的说法有几分可信。",
    "source": "https://www.enmoretheatre.com.au/event/nazeem-hussain-i-am-being-calm-the-enmore-theatre/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=NZEHUA27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/NH-Clean-1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/nazeem-hussain-i-am-being-calm-the-enmore-theatre/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/nazeem-hussain-i-am-being-calm-the-enmore-theatre/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-07",
        "18:30",
        ""
      ],
      [
        "2027-05-08",
        "18:30",
        ""
      ],
      [
        "2027-05-09",
        "17:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-claire-hooper-my-enemies-2027",
    "title": "Claire Hooper: My Enemies",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Claire Hooper",
    "start": "2027-05-08",
    "end": "2027-05-09",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "克莱尔·胡珀同时向年轻和年老的自己宣战。从该不该带手袋到死后要不要回来吓孩子，她件件都要争个明白。",
    "source": "https://www.enmoretheatre.com.au/event/claire-hooper-my-enemies/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173009",
    "bookingLabel": "官方购票",
    "access": "Enmore Comedy Club。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/CLA27_SCF_1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/claire-hooper-my-enemies/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/claire-hooper-my-enemies/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-08",
        "18:30",
        ""
      ],
      [
        "2027-05-09",
        "17:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-jagankrishnan-2027",
    "title": "Jagan Krishnan",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Jagan Krishnan",
    "start": "2027-05-13",
    "end": "2027-05-14",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "南印度婚礼的吉时将至，新郎突然收到未婚妻的一条短信。贾甘·克里希南只有一个小时挽救婚礼，还得向台下求助。",
    "source": "https://www.enmoretheatre.com.au/event/jagankrishnan/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/171788",
    "bookingLabel": "官方购票",
    "access": "Enmore Loft。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/11/In-Stream-image-Twittter1.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/jagankrishnan/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/jagankrishnan/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-13",
        "18:00",
        ""
      ],
      [
        "2027-05-14",
        "18:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Loft · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-andrew-barnett-2027",
    "title": "Andrew Barnett: It’s a Lot",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Andrew Barnett",
    "start": "2027-05-13",
    "end": "2027-05-14",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "安德鲁·巴内特邀观众暂时放下手机，用一小时从让人应接不暇的生活里挑出值得一笑的事。",
    "source": "https://www.enmoretheatre.com.au/event/andrew-barnett/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172965",
    "bookingLabel": "官方购票",
    "access": "Enmore Comedy Club。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/AndrewBarnett_1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/andrew-barnett/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/andrew-barnett/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-13",
        "18:30",
        ""
      ],
      [
        "2027-05-14",
        "18:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-henry-yan-youre-gonna-love-this-2027",
    "title": "Henry Yan: You’re Gonna Love This",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Henry Yan",
    "start": "2027-05-13",
    "end": "2027-05-16",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "亨利·严把自己想象成一个人人都想约会的万人迷，邀观众体验他口中那种轻松得意的生活。",
    "source": "https://www.enmoretheatre.com.au/event/henry-yan-youre-gonna-love-this/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172720",
    "bookingLabel": "官方购票",
    "access": "Enmore Laneway。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/HENRY-YAN_1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/henry-yan-youre-gonna-love-this/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/henry-yan-youre-gonna-love-this/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-13",
        "18:30",
        ""
      ],
      [
        "2027-05-14",
        "18:30",
        ""
      ],
      [
        "2027-05-15",
        "18:30",
        ""
      ],
      [
        "2027-05-16",
        "17:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Laneway · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-acab-sorry-dad-greg-larsen-2027",
    "title": "Greg Larsen: ACAB (Sorry Dad)",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Greg Larsen",
    "start": "2027-05-13",
    "end": "2027-05-16",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "格雷格·拉森准备痛痛快快地吐槽警察，却有一位警察让他很难开口，那就是自己的父亲。",
    "source": "https://www.enmoretheatre.com.au/event/acab-sorry-dad-greg-larsen/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172649",
    "bookingLabel": "官方购票",
    "access": "Enmore Comedy Club。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/greg_1920x1005.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/acab-sorry-dad-greg-larsen/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/acab-sorry-dad-greg-larsen/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-13",
        "19:50",
        ""
      ],
      [
        "2027-05-14",
        "19:50",
        ""
      ],
      [
        "2027-05-15",
        "19:50",
        ""
      ],
      [
        "2027-05-16",
        "18:50",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-ben-knight-2027",
    "title": "Ben Knight: Show & Tell",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Ben Knight",
    "start": "2027-05-14",
    "end": "2027-05-14",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "本·奈特把教室比作舞台，聊老师面对学生、家长和同事时得演好多少种角色，又有多少心里话不能直说。",
    "source": "https://www.enmoretheatre.com.au/event/ben-knight-the-enmore-theatre/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=BENKSCF27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/10/Website-1600-x-900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/ben-knight-the-enmore-theatre/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/ben-knight-the-enmore-theatre/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-14",
        "20:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-masoom-rajwani-2027",
    "title": "Masoom Rajwani",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Masoom Rajwani",
    "start": "2027-05-15",
    "end": "2027-05-15",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "马苏姆·拉杰瓦尼带着仍在打磨的《Masoom Vichar》来试段子。一个念头能不能留到下一场，就看观众怎么笑。",
    "source": "https://www.enmoretheatre.com.au/event/masoom-rajwani/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172072",
    "bookingLabel": "官方购票",
    "access": "Enmore Comedy Club。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/Main-image.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/masoom-rajwani/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/masoom-rajwani/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-15",
        "16:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Comedy Club · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-rapha-manajem-whingers-2027",
    "title": "Rapha Manajem: Whingers",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Rapha Manajem",
    "start": "2027-05-15",
    "end": "2027-05-16",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "公寓里一次噪音投诉让邻居们在群聊里分成两派。拉法·马纳杰姆又一次确信自己是对的，哪怕以前常常猜错。",
    "source": "https://www.enmoretheatre.com.au/event/rapha-manajem-whingers/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/173537",
    "bookingLabel": "官方购票",
    "access": "Enmore Loft。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/WHIN_SYCF_1600x900_V1.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/rapha-manajem-whingers/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/rapha-manajem-whingers/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-15",
        "18:30",
        ""
      ],
      [
        "2027-05-16",
        "17:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Loft · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-will-gibb-2027",
    "title": "Will Gibb: Help Me Help You",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Will Gibb",
    "start": "2027-05-15",
    "end": "2027-05-15",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "威尔·吉布快到三十岁了，心里还觉得自己是个没长大的孩子。他把自己的糗事摊开讲，再现场替观众出主意。",
    "source": "https://www.enmoretheatre.com.au/event/will-gibb/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=WILGSCF27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/GIB27_SCF_1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/will-gibb/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/will-gibb/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-15",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-daniel-muggleton-2027",
    "title": "Daniel Muggleton: The Price Is White",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Daniel Muggleton",
    "start": "2027-05-15",
    "end": "2027-05-15",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "丹尼尔·马格尔顿把自己的喜剧事业拿来开玩笑。热门电视综艺一档没上，巡演的票倒是一站接一站地卖光。",
    "source": "https://www.enmoretheatre.com.au/event/daniel-muggleton-enmore-theatre/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=DANMSCF27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/10/Untitled-design-24.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/daniel-muggleton-enmore-theatre/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/daniel-muggleton-enmore-theatre/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-15",
        "20:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-ismo-2027",
    "title": "ISMO",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "ISMO",
    "start": "2027-06-11",
    "end": "2027-06-11",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "芬兰喜剧演员 ISMO 用第二语言使用者的耳朵听英语，拆开日常用词，从字面意思和说话习惯之间找笑点。",
    "source": "https://www.enmoretheatre.com.au/event/ismo/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=ISMILE27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/ISMO-Enmore-580x250-keyimage.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/ismo/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/ismo/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-06-11",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-jarlath-regan-2027",
    "title": "Jarlath Regan",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Jarlath Regan",
    "start": "2027-07-15",
    "end": "2027-07-15",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "爱尔兰喜剧演员贾拉斯·里根带来新作《Craic Pot》，从爱尔兰日常生活讲到妈妈们那些需要翻译的言外之意。",
    "source": "https://www.enmoretheatre.com.au/event/jarlath-regan/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=GANREJAR27",
    "bookingLabel": "官方购票",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/JAR27-Ticketek-1080x1350-textfree.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/jarlath-regan/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/jarlath-regan/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-07-15",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  },
  {
    "id": "enmore-jason-cheny-2027",
    "title": "Jason Cheny",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Jason Cheny",
    "start": "2027-08-19",
    "end": "2027-08-19",
    "price": null,
    "priceText": "票价见剧院售票页",
    "duration": "请查剧院最新公告",
    "desc": "在洛杉矶生活的台裔美国喜剧演员 Jason Cheny 从美国喜剧俱乐部来到悉尼，在恩莫尔剧院带来个人单口专场。",
    "source": "https://www.enmoretheatre.com.au/event/jason-cheny-enmore-theatre/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=CHENYJ27",
    "bookingLabel": "查询余票及候补",
    "access": "Enmore Theatre。无障碍座位请提前联系剧院。 剧院目录标注候补，请先查看售票页。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/11/Untitled-design-2026-10-30T161524.056-1.png",
    "imageSource": "https://www.enmoretheatre.com.au/event/jason-cheny-enmore-theatre/",
    "imageCredit": "恩莫尔剧院官方宣传图",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/jason-cheny-enmore-theatre/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-08-19",
        "20:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-30",
    "sessionsComplete": true,
    "schedule": "Enmore Theatre · 以剧院逐日公布时间为准。"
  }
]);

SHOWS.push(...[
  {
    "id": "nt-hubris-and-humiliation-2027",
    "title": "Hubris & Humiliation",
    "aliases": [],
    "venue": "newtheatre",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "New Theatre",
    "start": "2027-02-02",
    "end": "2027-03-06",
    "price": 45,
    "priceText": "全价 A$45，预演 A$25，另计手续费",
    "duration": "请查剧院最新公告",
    "desc": "一场网恋骗局让母亲失去了房子。她把翻身的希望寄托在独子身上，要他去悉尼找个有钱丈夫。刘易斯·特雷斯顿把奥斯汀式婚恋喜剧搬进当代酷儿社交圈。",
    "source": "https://newtheatre.org.au/hubris-and-humiliation/",
    "booking": "https://AUNEWTHEATRE.sales.ticketsearch.com/sales/salesevent/171434",
    "bookingLabel": "官方购票",
    "access": "New Theatre, Newtown。无障碍座位请提前向场馆确认。",
    "image": "https://newtheatre.org.au/wp-content/uploads/2026/11/HH-APPROVED-1-scaled.png",
    "imageSource": "https://newtheatre.org.au/hubris-and-humiliation/",
    "imageCredit": "官方宣传图 · New Theatre",
    "evidenceUrls": [
      "https://newtheatre.org.au/hubris-and-humiliation/",
      "https://newtheatre.org.au/",
      "https://newtheatre.org.au/map-and-transport/"
    ],
    "sessions": [
      [
        "2027-02-02",
        "19:30",
        "Preview"
      ],
      [
        "2027-02-03",
        "19:30",
        "Preview"
      ],
      [
        "2027-02-04",
        "19:30",
        ""
      ],
      [
        "2027-03-06",
        "14:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": false,
    "schedule": "New Theatre, Newtown · 仅列已明确标注日期的场次，其余场次请查售票页。"
  },
  {
    "id": "nt-underdog-the-other-other-bronte-2027",
    "title": "Underdog: The Other Other Brontë",
    "aliases": [],
    "venue": "newtheatre",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "New Theatre",
    "start": "2027-03-16",
    "end": "2027-04-10",
    "price": 45,
    "priceText": "全价 A$45，预演 A$25，另计手续费",
    "duration": "请查剧院最新公告",
    "desc": "夏洛蒂·勃朗特想讲讲妹妹安妮的故事。可当出版界只肯为极少数女作家留座时，姐妹之间的扶持和竞争也很难分开。",
    "source": "https://newtheatre.org.au/underdog-the-other-other-bronte/",
    "booking": "https://AUNEWTHEATRE.sales.ticketsearch.com/sales/salesevent/171436",
    "bookingLabel": "官方购票",
    "access": "New Theatre, Newtown。无障碍座位请提前向场馆确认。",
    "image": "https://newtheatre.org.au/wp-content/uploads/2026/11/UNDERDOG-APPROVED-scaled.png",
    "imageSource": "https://newtheatre.org.au/underdog-the-other-other-bronte/",
    "imageCredit": "官方宣传图 · New Theatre",
    "evidenceUrls": [
      "https://newtheatre.org.au/underdog-the-other-other-bronte/",
      "https://newtheatre.org.au/",
      "https://newtheatre.org.au/map-and-transport/"
    ],
    "sessions": [
      [
        "2027-03-16",
        "19:30",
        "Preview"
      ],
      [
        "2027-03-17",
        "19:30",
        "Preview"
      ],
      [
        "2027-03-18",
        "19:30",
        ""
      ],
      [
        "2027-04-10",
        "14:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": false,
    "schedule": "New Theatre, Newtown · 仅列已明确标注日期的场次，其余场次请查售票页。"
  },
  {
    "id": "nt-mother-courage-and-her-children-2027",
    "title": "Mother Courage and Her Children",
    "aliases": [],
    "venue": "newtheatre",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "New Theatre",
    "start": "2027-04-20",
    "end": "2027-05-22",
    "price": 45,
    "priceText": "全价 A$45，预演 A$25，另计手续费",
    "duration": "请查剧院最新公告",
    "desc": "欧洲战火正盛，勇气妈妈拖着货车穿越不同阵营，靠战争养活三个孩子。安东尼·斯库斯改编布莱希特的剧作，追问这笔生意的代价。",
    "source": "https://newtheatre.org.au/mother-courage-and-her-children/",
    "booking": "https://AUNEWTHEATRE.sales.ticketsearch.com/sales/salesevent/171438",
    "bookingLabel": "官方购票",
    "access": "New Theatre, Newtown。无障碍座位请提前向场馆确认。",
    "image": "https://newtheatre.org.au/wp-content/uploads/2026/11/MOTHER-COURAGE-APPROVED-scaled.png",
    "imageSource": "https://newtheatre.org.au/mother-courage-and-her-children/",
    "imageCredit": "官方宣传图 · New Theatre",
    "evidenceUrls": [
      "https://newtheatre.org.au/mother-courage-and-her-children/",
      "https://newtheatre.org.au/",
      "https://newtheatre.org.au/map-and-transport/"
    ],
    "sessions": [
      [
        "2027-04-20",
        "19:30",
        "Preview"
      ],
      [
        "2027-04-21",
        "19:30",
        "Preview"
      ],
      [
        "2027-04-22",
        "19:30",
        ""
      ],
      [
        "2027-05-22",
        "14:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": false,
    "schedule": "New Theatre, Newtown · 仅列已明确标注日期的场次，其余场次请查售票页。"
  },
  {
    "id": "nt-the-literati-2027",
    "title": "The Literati",
    "aliases": [],
    "venue": "newtheatre",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "New Theatre",
    "start": "2027-06-01",
    "end": "2027-06-26",
    "price": 45,
    "priceText": "全价 A$45，预演 A$25，另计手续费",
    "duration": "请查剧院最新公告",
    "desc": "朱丽叶想嫁给克林顿，偏爱高谈阔论的母亲和姐姐却相中了一个卖弄学问的诗人。贾斯廷·弗莱明借莫里哀的喜剧，写出全家争夺婚姻决定权的闹剧。",
    "source": "https://newtheatre.org.au/the-literati/",
    "booking": "https://AUNEWTHEATRE.sales.ticketsearch.com/sales/salesevent/171439",
    "bookingLabel": "官方购票",
    "access": "New Theatre, Newtown。无障碍座位请提前向场馆确认。",
    "image": "https://newtheatre.org.au/wp-content/uploads/2026/11/The-Literati-APPROVED-scaled.png",
    "imageSource": "https://newtheatre.org.au/the-literati/",
    "imageCredit": "官方宣传图 · New Theatre",
    "evidenceUrls": [
      "https://newtheatre.org.au/the-literati/",
      "https://newtheatre.org.au/",
      "https://newtheatre.org.au/map-and-transport/"
    ],
    "sessions": [
      [
        "2027-06-01",
        "19:30",
        "Preview"
      ],
      [
        "2027-06-02",
        "19:30",
        "Preview"
      ],
      [
        "2027-06-03",
        "19:30",
        ""
      ],
      [
        "2027-06-26",
        "14:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": false,
    "schedule": "New Theatre, Newtown · 仅列已明确标注日期的场次，其余场次请查售票页。"
  },
  {
    "id": "nt-ruben-guthrie-2027",
    "title": "Ruben Guthrie",
    "aliases": [],
    "venue": "newtheatre",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "New Theatre",
    "start": "2027-07-06",
    "end": "2027-07-31",
    "price": 45,
    "priceText": "全价 A$45，预演 A$25，另计手续费",
    "duration": "请查剧院最新公告",
    "desc": "广告新贵鲁本事业顺利，婚事在即。一次醉酒后的危险举动迫使他正视自己的酒量，也让身边的人不得不重新看待澳洲的酒桌文化。",
    "source": "https://newtheatre.org.au/ruben-guthrie/",
    "booking": "https://AUNEWTHEATRE.sales.ticketsearch.com/sales/salesevent/171441",
    "bookingLabel": "官方购票",
    "access": "New Theatre, Newtown。无障碍座位请提前向场馆确认。",
    "image": "https://newtheatre.org.au/wp-content/uploads/2026/11/RUBEN-GUTHRIE-APPROVED-scaled.png",
    "imageSource": "https://newtheatre.org.au/ruben-guthrie/",
    "imageCredit": "官方宣传图 · New Theatre",
    "evidenceUrls": [
      "https://newtheatre.org.au/ruben-guthrie/",
      "https://newtheatre.org.au/",
      "https://newtheatre.org.au/map-and-transport/"
    ],
    "sessions": [
      [
        "2027-07-06",
        "19:30",
        "Preview"
      ],
      [
        "2027-07-07",
        "19:30",
        "Preview"
      ],
      [
        "2027-07-08",
        "19:30",
        ""
      ],
      [
        "2027-07-31",
        "14:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": false,
    "schedule": "New Theatre, Newtown · 仅列已明确标注日期的场次，其余场次请查售票页。"
  },
  {
    "id": "nt-the-wolves-2027",
    "title": "The Wolves",
    "aliases": [],
    "venue": "newtheatre",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "New Theatre",
    "start": "2027-08-10",
    "end": "2027-09-04",
    "price": 45,
    "priceText": "全价 A$45，预演 A$25，另计手续费",
    "duration": "请查剧院最新公告",
    "desc": "距离足球决赛越来越近，九名少女在五次训练中谈友谊、前途和大学奖学金。队员们一边热身，一边试探自己在球队里的位置。",
    "source": "https://newtheatre.org.au/the-wolves/",
    "booking": "https://AUNEWTHEATRE.sales.ticketsearch.com/sales/salesevent/171442",
    "bookingLabel": "官方购票",
    "access": "New Theatre, Newtown。无障碍座位请提前向场馆确认。",
    "image": "https://newtheatre.org.au/wp-content/uploads/2026/11/THE-WOLVES-APPROVED-scaled.png",
    "imageSource": "https://newtheatre.org.au/the-wolves/",
    "imageCredit": "官方宣传图 · New Theatre",
    "evidenceUrls": [
      "https://newtheatre.org.au/the-wolves/",
      "https://newtheatre.org.au/",
      "https://newtheatre.org.au/map-and-transport/"
    ],
    "sessions": [
      [
        "2027-08-10",
        "19:30",
        "Preview"
      ],
      [
        "2027-08-11",
        "19:30",
        "Preview"
      ],
      [
        "2027-08-12",
        "19:30",
        ""
      ],
      [
        "2027-09-04",
        "14:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": false,
    "schedule": "New Theatre, Newtown · 仅列已明确标注日期的场次，其余场次请查售票页。"
  },
  {
    "id": "nt-under-milkwood-2027",
    "title": "Under Milk Wood",
    "aliases": [],
    "venue": "newtheatre",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "New Theatre",
    "start": "2027-09-28",
    "end": "2027-10-30",
    "price": 45,
    "priceText": "全价 A$45，预演 A$25，另计手续费",
    "duration": "请查剧院最新公告",
    "desc": "海员在梦里归来，恋人再次相见。天亮后，威尔士小镇的居民带着各自的秘密醒来。迪伦·托马斯笔下的一天在众人的声音中展开。",
    "source": "https://newtheatre.org.au/under-milkwood/",
    "booking": "https://AUNEWTHEATRE.sales.ticketsearch.com/sales/salesevent/171443",
    "bookingLabel": "官方购票",
    "access": "New Theatre, Newtown。无障碍座位请提前向场馆确认。",
    "image": "https://newtheatre.org.au/wp-content/uploads/2026/11/Under-Milk-Wood-APPROVED-scaled.png",
    "imageSource": "https://newtheatre.org.au/under-milkwood/",
    "imageCredit": "官方宣传图 · New Theatre",
    "evidenceUrls": [
      "https://newtheatre.org.au/under-milkwood/",
      "https://newtheatre.org.au/",
      "https://newtheatre.org.au/map-and-transport/"
    ],
    "sessions": [
      [
        "2027-09-28",
        "19:30",
        "Preview"
      ],
      [
        "2027-09-29",
        "19:30",
        "Preview"
      ],
      [
        "2027-09-30",
        "19:30",
        ""
      ],
      [
        "2027-10-30",
        "14:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": false,
    "schedule": "New Theatre, Newtown · 仅列已明确标注日期的场次，其余场次请查售票页。"
  },
  {
    "id": "nt-boeing-boeing-2027",
    "title": "Boeing Boeing",
    "aliases": [],
    "venue": "newtheatre",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "New Theatre",
    "start": "2027-11-09",
    "end": "2027-12-11",
    "price": 45,
    "priceText": "全价 A$45，预演 A$25，另计手续费",
    "duration": "请查剧院最新公告",
    "desc": "伯纳德根据航空时刻表周旋于三位空乘未婚妻之间。老友登门那天，航空公司偏偏调整了航班，他的精密计划就此乱套。",
    "source": "https://newtheatre.org.au/boeing-boeing/",
    "booking": "https://AUNEWTHEATRE.sales.ticketsearch.com/sales/salesevent/171444",
    "bookingLabel": "官方购票",
    "access": "New Theatre, Newtown。无障碍座位请提前向场馆确认。",
    "image": "https://newtheatre.org.au/wp-content/uploads/2026/11/BOEING-BOEING-APPROVED-scaled.png",
    "imageSource": "https://newtheatre.org.au/boeing-boeing/",
    "imageCredit": "官方宣传图 · New Theatre",
    "evidenceUrls": [
      "https://newtheatre.org.au/boeing-boeing/",
      "https://newtheatre.org.au/",
      "https://newtheatre.org.au/map-and-transport/"
    ],
    "sessions": [
      [
        "2027-11-09",
        "19:30",
        "Preview"
      ],
      [
        "2027-11-10",
        "19:30",
        "Preview"
      ],
      [
        "2027-11-11",
        "19:30",
        ""
      ],
      [
        "2027-12-11",
        "14:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": false,
    "schedule": "New Theatre, Newtown · 仅列已明确标注日期的场次，其余场次请查售票页。"
  },
  {
    "id": "nt-crimes-of-the-heart-2027",
    "title": "Crimes of the Heart",
    "aliases": [],
    "venue": "newtheatre",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "Sisterinct Productions / New Theatre",
    "start": "2027-01-06",
    "end": "2027-01-23",
    "price": 40,
    "priceText": "全价 A$40，预演 A$20，另计手续费",
    "duration": "120 分钟，无中场休息",
    "desc": "一连串危机让麦格拉思家的三姐妹回到密西西比的小镇。贝丝·亨利在这出黑色喜剧里，让她们翻出旧账，也重新寻找彼此能够依靠的地方。",
    "source": "https://newtheatre.org.au/crimes-of-the-heart/",
    "booking": "https://AUNEWTHEATRE.sales.ticketsearch.com/sales/salesevent/171374",
    "bookingLabel": "官方购票",
    "access": "New Theatre, Newtown。演出提及自杀和家庭暴力。",
    "image": "https://newtheatre.org.au/wp-content/uploads/2026/11/Landscapecrimes-image.png",
    "imageSource": "https://newtheatre.org.au/crimes-of-the-heart/",
    "imageCredit": "官方宣传图 · New Theatre",
    "evidenceUrls": [
      "https://newtheatre.org.au/crimes-of-the-heart/",
      "https://newtheatre.org.au/",
      "https://newtheatre.org.au/map-and-transport/"
    ],
    "sessions": [
      [
        "2027-01-06",
        "19:30",
        "Preview"
      ],
      [
        "2027-01-07",
        "19:30",
        ""
      ],
      [
        "2027-01-23",
        "14:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": false,
    "schedule": "New Theatre, Newtown · 仅列已明确标注日期的场次，其余场次请查售票页。"
  },
  {
    "id": "soh-burnout-paradise-2027",
    "title": "Burnout Paradise",
    "aliases": [],
    "venue": "opera",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "Pony Cam",
    "start": "2027-02-03",
    "end": "2027-02-28",
    "price": null,
    "priceText": "A$55–109.90，每笔订单另加 A$8.95",
    "duration": "70 分钟，无中场休息",
    "desc": "五名演员、四台跑步机和一张越列越长的待办清单。Pony Cam 剧团要一边跑步，一边赶在倒计时结束前完成刷牙之类的日常任务，观众也成了这场实验的见证人。",
    "source": "https://www.sydneyoperahouse.com/theatre/burnout-paradise",
    "booking": "https://www.sydneyoperahouse.com/theatre/burnout-paradise",
    "bookingLabel": "官方购票",
    "access": "Sydney Opera House, Studio。8 岁及以上观众适宜。",
    "image": "https://www.sydneyoperahouse.com/sites/default/files/styles/360x414/public/lookatmedam/48318266-8f61-4f2d-be09-b0c761ebfcfcl.jpg?itok=xAG_jJpf",
    "imageSource": "https://www.sydneyoperahouse.com/theatre/burnout-paradise",
    "imageCredit": "官方宣传图 · Sydney Opera House",
    "evidenceUrls": [
      "https://www.sydneyoperahouse.com/theatre/burnout-paradise",
      "https://www.sydneyoperahouse.com/theatre",
      "https://www.sydneyoperahouse.com/"
    ],
    "sessions": [
      [
        "2027-02-03",
        "19:00",
        "Preview"
      ],
      [
        "2027-02-04",
        "19:00",
        "Preview"
      ],
      [
        "2027-02-05",
        "19:00",
        ""
      ],
      [
        "2027-02-06",
        "13:00",
        ""
      ],
      [
        "2027-02-06",
        "19:00",
        ""
      ],
      [
        "2027-02-07",
        "13:00",
        ""
      ],
      [
        "2027-02-09",
        "19:00",
        ""
      ],
      [
        "2027-02-10",
        "19:00",
        ""
      ],
      [
        "2027-02-11",
        "19:00",
        ""
      ],
      [
        "2027-02-12",
        "19:00",
        ""
      ],
      [
        "2027-02-13",
        "13:00",
        ""
      ],
      [
        "2027-02-13",
        "19:00",
        ""
      ],
      [
        "2027-02-14",
        "13:00",
        ""
      ],
      [
        "2027-02-16",
        "19:00",
        ""
      ],
      [
        "2027-02-17",
        "19:00",
        ""
      ],
      [
        "2027-02-18",
        "19:00",
        ""
      ],
      [
        "2027-02-19",
        "19:00",
        ""
      ],
      [
        "2027-02-20",
        "13:00",
        ""
      ],
      [
        "2027-02-20",
        "19:00",
        ""
      ],
      [
        "2027-02-21",
        "13:00",
        ""
      ],
      [
        "2027-02-23",
        "19:00",
        ""
      ],
      [
        "2027-02-24",
        "19:00",
        ""
      ],
      [
        "2027-02-25",
        "19:00",
        ""
      ],
      [
        "2027-02-26",
        "19:00",
        ""
      ],
      [
        "2027-02-27",
        "13:00",
        ""
      ],
      [
        "2027-02-27",
        "19:00",
        ""
      ],
      [
        "2027-02-28",
        "13:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Sydney Opera House, Studio · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "soh-roleplay-2027",
    "title": "ROLEPLAY",
    "aliases": [],
    "venue": "opera",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "Hannah Reilly",
    "start": "2027-03-03",
    "end": "2027-03-21",
    "price": null,
    "priceText": "A$59.90–99.90，每笔订单另加 A$8.95",
    "duration": "70 分钟，无中场休息",
    "desc": "播客主持人丹妮为了成名重塑自己的公众形象。汉娜·赖利自编自演这部独角戏，让一场关于个人品牌的黑色喜剧逐渐变成心理惊悚故事。",
    "source": "https://www.sydneyoperahouse.com/theatre/roleplay",
    "booking": "https://www.sydneyoperahouse.com/theatre/roleplay",
    "bookingLabel": "官方购票",
    "access": "Sydney Opera House, Studio。18 岁及以上观众适宜。",
    "image": "https://www.sydneyoperahouse.com/sites/default/files/styles/360x414/public/lookatmedam/404aedaa-2749-4929-8df2-62a363b2bc62l.jpg?itok=XJcJ92IZ",
    "imageSource": "https://www.sydneyoperahouse.com/theatre/roleplay",
    "imageCredit": "官方宣传图 · Sydney Opera House",
    "evidenceUrls": [
      "https://www.sydneyoperahouse.com/theatre/roleplay",
      "https://www.sydneyoperahouse.com/theatre",
      "https://www.sydneyoperahouse.com/"
    ],
    "sessions": [
      [
        "2027-03-03",
        "19:15",
        "Preview"
      ],
      [
        "2027-03-04",
        "19:15",
        "Preview"
      ],
      [
        "2027-03-05",
        "19:15",
        ""
      ],
      [
        "2027-03-06",
        "18:15",
        ""
      ],
      [
        "2027-03-06",
        "20:30",
        ""
      ],
      [
        "2027-03-07",
        "18:00",
        ""
      ],
      [
        "2027-03-09",
        "19:15",
        ""
      ],
      [
        "2027-03-10",
        "19:15",
        ""
      ],
      [
        "2027-03-11",
        "19:15",
        ""
      ],
      [
        "2027-03-12",
        "18:15",
        ""
      ],
      [
        "2027-03-12",
        "20:30",
        ""
      ],
      [
        "2027-03-13",
        "18:15",
        ""
      ],
      [
        "2027-03-13",
        "20:30",
        ""
      ],
      [
        "2027-03-14",
        "17:00",
        ""
      ],
      [
        "2027-03-16",
        "19:15",
        ""
      ],
      [
        "2027-03-17",
        "19:15",
        ""
      ],
      [
        "2027-03-18",
        "19:15",
        ""
      ],
      [
        "2027-03-19",
        "18:15",
        ""
      ],
      [
        "2027-03-19",
        "20:30",
        ""
      ],
      [
        "2027-03-20",
        "18:15",
        ""
      ],
      [
        "2027-03-20",
        "20:30",
        ""
      ],
      [
        "2027-03-21",
        "17:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Sydney Opera House, Studio · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "seymour-hamlet-dickinson-2027",
    "title": "Hamlet + Dickinson",
    "aliases": [],
    "venue": "seymour",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "Sport for Jove / Seymour Centre",
    "start": "2027-05-19",
    "end": "2027-05-28",
    "price": 50,
    "priceText": "公众票 A$50，另计手续费",
    "duration": "约 150 分钟，含演后问答",
    "desc": "莎士比亚笔下的哈姆雷特与奥菲莉娅身处巨变之中。Sport for Jove 剧团将两人的命运与艾米莉·狄金森的诗并置，探讨他们难以说出口的情感。",
    "source": "https://www.seymourcentre.com/event/hamlet-dickinson/",
    "booking": "https://www.seymourcentre.com/event/hamlet-dickinson/",
    "bookingLabel": "官方购票",
    "access": "Seymour Centre, York Theatre。含学校场次，公众可订场次请查看剧院页面的公众购票入口。",
    "image": "https://www.seymourcentre.com/media/541gzgdd/seymour-social-hd.jpg?mode=pad&width=1200&height=630",
    "imageSource": "https://www.seymourcentre.com/event/hamlet-dickinson/",
    "imageCredit": "官方宣传图 · Seymour Centre",
    "evidenceUrls": [
      "https://www.seymourcentre.com/event/hamlet-dickinson/",
      "https://www.seymourcentre.com/what-s-on/theatre/",
      "https://www.seymourcentre.com/visit/location-transport/"
    ],
    "sessions": [
      [
        "2027-05-19",
        "13:00",
        ""
      ],
      [
        "2027-05-20",
        "10:00",
        ""
      ],
      [
        "2027-05-21",
        "09:30",
        ""
      ],
      [
        "2027-05-21",
        "13:00",
        ""
      ],
      [
        "2027-05-22",
        "18:30",
        ""
      ],
      [
        "2027-05-24",
        "10:00",
        ""
      ],
      [
        "2027-05-25",
        "09:30",
        ""
      ],
      [
        "2027-05-25",
        "13:00",
        ""
      ],
      [
        "2027-05-26",
        "10:00",
        ""
      ],
      [
        "2027-05-27",
        "10:00",
        ""
      ],
      [
        "2027-05-28",
        "10:00",
        ""
      ],
      [
        "2027-05-28",
        "18:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Seymour Centre, York Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "seymour-prometheus-2027",
    "title": "Prometheus",
    "aliases": [],
    "venue": "seymour",
    "genre": "话剧",
    "scale": "独立制作",
    "company": "Sport for Jove / Seymour Centre",
    "start": "2027-11-26",
    "end": "2027-11-26",
    "price": 50,
    "priceText": "公众票 A$50，另计手续费",
    "duration": "约 80 分钟，含演后问答",
    "desc": "普罗米修斯盗火的神话来到人工智能时代。在达米安·瑞安的新剧里，人类造出了会思考的机器，也要面对创造者的责任。",
    "source": "https://www.seymourcentre.com/event/prometheus/",
    "booking": "https://www.seymourcentre.com/event/prometheus/",
    "bookingLabel": "官方购票",
    "access": "Seymour Centre, Everest Theatre。含学校场次，公众可订场次请查看剧院页面的公众购票入口。",
    "image": "https://www.seymourcentre.com/media/541lkyph/seymour-social-prometheus.png?mode=pad&width=1200&height=630",
    "imageSource": "https://www.seymourcentre.com/event/prometheus/",
    "imageCredit": "官方宣传图 · Seymour Centre",
    "evidenceUrls": [
      "https://www.seymourcentre.com/event/prometheus/",
      "https://www.seymourcentre.com/what-s-on/theatre/",
      "https://www.seymourcentre.com/visit/location-transport/"
    ],
    "sessions": [
      [
        "2027-11-26",
        "11:00",
        ""
      ],
      [
        "2027-11-26",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Seymour Centre, Everest Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "enmore-lenamoon-2027",
    "title": "Lena Moon: Underthinker",
    "aliases": [],
    "venue": "enmore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Lena Moon",
    "start": "2027-05-06",
    "end": "2027-05-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "莉娜·穆恩决定改掉想太多的习惯，于是写了一整场关于思考的喜剧。这个办法到底有没有用，她还在想。",
    "source": "https://www.enmoretheatre.com.au/event/lenamoon/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173011",
    "bookingLabel": "官方购票",
    "access": "Enmore Loft。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/UNDE_SYCF_1600x900.jpg",
    "imageSource": "https://www.enmoretheatre.com.au/event/lenamoon/",
    "imageCredit": "官方宣传图 · Enmore Theatre",
    "evidenceUrls": [
      "https://www.enmoretheatre.com.au/event/lenamoon/",
      "https://www.enmoretheatre.com.au/genre/comedy-stand-up/",
      "https://www.enmoretheatre.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-06",
        "18:30",
        ""
      ],
      [
        "2027-05-07",
        "18:30",
        ""
      ],
      [
        "2027-05-08",
        "18:30",
        ""
      ],
      [
        "2027-05-09",
        "17:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Enmore Loft · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-the-saturday-showcase-57-2027",
    "title": "The Saturday Showcase",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "The Comedy Store",
    "start": "2027-01-02",
    "end": "2027-01-02",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "来自澳洲和海外的喜剧演员轮流上台，熟面孔和新秀分享同一个周六傍晚的舞台。",
    "source": "https://www.comedystore.com.au/event/the-saturday-showcase-57/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173151",
    "bookingLabel": "官方购票",
    "access": "The Comedy Store。18:00 开门，18:30 开演。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/09/Showcase-Sat-Early-Show1.jpg",
    "imageSource": "https://www.comedystore.com.au/event/the-saturday-showcase-57/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/the-saturday-showcase-57/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-01-02",
        "18:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "The Comedy Store · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-the-saturday-late-show-62-2027",
    "title": "The Saturday Late Show",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "The Comedy Store",
    "start": "2027-01-02",
    "end": "2027-01-02",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "周六夜深，喜剧演员换上一套更放得开的段子，台下观众也随时可能接过话头。",
    "source": "https://www.comedystore.com.au/event/the-saturday-late-show-62/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173151",
    "bookingLabel": "官方购票",
    "access": "The Comedy Store。20:30 开门，21:00 开演。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/11/Showcase-Sat-Late-Show1.jpg",
    "imageSource": "https://www.comedystore.com.au/event/the-saturday-late-show-62/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/the-saturday-late-show-62/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-01-02",
        "21:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "The Comedy Store · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-sara-pascoe-jazz-work-in-progress-2027",
    "title": "Sara Pascoe: Jazz (Work in Progress)",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Sara Pascoe",
    "start": "2027-01-07",
    "end": "2027-01-08",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "萨拉·帕斯科在小厅试演《Jazz》的新段子，从爵士乐的节奏聊到人们对这种音乐的想象。这是正式巡演前的试演。",
    "source": "https://www.comedystore.com.au/event/sara-pascoe-jazz-work-in-progress/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172581",
    "bookingLabel": "官方购票",
    "access": "Comedy Store Too。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/CE27-SARA-PASCOE-HERO-16_9.jpg",
    "imageSource": "https://www.comedystore.com.au/event/sara-pascoe-jazz-work-in-progress/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/sara-pascoe-jazz-work-in-progress/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-01-07",
        "19:00",
        ""
      ],
      [
        "2027-01-08",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Comedy Store Too · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-cost-of-living-comedy-25-incl-drink-2027",
    "title": "Weekend Warm Up: Thursday Showcase",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "The Comedy Store",
    "start": "2027-01-07",
    "end": "2027-01-07",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "周四就把周末提前开场，几位喜剧演员各带一段单口亮相。票价含一杯饮品。",
    "source": "https://www.comedystore.com.au/event/cost-of-living-comedy-25-incl-drink/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173151",
    "bookingLabel": "官方购票",
    "access": "The Comedy Store。19:00 开门，19:30 开演。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Copy-of-Enmore-Comedy-Club-Line-Up-Tile-1600-×-900px.jpg",
    "imageSource": "https://www.comedystore.com.au/event/cost-of-living-comedy-25-incl-drink/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/cost-of-living-comedy-25-incl-drink/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-01-07",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "The Comedy Store · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-the-friday-showcase-56-2027",
    "title": "The Friday Showcase",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "The Comedy Store",
    "start": "2027-01-08",
    "end": "2027-01-08",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "本地演员与来访的喜剧人轮番登场，把不同风格的单口喜剧装进同一个周五晚上。",
    "source": "https://www.comedystore.com.au/event/the-friday-showcase-56/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173151",
    "bookingLabel": "官方购票",
    "access": "The Comedy Store。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Showcase-Friday.jpg",
    "imageSource": "https://www.comedystore.com.au/event/the-friday-showcase-56/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/the-friday-showcase-56/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-01-08",
        "20:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "The Comedy Store · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-sunthar-v-live-in-australia-2027",
    "title": "Sunthar V Live in Australia",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Sunthar V Live in Australia",
    "start": "2027-01-09",
    "end": "2027-01-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "泰米尔裔加拿大喜剧演员 Sunthar V 重返悉尼，把上次澳洲之行的见闻编成个人故事，聊不同文化之间的误会与默契。",
    "source": "https://www.comedystore.com.au/event/sunthar-v-live-in-australia/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/174008",
    "bookingLabel": "官方购票",
    "access": "The Comedy Store。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/SuntharV_Sydney_Updated_16x9.jpg",
    "imageSource": "https://www.comedystore.com.au/event/sunthar-v-live-in-australia/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/sunthar-v-live-in-australia/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-01-09",
        "16:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "The Comedy Store · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-roast-battle-3-2027",
    "title": "Roast Battle",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "The Comedy Store",
    "start": "2027-02-27",
    "end": "2027-02-27",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "八名喜剧演员两两交锋，用四轮互相调侃的比赛考验彼此的反应速度。",
    "source": "https://www.comedystore.com.au/event/roast-battle-3/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/174065",
    "bookingLabel": "官方购票",
    "access": "Comedy Store Too。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Untitled-Design-11.jpg",
    "imageSource": "https://www.comedystore.com.au/event/roast-battle-3/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/roast-battle-3/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-02-27",
        "21:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Comedy Store Too · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-fady-kassab-2027",
    "title": "Fady Kassab",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Fady Kassab",
    "start": "2027-02-26",
    "end": "2027-02-26",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "悉尼喜剧人法迪·卡萨布曾赢得澳洲 RAW Comedy 大赛。这次他带着巡演专场《Alive on Stage》回到本地舞台。",
    "source": "https://www.comedystore.com.au/event/fady-kassab/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/174063",
    "bookingLabel": "官方购票",
    "access": "The Comedy Store。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Fady-Kassab-1920x1080-1.jpg",
    "imageSource": "https://www.comedystore.com.au/event/fady-kassab/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/fady-kassab/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-02-26",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "The Comedy Store · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-anthony-locascio-festival-preview-2027",
    "title": "Anthony Locascio: Festival Preview",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Anthony Locascio",
    "start": "2027-01-23",
    "end": "2027-01-23",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "安东尼·洛卡西奥用移民家庭里的故事试演新段子，聊一个人怎样同时应付传统观念和自己的想法。",
    "source": "https://www.comedystore.com.au/event/anthony-locascio-festival-preview/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/174049",
    "bookingLabel": "官方购票",
    "access": "Comedy Store Too。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Joke-Lab-Festival-Previews-headers2.jpg",
    "imageSource": "https://www.comedystore.com.au/event/anthony-locascio-festival-preview/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/anthony-locascio-festival-preview/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-01-23",
        "18:15",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Comedy Store Too · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-killian-sundermann-killian-dollar-baby-2027",
    "title": "Killian Sundermann: Killian Dollar Baby",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Killian Sundermann",
    "start": "2027-04-08",
    "end": "2027-04-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "爱尔兰喜剧演员基利安·桑德曼把《Killian Dollar Baby》带到悉尼。观众熟悉的网络短剧表演，在这里换成近距离的现场演出。",
    "source": "https://www.comedystore.com.au/event/killian-sundermann-killian-dollar-baby/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173796",
    "bookingLabel": "官方购票",
    "access": "Comedy Store Too。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/CE27-KILLIAN-SUNDERMANN-HERO-1600-x-900-px.jpg",
    "imageSource": "https://www.comedystore.com.au/event/killian-sundermann-killian-dollar-baby/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/killian-sundermann-killian-dollar-baby/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-04-08",
        "18:45",
        ""
      ],
      [
        "2027-04-09",
        "18:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Comedy Store Too · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-alice-fraser-2027",
    "title": "Alice Fraser",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Alice Fraser",
    "start": "2027-01-09",
    "end": "2027-01-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "研究过男子气概和科技的爱丽丝·弗雷泽想帮男人解决难题，手上却还接了另一份差事，得给扫地机器人上课。",
    "source": "https://www.comedystore.com.au/event/alice-fraser/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172973",
    "bookingLabel": "官方购票",
    "access": "Comedy Store Too。18:30 开门，19:00 开演。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/main-image-16-9-update.jpg",
    "imageSource": "https://www.comedystore.com.au/event/alice-fraser/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/alice-fraser/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-01-09",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Comedy Store Too · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-ray-badran-festival-preview-2027",
    "title": "Ray Badran: Festival Preview",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Ray Badran",
    "start": "2027-01-14",
    "end": "2027-01-23",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "雷·巴德兰把为喜剧节准备的新段子带进 Joke Lab，借两场试演看看哪些笑话能留下来。",
    "source": "https://www.comedystore.com.au/event/ray-badran-festival-preview/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173334",
    "bookingLabel": "官方购票",
    "access": "Comedy Store Too。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/23.jpg",
    "imageSource": "https://www.comedystore.com.au/event/ray-badran-festival-preview/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/ray-badran-festival-preview/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-01-14",
        "19:00",
        ""
      ],
      [
        "2027-01-23",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Comedy Store Too · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-teardrops-on-my-dildo-the-endurance-2027",
    "title": "Teardrops on My Dildo: The Endurance",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Teardrops on My Dildo",
    "start": "2027-01-15",
    "end": "2027-01-15",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "这场成人喜剧延续《Teardrops on My Dildo》系列，以两小时直白的笑话和故事挑战观众的笑点。",
    "source": "https://www.comedystore.com.au/event/teardrops-on-my-dildo-the-endurance/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/169044",
    "bookingLabel": "官方购票",
    "access": "Comedy Store Too。本场含成人题材。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/09/Plain-169.png",
    "imageSource": "https://www.comedystore.com.au/event/teardrops-on-my-dildo-the-endurance/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/teardrops-on-my-dildo-the-endurance/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-01-15",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Comedy Store Too · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-harry-jun-cameron-james-festival-preview-2027",
    "title": "Harry Jun & Cameron James: Festival Preview",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Harry Jun & Cameron James",
    "start": "2027-01-21",
    "end": "2027-01-21",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "哈里·俊和卡梅伦·詹姆斯共用一晚的舞台，在喜剧节前各自试演新作。",
    "source": "https://www.comedystore.com.au/event/harry-jun-cameron-james-festival-preview/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173339",
    "bookingLabel": "官方购票",
    "access": "Comedy Store Too。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Joke-Lab-Festival-Previews-headers1.jpg",
    "imageSource": "https://www.comedystore.com.au/event/harry-jun-cameron-james-festival-preview/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/harry-jun-cameron-james-festival-preview/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-01-21",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Comedy Store Too · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-the-saturday-showcase-61-2027",
    "title": "The Saturday Showcase",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "The Comedy Store",
    "start": "2027-01-09",
    "end": "2027-01-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "一月第二个周六，喜剧俱乐部把巡演演员和本地新面孔排在同一场，让观众一晚听到几种不同的喜剧风格。",
    "source": "https://www.comedystore.com.au/event/the-saturday-showcase-61/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173151",
    "bookingLabel": "官方购票",
    "access": "The Comedy Store。18:00 开门，18:30 开演。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/09/Showcase-Sat-Early-Show1.jpg",
    "imageSource": "https://www.comedystore.com.au/event/the-saturday-showcase-61/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/the-saturday-showcase-61/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-01-09",
        "18:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "The Comedy Store · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "comedystore-the-saturday-late-show-49-2027",
    "title": "The Saturday Late Show",
    "aliases": [],
    "venue": "comedystore",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "The Comedy Store",
    "start": "2027-01-09",
    "end": "2027-01-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "一月九日的周六晚场由多位喜剧人接力，把即兴交流和个人段子穿插在一起。",
    "source": "https://www.comedystore.com.au/event/the-saturday-late-show-49/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173151",
    "bookingLabel": "官方购票",
    "access": "The Comedy Store。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/11/Showcase-Sat-Late-Show1.jpg",
    "imageSource": "https://www.comedystore.com.au/event/the-saturday-late-show-49/",
    "imageCredit": "官方宣传图 · The Comedy Store",
    "evidenceUrls": [
      "https://www.comedystore.com.au/event/the-saturday-late-show-49/",
      "https://www.comedystore.com.au/"
    ],
    "sessions": [
      [
        "2027-01-09",
        "20:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "The Comedy Store · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-robby-hoffman-2027",
    "title": "Robby Hoffman",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Robby Hoffman",
    "start": "2027-02-05",
    "end": "2027-02-05",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "编剧、演员罗比·霍夫曼把自己在镜头前后的观察带到悉尼。在同晚的两场个人单口里，她亲自站到话筒前。",
    "source": "https://www.factorytheatre.com.au/event/robby-hoffman/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=ROBBYHOF27",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/09/ROBBY_FACTORY_CLEAN_1600X900.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/robby-hoffman/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/robby-hoffman/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-02-05",
        "18:30",
        ""
      ],
      [
        "2027-02-05",
        "21:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-thalia-joan-everythings-fine-2027",
    "title": "Thalia Joan: Everything’s Fine",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Thalia Joan",
    "start": "2027-02-18",
    "end": "2027-02-18",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "车坏了，蓝牙音箱还不停重复正在寻找连接。塔莉娅·琼忽然觉得，这台机器倒是说出了自己的心事。",
    "source": "https://www.factorytheatre.com.au/event/thalia-joan-everythings-fine/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173144",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Fusebox。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Untitled-Design-13.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/thalia-joan-everythings-fine/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/thalia-joan-everythings-fine/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-02-18",
        "20:15",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Fusebox · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-brandy-tsang-not-done-yet-2027",
    "title": "Brandy Tsang: Not Done Yet",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Brandy Tsang",
    "start": "2027-02-18",
    "end": "2027-02-19",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "布兰迪·曾带着新故事回到舞台，聊自己作为女同性恋在悉尼的日常，以及越来越大胆的生活尝试。",
    "source": "https://www.factorytheatre.com.au/event/brandy-tsang-not-done-yet/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173158",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Terminal。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Brandy-Tsang-Updated-16-x-9.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/brandy-tsang-not-done-yet/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/brandy-tsang-not-done-yet/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-02-18",
        "20:30",
        ""
      ],
      [
        "2027-02-19",
        "20:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Terminal · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-perfectly-queer-chris-matthews-darby-2027",
    "title": "Perfectly Queer: Chris Matthews-Darby",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Chris Matthews-Darby",
    "start": "2027-02-19",
    "end": "2027-02-19",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "克里斯·马修斯-达比拿自己对性身份的不安开玩笑，追问为什么连做自己也会有冒牌者的感觉。",
    "source": "https://www.factorytheatre.com.au/event/perfectly-queer-chris-matthews-darby/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173159",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Terminal。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/IMG_8762.jpeg",
    "imageSource": "https://www.factorytheatre.com.au/event/perfectly-queer-chris-matthews-darby/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/perfectly-queer-chris-matthews-darby/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-02-19",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Terminal · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-kath-ebbs-in-my-defence-2027",
    "title": "Kath Ebbs: In My Defence",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Kath Ebbs",
    "start": "2027-02-19",
    "end": "2027-02-19",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "凯丝·埃布斯循着一次次分手的足迹重看自己的约会史，试着为当初那些混乱的选择辩护。",
    "source": "https://www.factorytheatre.com.au/event/kath-ebbs-in-my-defence/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173145",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Fusebox。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/KATH00421.JPEG",
    "imageSource": "https://www.factorytheatre.com.au/event/kath-ebbs-in-my-defence/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/kath-ebbs-in-my-defence/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-02-19",
        "20:15",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Fusebox · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-frankie-rowsthorn-festival-preview-2027",
    "title": "Frankie Rowsthorn: Festival Preview",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Frankie Rowsthorn",
    "start": "2027-02-25",
    "end": "2027-02-25",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "弗兰基·罗斯索恩在 Joke Lab 先试一轮为喜剧节准备的段子，让观众听到作品成形前的版本。",
    "source": "https://www.factorytheatre.com.au/event/frankie-rowsthorn-festival-preview/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173345",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Terminal。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Joke-Lab-Festival-Previews-headers-3.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/frankie-rowsthorn-festival-preview/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/frankie-rowsthorn-festival-preview/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-02-25",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Terminal · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-luke-heggie-festival-preview-2027",
    "title": "Luke Heggie: Festival Preview",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Luke Heggie",
    "start": "2027-02-25",
    "end": "2027-02-25",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "卢克·赫吉在正式喜剧节专场之前试讲新段子，现场反应将决定笑话的去留。",
    "source": "https://www.factorytheatre.com.au/event/luke-heggie-festival-preview/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173346",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Terminal。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/1.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/luke-heggie-festival-preview/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/luke-heggie-festival-preview/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-02-25",
        "20:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Terminal · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "thomas-green-brainstorm-3rd-show",
    "title": "Thomas Green - Brainstorm | 3rd Show",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Thomas Green",
    "start": "2027-03-13",
    "end": "2027-03-13",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "60 分钟",
    "desc": "托马斯·格林在一次自我发现后，开始梳理自己如何一次次被突如其来的念头带离原来的计划。",
    "source": "https://www.factorytheatre.com.au/event/thomas-green/",
    "booking": "https://moshtix.com.au/v2/event/thomas-green-brainstorm-3rd-show/200546",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。3 月 13 日 16:30 加场，晚场另售。请查余票及候补。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/06/1a7466e6-3c03-4a8e-9e0a-193bc3f1c259.jpeg",
    "imageSource": "https://www.factorytheatre.com.au/event/thomas-green/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/thomas-green/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-03-13",
        "16:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-giuseppe-the-mc-born-here-foreigner-2027",
    "title": "Giuseppe the MC: Born Here Foreigner",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Giuseppe the MC",
    "start": "2027-04-17",
    "end": "2027-04-17",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "意大利裔加拿大喜剧演员朱塞佩讲述在加拿大出生、却在家中沿袭意大利生活方式的成长经历。",
    "source": "https://www.factorytheatre.com.au/event/giuseppe-the-mc-born-here-foreigner/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/170922",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/10/01_SCF-PCF_Website_1600x900.png",
    "imageSource": "https://www.factorytheatre.com.au/event/giuseppe-the-mc-born-here-foreigner/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/giuseppe-the-mc-born-here-foreigner/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-17",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-sarah-keyworth-sushi-and-a-pot-of-cream-2027",
    "title": "Sarah Keyworth: Sushi and a Pot of Cream",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Sarah Keyworth",
    "start": "2027-04-20",
    "end": "2027-04-21",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "火车上一位陌生男子随口说了句话，萨拉·基沃思却想起了织毛衣。一趟旅途中的小插曲就此变成一场单口喜剧。",
    "source": "https://www.factorytheatre.com.au/event/sarah-keyworth-sushi-and-a-pot-of-cream/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173057",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/SK-800x600.png",
    "imageSource": "https://www.factorytheatre.com.au/event/sarah-keyworth-sushi-and-a-pot-of-cream/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/sarah-keyworth-sushi-and-a-pot-of-cream/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-20",
        "19:00",
        ""
      ],
      [
        "2027-04-21",
        "20:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-kuah-jenhan-i-shouldnt-have-fallen-in-love-with-a-spy-2027",
    "title": "Kuah Jenhan: I Shouldn’t Have Fallen in Love with a Spy",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Kuah Jenhan",
    "start": "2027-04-21",
    "end": "2027-04-23",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "2014 年，女友告诉 Kuah Jenhan 自己是间谍。他信了，转身就逃。这场单口重访浪漫幻想突然变成逃生故事的那一刻。",
    "source": "https://www.factorytheatre.com.au/event/kuah-jenhan-i-shouldnt-have-fallen-in-love-with-a-spy/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172567",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Matchbox。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/1600x900-1-2.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/kuah-jenhan-i-shouldnt-have-fallen-in-love-with-a-spy/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/kuah-jenhan-i-shouldnt-have-fallen-in-love-with-a-spy/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-21",
        "18:45",
        ""
      ],
      [
        "2027-04-22",
        "18:45",
        ""
      ],
      [
        "2027-04-23",
        "18:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Matchbox · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-lara-ricote-inkling-2027",
    "title": "Lara Ricote: Inkling",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Lara Ricote",
    "start": "2027-04-21",
    "end": "2027-04-23",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "在博物馆跟陌生人吵了一架，拉拉·里科特决定认真面对自己的情绪，连一段六年感情的结束也得重新审视。",
    "source": "https://www.factorytheatre.com.au/event/lara-ricote-inkling/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172885",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Terminal。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/LR-1600x900.png",
    "imageSource": "https://www.factorytheatre.com.au/event/lara-ricote-inkling/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/lara-ricote-inkling/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-21",
        "19:00",
        ""
      ],
      [
        "2027-04-22",
        "19:00",
        ""
      ],
      [
        "2027-04-23",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Terminal · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-mark-watson-the-threshold-2027",
    "title": "Mark Watson: The Threshold",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Mark Watson",
    "start": "2027-04-21",
    "end": "2027-04-21",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "讨债人突然找上门来，马克·沃森只得面对那些一直被自己挡在门外的难题。",
    "source": "https://www.factorytheatre.com.au/event/mark-watson-the-threshold/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/171795",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/11/Mark-Watson-main-image.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/mark-watson-the-threshold/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/mark-watson-the-threshold/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-21",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-micky-overman-dont-threaten-me-with-a-good-time-2027",
    "title": "Micky Overman: Don’t Threaten Me with a Good Time",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Micky Overman",
    "start": "2027-04-21",
    "end": "2027-04-25",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "米基·奥弗曼的日子越过越好，世界的新闻却越来越糟。她想弄明白，在这样的时刻该怎样享受自己的好运。",
    "source": "https://www.factorytheatre.com.au/event/micky-overman-dont-threaten-me-with-a-good-time/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172091",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Workshop。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/CE27-MICKY-OVERMAN-HERO-1600-x-900-px.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/micky-overman-dont-threaten-me-with-a-good-time/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/micky-overman-dont-threaten-me-with-a-good-time/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-21",
        "19:00",
        ""
      ],
      [
        "2027-04-22",
        "19:00",
        ""
      ],
      [
        "2027-04-23",
        "19:00",
        ""
      ],
      [
        "2027-04-24",
        "19:00",
        ""
      ],
      [
        "2027-04-25",
        "18:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Workshop · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-li-jin-hao-falling-from-a-moon-2027",
    "title": "Li Jin Hao: Falling from a Moon",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Li Jin Hao",
    "start": "2027-04-21",
    "end": "2027-04-23",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "小时候 Li Jin Hao 偷偷藏鸡块，长大后瞒着妈妈的东西换成了香烟。他借这些小秘密回望轻得像在月球上生活的童年。",
    "source": "https://www.factorytheatre.com.au/event/li-jin-hao-falling-from-a-moon/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/171894",
    "bookingLabel": "官方购票",
    "access": "Factory Floor。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Li-Jin-Hao-1600-x-900.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/li-jin-hao-falling-from-a-moon/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/li-jin-hao-falling-from-a-moon/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-21",
        "19:45",
        ""
      ],
      [
        "2027-04-22",
        "19:45",
        ""
      ],
      [
        "2027-04-23",
        "19:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Floor · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-sam-eley-is-basil-crumbwick-soul-sewage-2027",
    "title": "Sam Eley Is Basil Crumbwick: Soul Sewage",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Sam Eley",
    "start": "2027-04-21",
    "end": "2027-04-25",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "萨姆·伊利化身令人坐立不安的坏家伙巴兹尔·克伦布威克，把反派角色放到深夜喜剧的正中央。",
    "source": "https://www.factorytheatre.com.au/event/sam-eley-is-basil-crumbwick-soul-sewage/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172592",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Matchbox。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/1600x900-2.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/sam-eley-is-basil-crumbwick-soul-sewage/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/sam-eley-is-basil-crumbwick-soul-sewage/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-21",
        "21:30",
        ""
      ],
      [
        "2027-04-22",
        "21:30",
        ""
      ],
      [
        "2027-04-23",
        "21:30",
        ""
      ],
      [
        "2027-04-24",
        "21:30",
        ""
      ],
      [
        "2027-04-25",
        "20:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Matchbox · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-harland-williams-theyre-shrimp-not-prawns-2027",
    "title": "Harland Williams: They’re Shrimp, Not Prawns!",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Harland Williams",
    "start": "2027-04-22",
    "end": "2027-04-23",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "哈兰·威廉姆斯从澳洲人给虾起的名字聊起，把熟悉的日常用语引向荒唐的联想。",
    "source": "https://www.factorytheatre.com.au/event/harland-williams-theyre-shrimp-not-prawns/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173184",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Original-Textless-1600x900.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/harland-williams-theyre-shrimp-not-prawns/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/harland-williams-theyre-shrimp-not-prawns/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-22",
        "20:45",
        ""
      ],
      [
        "2027-04-23",
        "20:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-grace-campbell-2027",
    "title": "Grace Campbell",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Grace Campbell",
    "start": "2027-04-23",
    "end": "2027-04-23",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "格蕾丝·坎贝尔在《The Lady Is a Tramp》里谈自己如何应对外界的标签，以及不再费力迎合这些期待之后的生活。",
    "source": "https://www.factorytheatre.com.au/event/grace-campbell/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173963",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/GraceCampbell27-SCF-1600x900-TEXTFREE.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/grace-campbell/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/grace-campbell/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-23",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-joel-creasey-is-it-me-2027",
    "title": "Joel Creasey: Is It Me?",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Joel Creasey",
    "start": "2027-04-24",
    "end": "2027-04-24",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "二十年前一个周四的晚上，乔尔·克里西第一次在北珀斯的酒吧讲单口。他从那个晚上讲起，回看此后的舞台生涯。",
    "source": "https://www.factorytheatre.com.au/event/joel-creasey-is-it-me-the-factory-theatre/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172574",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/Untitled-design-7.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/joel-creasey-is-it-me-the-factory-theatre/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/joel-creasey-is-it-me-the-factory-theatre/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-24",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-lawrence-mooney-fools-paradise-2027",
    "title": "Lawrence Mooney: Fool’s Paradise",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Lawrence Mooney",
    "start": "2027-04-24",
    "end": "2027-04-24",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "劳伦斯·穆尼邀请观众戴上他的玫瑰色眼镜，看看只要装作没看见，生活里的难题能被搁置多久。",
    "source": "https://www.factorytheatre.com.au/event/lawrence-mooney-fools-paradise-the-factory-theatre/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172699",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/LawrenceMooney_1600x900-1.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/lawrence-mooney-fools-paradise-the-factory-theatre/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/lawrence-mooney-fools-paradise-the-factory-theatre/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-24",
        "20:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-mish-wittrup-sooky-baby-2027",
    "title": "Mish Wittrup: Sooky Baby",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Mish Wittrup",
    "start": "2027-04-28",
    "end": "2027-05-02",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "别人劝米什·威特鲁普别再这么爱哭，她索性把这句话搬上舞台，聊聊被人嫌太敏感的滋味。",
    "source": "https://www.factorytheatre.com.au/event/mish-wittrup-sooky-baby/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172801",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Matchbox。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/SCF-Mish-Wittrup-1600-x-900.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/mish-wittrup-sooky-baby/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/mish-wittrup-sooky-baby/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-28",
        "20:00",
        ""
      ],
      [
        "2027-04-29",
        "20:00",
        ""
      ],
      [
        "2027-04-30",
        "20:00",
        ""
      ],
      [
        "2027-05-01",
        "20:00",
        ""
      ],
      [
        "2027-05-02",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Matchbox · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-dan-rath-portal-2027",
    "title": "Dan Rath: Portal",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Dan Rath",
    "start": "2027-04-29",
    "end": "2027-04-30",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "丹·拉斯从一次又一次的失败讲到在网上穷追不舍的汽车广告，把注意力被打断的日常编成喜剧。",
    "source": "https://www.factorytheatre.com.au/event/dan-rath-portal/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172471",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/DanRath_2027_1080x1080.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/dan-rath-portal/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/dan-rath-portal/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-29",
        "20:45",
        ""
      ],
      [
        "2027-04-30",
        "20:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-tofiga-fepuleai-fresh-since-ages-ago-2027",
    "title": "Tofiga Fepulea’i: Fresh Since Ages Ago",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Tofiga Fepulea’i",
    "start": "2027-04-30",
    "end": "2027-04-30",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "托菲加·费普利艾让塔拉阿姨和山姆叔叔等熟悉的家庭角色重返舞台，串起一组关于家人的喜剧短剧。",
    "source": "https://www.factorytheatre.com.au/event/tofiga-fepuleai-fresh-since-ages-ago-the-factory-theatre/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/171424",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/10/1600-x-900px1.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/tofiga-fepuleai-fresh-since-ages-ago-the-factory-theatre/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/tofiga-fepuleai-fresh-since-ages-ago-the-factory-theatre/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-30",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-hunter-smith-nan-man-2027",
    "title": "Hunter Smith: Nan Man",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Hunter Smith",
    "start": "2027-05-01",
    "end": "2027-05-02",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "有些孩子更黏爸爸或妈妈，亨特·史密斯却从小就爱跟着奶奶。他的单口专场从这段祖孙关系讲起。",
    "source": "https://www.factorytheatre.com.au/event/hunter-smith-nan-man/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172616",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Matchbox。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/Website-1600-x-900-1.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/hunter-smith-nan-man/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/hunter-smith-nan-man/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-01",
        "18:45",
        ""
      ],
      [
        "2027-05-02",
        "17:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Matchbox · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-connor-burns-flow-2027",
    "title": "Connor Burns: Flow",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Connor Burns",
    "start": "2027-05-01",
    "end": "2027-05-02",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "苏格兰喜剧人康纳·伯恩斯携全新专场《Flow》来到悉尼，在工厂剧院连演两晚。",
    "source": "https://www.factorytheatre.com.au/event/connor-burns-flow-the-factory-theatre/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/170120",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/10/Connor-1600x90002.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/connor-burns-flow-the-factory-theatre/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/connor-burns-flow-the-factory-theatre/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-01",
        "19:00",
        ""
      ],
      [
        "2027-05-02",
        "18:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-sammy-petersen-2027",
    "title": "Sammy Petersen: Hi Depressed, I’m Dad.",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Sammy Petersen",
    "start": "2027-05-05",
    "end": "2027-05-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "萨米·彼得森试着弄清自己是什么样的人，故事里还有一只名叫 Missy Diggins 的狗。",
    "source": "https://www.factorytheatre.com.au/event/sammy-petersen/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/171964",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Matchbox。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/image3.jpeg",
    "imageSource": "https://www.factorytheatre.com.au/event/sammy-petersen/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/sammy-petersen/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-05",
        "18:45",
        ""
      ],
      [
        "2027-05-06",
        "18:45",
        ""
      ],
      [
        "2027-05-07",
        "18:45",
        ""
      ],
      [
        "2027-05-08",
        "18:45",
        ""
      ],
      [
        "2027-05-09",
        "17:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Matchbox · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-daniel-connell-born-to-pull-legs-factory-floor-2027",
    "title": "Daniel Connell: Born to Pull Legs",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Daniel Connell",
    "start": "2027-05-05",
    "end": "2027-05-07",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "丹尼尔·康奈尔带着一小时的新段子回到喜剧节，在 Factory Floor 连演三场。",
    "source": "https://www.factorytheatre.com.au/event/daniel-connell-born-to-pull-legs-factory-floor/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172462",
    "bookingLabel": "官方购票",
    "access": "Factory Floor。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/DanielConnell_1600x900.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/daniel-connell-born-to-pull-legs-factory-floor/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/daniel-connell-born-to-pull-legs-factory-floor/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-05",
        "19:45",
        ""
      ],
      [
        "2027-05-06",
        "19:45",
        ""
      ],
      [
        "2027-05-07",
        "19:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Floor · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-luke-mcgregor-goooood-2027",
    "title": "Luke McGregor: Goooood",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Luke McGregor",
    "start": "2027-05-07",
    "end": "2027-05-07",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "卢克·麦格雷戈嘴上说自己过得挺好，心里却装着一连串担忧，从世界局势一直想到亿万富豪们究竟替谁打算。",
    "source": "https://www.factorytheatre.com.au/event/luke-mcgregor-goooood-the-factory-theatre/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/171332",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/11/LUK27_SCF_1600x9002.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/luke-mcgregor-goooood-the-factory-theatre/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/luke-mcgregor-goooood-the-factory-theatre/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-07",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-a-foreign-affair-jake-howie-2027",
    "title": "Jake Howie: A Foreign Affair",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Jake Howie",
    "start": "2027-05-08",
    "end": "2027-05-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "杰克·豪伊回忆自己少年时迷上异国爱情喜剧的日子，聊电影里的旅行艳遇如何塑造他对爱情的期待。",
    "source": "https://www.factorytheatre.com.au/event/a-foreign-affair-jake-howie/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172571",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Fusebox。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/Untitled-design-5.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/a-foreign-affair-jake-howie/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/a-foreign-affair-jake-howie/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-08",
        "18:45",
        ""
      ],
      [
        "2027-05-09",
        "17:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Fusebox · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-rohanarneil-2027",
    "title": "Rohan Arneil",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Rohan Arneil",
    "start": "2027-05-08",
    "end": "2027-05-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "罗汉·阿内尔把最近积攒的一肚子想法带上台，连叫外卖和快餐店不断变化的菜单都成了新段子。",
    "source": "https://www.factorytheatre.com.au/event/rohanarneil/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173059",
    "bookingLabel": "官方购票",
    "access": "Factory Floor。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/1600x900-4.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/rohanarneil/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/rohanarneil/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-08",
        "19:45",
        ""
      ],
      [
        "2027-05-09",
        "18:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Floor · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-jim-norton-stupid-smile-2027-australian-tour-2027",
    "title": "Jim Norton: Stupid Smile",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Jim Norton",
    "start": "2027-05-08",
    "end": "2027-05-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "美国单口演员兼电台主持人吉姆·诺顿带着《Stupid Smile》来到悉尼，进行澳洲巡演的两场现场表演。",
    "source": "https://www.factorytheatre.com.au/event/jim-norton-stupid-smile-2027-australian-tour/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172205",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/JimNorton_stupidsmile_1600x900-1.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/jim-norton-stupid-smile-2027-australian-tour/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/jim-norton-stupid-smile-2027-australian-tour/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-08",
        "21:00",
        ""
      ],
      [
        "2027-05-09",
        "19:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-john-cruckshank-puzzles-2027",
    "title": "John Cruckshank: Puzzles",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "John Cruckshank",
    "start": "2027-05-08",
    "end": "2027-05-09",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "约翰·克鲁克香克为自己的演艺履历列了一长串令人起疑的电视节目，带着这份幽默感在 Terminal 演出《Puzzles》。",
    "source": "https://www.factorytheatre.com.au/event/john-cruckshank-puzzles-the-factory-theatre/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172572",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Terminal。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/SCF-John-Cruckshank-1600-x-9003.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/john-cruckshank-puzzles-the-factory-theatre/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/john-cruckshank-puzzles-the-factory-theatre/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-08",
        "21:30",
        ""
      ],
      [
        "2027-05-09",
        "20:30",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Terminal · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-takashi-wakasugi-japan-brain-2027",
    "title": "Takashi Wakasugi: Japan Brain",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Takashi Wakasugi",
    "start": "2027-05-12",
    "end": "2027-05-14",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "Takashi Wakasugi 用英语讲日本生活经验，利用两种语言之间的距离制造笑料。",
    "source": "https://www.factorytheatre.com.au/event/takashi-wakasugi-japan-brain-the-factory-theatre/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/173509",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Fusebox。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Untitled-Design-19.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/takashi-wakasugi-japan-brain-the-factory-theatre/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/takashi-wakasugi-japan-brain-the-factory-theatre/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-12",
        "18:45",
        ""
      ],
      [
        "2027-05-13",
        "18:45",
        ""
      ],
      [
        "2027-05-14",
        "18:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Fusebox · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-frankie-rowsthorn-frank-you-frank-you-very-much-2027",
    "title": "Frankie Rowsthorn: Frank You, Frank You Very Much",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Frankie Rowsthorn",
    "start": "2027-05-12",
    "end": "2027-05-16",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "弗兰基·罗斯索恩在五月带来完整的喜剧节专场，把自己的名字和一句道谢玩成双关。",
    "source": "https://www.factorytheatre.com.au/event/frankie-rowsthorn-frank-you-frank-you-very-much/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/173053",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Workshop。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Frankie-Rowsthorn-1600-x-900.png",
    "imageSource": "https://www.factorytheatre.com.au/event/frankie-rowsthorn-frank-you-frank-you-very-much/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/frankie-rowsthorn-frank-you-frank-you-very-much/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-12",
        "19:00",
        ""
      ],
      [
        "2027-05-13",
        "19:00",
        ""
      ],
      [
        "2027-05-14",
        "19:00",
        ""
      ],
      [
        "2027-05-15",
        "19:00",
        ""
      ],
      [
        "2027-05-16",
        "18:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Workshop · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-nina-oyama-spf-2027",
    "title": "Nina Oyama: SPF",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Nina Oyama",
    "start": "2027-05-12",
    "end": "2027-05-14",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "妮娜·大山用一小时的成人笑话和故事，给 SPF 这三个字母想出一串越来越离谱的解释。",
    "source": "https://www.factorytheatre.com.au/event/nina-oyama-spf/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173032",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Fusebox。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/ESPF_SYCF_1600x900.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/nina-oyama-spf/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/nina-oyama-spf/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-12",
        "20:00",
        ""
      ],
      [
        "2027-05-13",
        "20:00",
        ""
      ],
      [
        "2027-05-14",
        "20:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Fusebox · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-kiyanoshsahebi-recognise-this-2027",
    "title": "Kiyanosh Sahebi: Recognise This?",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Kiyanosh Sahebi",
    "start": "2027-05-12",
    "end": "2027-05-14",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "参加过 RAW Comedy 全国决赛的基亚诺什·萨赫比把短场经验带进自己的首个一小时单口专场。",
    "source": "https://www.factorytheatre.com.au/event/kiyanoshsahebi-recognise-this/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173551",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Terminal。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/SCF-1600-x-900.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/kiyanoshsahebi-recognise-this/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/kiyanoshsahebi-recognise-this/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-12",
        "20:15",
        ""
      ],
      [
        "2027-05-13",
        "20:15",
        ""
      ],
      [
        "2027-05-14",
        "20:15",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Terminal · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-ivan-aristeguieta-bobs-not-my-uncle-2027",
    "title": "Ivan Aristeguieta: Bob’s Not My Uncle",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Ivan Aristeguieta",
    "start": "2027-05-13",
    "end": "2027-05-13",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "澳洲人总说鲍勃是你叔叔，伊万却很清楚自家叔叔叫何塞。他把这些令人摸不着头脑的澳洲俗语逐句拆开来讲。",
    "source": "https://www.factorytheatre.com.au/event/ivan-aristeguieta-bobs-not-my-uncle-the-factory-theatre/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172757",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/BOBS_SYCF-PCF_WEBSITE_1600x9001.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/ivan-aristeguieta-bobs-not-my-uncle-the-factory-theatre/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/ivan-aristeguieta-bobs-not-my-uncle-the-factory-theatre/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-13",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-luke-heggie-relic-2027",
    "title": "Luke Heggie: Relic",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Luke Heggie",
    "start": "2027-05-14",
    "end": "2027-05-14",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "卢克·赫吉带来一小时新作，先从自己对观众的简单分类讲起，看看谁会被他的冷面笑话冒犯。",
    "source": "https://www.factorytheatre.com.au/event/luke-heggie-relic-the-factory-theatre/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/170099",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/10/SCF-1600-x-900-px1.png",
    "imageSource": "https://www.factorytheatre.com.au/event/luke-heggie-relic-the-factory-theatre/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/luke-heggie-relic-the-factory-theatre/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-14",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-the-fairbairns-rurals-2027",
    "title": "The Fairbairns: Rurals",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "The Fairbairns",
    "start": "2027-05-15",
    "end": "2027-05-16",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "拉克兰和杰克森兄弟从南澳乡间来到城市，在这场双人喜剧里重新打量自己一直挂在嘴边的乡下人身份。",
    "source": "https://www.factorytheatre.com.au/event/the-fairbairns-rurals-the-factory-theatre/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172857",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/FAI27_SCF_1600x900.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/the-fairbairns-rurals-the-factory-theatre/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/the-fairbairns-rurals-the-factory-theatre/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-15",
        "19:00",
        ""
      ],
      [
        "2027-05-16",
        "18:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-harry-jun-bright-brightness-2027",
    "title": "Harry Jun: Bright Brightness",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Harry Jun",
    "start": "2027-05-15",
    "end": "2027-05-16",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "哈里·俊的韩文名字里，两个音节都有明亮的意思。他从这个巧合讲起，聊名字和身份的关系。",
    "source": "https://www.factorytheatre.com.au/event/harry-jun-bright-brightness-the-factory-theatre/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/171727",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Fusebox。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/11/HJ-16x91.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/harry-jun-bright-brightness-the-factory-theatre/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/harry-jun-bright-brightness-the-factory-theatre/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-15",
        "20:00",
        ""
      ],
      [
        "2027-05-16",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Fusebox · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-michael-hing-tom-ballard-2027",
    "title": "Michael Hing & Tom Ballard",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Michael Hing & Tom Ballard",
    "start": "2027-05-15",
    "end": "2027-05-15",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "两位曾在 triple j 工作的老朋友重聚舞台，迈克尔·兴和汤姆·巴拉德各带来一组笑话。",
    "source": "https://www.factorytheatre.com.au/event/michael-hing-tom-ballard/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172873",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/BALHIN27_SCF_1600x900.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/michael-hing-tom-ballard/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/michael-hing-tom-ballard/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-15",
        "20:45",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-neel-kolhatkar-laughocracy-2027",
    "title": "Neel Kolhatkar: Laughocracy",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Neel Kolhatkar",
    "start": "2027-06-26",
    "end": "2027-06-26",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "尼尔·科尔哈特卡尔用口音模仿和人物观察，串起关于阶层、文化差异与亲密关系的笑话。",
    "source": "https://www.factorytheatre.com.au/event/neel-kolhatkar-laughocracy/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/173281",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。18:30 开门，19:00 开演。",
    "image": "https://centurywpproduction.s3.ap-southeast-2.amazonaws.com/wp-content/uploads/sites/2/2026/12/07232046/1600-x-900-px-27.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/neel-kolhatkar-laughocracy/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/neel-kolhatkar-laughocracy/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-06-26",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  },
  {
    "id": "factory-jason-cheny-2-2027",
    "title": "Jason Cheny",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Jason Cheny",
    "start": "2027-08-20",
    "end": "2027-08-20",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "台裔美国喜剧人 Jason Cheny 在恩莫尔剧院演出后的第二天来到马里克维尔，带来另一场单口喜剧。",
    "source": "https://www.factorytheatre.com.au/event/jason-cheny-2/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent?ev=170720",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。此场在马里克维尔，另有前一天的恩莫尔剧院场次。请查余票及候补。",
    "image": "https://centurywpproduction.s3.ap-southeast-2.amazonaws.com/wp-content/uploads/sites/12/2026/10/20212243/1600-x-900-px-11.png",
    "imageSource": "https://www.factorytheatre.com.au/event/jason-cheny-2/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/jason-cheny-2/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-08-20",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2026-12-31",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 以场馆列出的逐场时间为准。"
  }
]);

SHOWS.push(...[
  {
    "id": "concourse-beetlejuice-2027",
    "title": "Beetlejuice The Musical",
    "aliases": [],
    "venue": "concourse",
    "genre": "音乐剧",
    "scale": "社区剧团",
    "company": "Willoughby Theatre Company",
    "start": "2027-09-18",
    "end": "2027-10-03",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "少女莉迪娅搬进新家，碰上了一对新近去世的夫妇和爱捣乱的恶魔。威洛比剧团把这场鬼屋闹剧搬上舞台，庆祝剧团成立七十周年。",
    "source": "https://www.theconcourse.com.au/event/beetlejuice/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/173216",
    "bookingLabel": "官方购票",
    "access": "The Concourse · Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://braze-images.com/appboy/communication/assets/image_assets/images/6b10dd97fe2a5c008553d093/original.png?1796267414",
    "imageSource": "https://www.theconcourse.com.au/event/beetlejuice/",
    "imageCredit": "官方宣传图 · The Concourse",
    "evidenceUrls": [
      "https://www.theconcourse.com.au/event/beetlejuice/",
      "https://www.theconcourse.com.au/",
      "https://www.theconcourse.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-09-18",
        "12:00",
        ""
      ],
      [
        "2027-09-18",
        "19:30",
        ""
      ],
      [
        "2027-09-19",
        "12:00",
        ""
      ],
      [
        "2027-09-19",
        "17:30",
        ""
      ],
      [
        "2027-09-23",
        "19:30",
        ""
      ],
      [
        "2027-09-24",
        "19:30",
        ""
      ],
      [
        "2027-09-25",
        "13:00",
        ""
      ],
      [
        "2027-09-25",
        "19:30",
        ""
      ],
      [
        "2027-09-26",
        "12:00",
        ""
      ],
      [
        "2027-09-26",
        "17:30",
        ""
      ],
      [
        "2027-09-29",
        "19:30",
        ""
      ],
      [
        "2027-09-30",
        "19:30",
        ""
      ],
      [
        "2027-10-01",
        "19:30",
        ""
      ],
      [
        "2027-10-02",
        "13:00",
        ""
      ],
      [
        "2027-10-03",
        "13:00",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "The Concourse · Theatre · 场馆列出的逐场开演时间。"
  },
  {
    "id": "concourse-dinosaur-world-live-2027",
    "title": "Dinosaur World Live",
    "aliases": [],
    "venue": "concourse",
    "genre": "亲子剧",
    "scale": "商业巡演",
    "company": "Dinosaur World Live",
    "start": "2027-01-15",
    "end": "2027-01-17",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "舞台上的巨型恐龙木偶带领一家人走进史前世界。演出结束后，还有十五分钟的恐龙见面会。",
    "source": "https://www.theconcourse.com.au/event/dinosaur-world-live/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/168261",
    "bookingLabel": "官方购票",
    "access": "The Concourse · Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/08/DinosaurWorld-Concourse-593×383-2.jpg",
    "imageSource": "https://www.theconcourse.com.au/event/dinosaur-world-live/",
    "imageCredit": "官方宣传图 · The Concourse",
    "evidenceUrls": [
      "https://www.theconcourse.com.au/event/dinosaur-world-live/",
      "https://www.theconcourse.com.au/",
      "https://www.theconcourse.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-01-15",
        "10:00",
        ""
      ],
      [
        "2027-01-15",
        "12:30",
        ""
      ],
      [
        "2027-01-15",
        "15:00",
        ""
      ],
      [
        "2027-01-16",
        "10:00",
        ""
      ],
      [
        "2027-01-16",
        "12:30",
        ""
      ],
      [
        "2027-01-16",
        "15:00",
        ""
      ],
      [
        "2027-01-17",
        "10:00",
        ""
      ],
      [
        "2027-01-17",
        "12:30",
        ""
      ],
      [
        "2027-01-17",
        "15:00",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "The Concourse · Theatre · 场馆列出的逐场开演时间。"
  },
  {
    "id": "concourse-coppelia-2027",
    "title": "Coppelia",
    "aliases": [],
    "venue": "concourse",
    "genre": "舞蹈",
    "scale": "独立制作",
    "company": "NSW Youth Ballet Company",
    "start": "2027-01-23",
    "end": "2027-01-23",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "新南威尔士青年芭蕾舞团的学生演绎两幕版古典芭蕾《葛蓓莉亚》。",
    "source": "https://www.theconcourse.com.au/event/nsw-youth-ballet-company-coppelia/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172979",
    "bookingLabel": "官方购票",
    "access": "The Concourse · Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/Website-picture.jpg",
    "imageSource": "https://www.theconcourse.com.au/event/nsw-youth-ballet-company-coppelia/",
    "imageCredit": "官方宣传图 · The Concourse",
    "evidenceUrls": [
      "https://www.theconcourse.com.au/event/nsw-youth-ballet-company-coppelia/",
      "https://www.theconcourse.com.au/",
      "https://www.theconcourse.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-01-23",
        "18:00",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "The Concourse · Theatre · 场馆列出的逐场开演时间。"
  },
  {
    "id": "concourse-emmanuel-sonubi-2027",
    "title": "Emmanuel Sonubi — Now What?",
    "aliases": [],
    "venue": "concourse",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Emmanuel Sonubi",
    "start": "2027-04-23",
    "end": "2027-04-23",
    "price": 49.9,
    "priceText": "全价 A$49.90",
    "duration": "请查剧院最新公告",
    "desc": "走出心衰的阴影，也实现了曾经的目标。埃马纽埃尔在单口秀里追问，当人生清单上的大事都打了勾，接下来该干什么？",
    "source": "https://www.theconcourse.com.au/event/emmanuelsonubi/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173969",
    "bookingLabel": "官方购票",
    "access": "The Concourse · The Lounge。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/EMSO27-SCF-1600x900-TEXTFREE.jpg",
    "imageSource": "https://www.theconcourse.com.au/event/emmanuelsonubi/",
    "imageCredit": "官方宣传图 · The Concourse",
    "evidenceUrls": [
      "https://www.theconcourse.com.au/event/emmanuelsonubi/",
      "https://www.theconcourse.com.au/",
      "https://www.theconcourse.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-23",
        "18:30",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "The Concourse · The Lounge · 场馆列出的逐场开演时间。"
  },
  {
    "id": "concourse-superwog-2027",
    "title": "Superwog — Big Daddy Energy (Encore)",
    "aliases": [],
    "venue": "concourse",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Superwog",
    "start": "2027-05-08",
    "end": "2027-05-08",
    "price": 79.9,
    "priceText": "B 区 A$79.90，A 区 A$89.90，VIP A$150",
    "duration": "请查剧院最新公告",
    "desc": "喜剧双人组把荧幕上的招牌角色带回现场，在加演版里把日常摩擦变成一连串失控的闹剧。",
    "source": "https://www.theconcourse.com.au/event/superwog-big-daddy-energy-encore-the-concourse-chatswood/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173359",
    "bookingLabel": "官方购票",
    "access": "The Concourse · Theatre。强烈建议 15 岁以上观众观看，含粗口与成人主题。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/SUPERWOG_2340-X-765_UPDATED.png",
    "imageSource": "https://www.theconcourse.com.au/event/superwog-big-daddy-energy-encore-the-concourse-chatswood/",
    "imageCredit": "官方宣传图 · The Concourse",
    "evidenceUrls": [
      "https://www.theconcourse.com.au/event/superwog-big-daddy-energy-encore-the-concourse-chatswood/",
      "https://www.theconcourse.com.au/",
      "https://www.theconcourse.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-08",
        "20:30",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "The Concourse · Theatre · 场馆列出的逐场开演时间。"
  },
  {
    "id": "concourse-japan-brain-2027",
    "title": "Takashi Wakasugi — Japan Brain",
    "aliases": [],
    "venue": "concourse",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Takashi Wakasugi",
    "start": "2027-05-15",
    "end": "2027-05-15",
    "price": 37,
    "priceText": "全票 A$37，优惠及六人以上团体每人 A$34",
    "duration": "请查剧院最新公告",
    "desc": "用日语想出笑点，再用英语讲给观众听，中间会发生什么？Takashi 把脑内翻译的过程变成一整场单口喜剧。",
    "source": "https://www.theconcourse.com.au/event/takashi-wakasugi-japan-brain-the-concourse-chatswood/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173596",
    "bookingLabel": "官方购票",
    "access": "The Concourse · The Lounge。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Untitled-Design-191.jpg",
    "imageSource": "https://www.theconcourse.com.au/event/takashi-wakasugi-japan-brain-the-concourse-chatswood/",
    "imageCredit": "官方宣传图 · The Concourse",
    "evidenceUrls": [
      "https://www.theconcourse.com.au/event/takashi-wakasugi-japan-brain-the-concourse-chatswood/",
      "https://www.theconcourse.com.au/",
      "https://www.theconcourse.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-15",
        "20:00",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "The Concourse · The Lounge · 场馆列出的逐场开演时间。"
  },
  {
    "id": "concourse-douglas-lim-2027",
    "title": "Douglas Lim — Old Money",
    "aliases": [],
    "venue": "concourse",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Douglas Lim",
    "start": "2027-02-26",
    "end": "2027-02-26",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "马来西亚喜剧演员 Douglas Lim 用新作庆祝五十岁生日、入行三十年和登上单口舞台二十年。",
    "source": "https://www.theconcourse.com.au/event/douglas-lim-3/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173390",
    "bookingLabel": "官方购票",
    "access": "The Concourse · Pat Reilly Concert Hall。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/douglas_lim-1600x900.jpg",
    "imageSource": "https://www.theconcourse.com.au/event/douglas-lim-3/",
    "imageCredit": "官方宣传图 · The Concourse",
    "evidenceUrls": [
      "https://www.theconcourse.com.au/event/douglas-lim-3/",
      "https://www.theconcourse.com.au/",
      "https://www.theconcourse.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-02-26",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "The Concourse · Pat Reilly Concert Hall · 场馆列出的逐场开演时间。"
  },
  {
    "id": "concourse-daniel-muggleton-2027",
    "title": "Daniel Muggleton — The Price Is White",
    "aliases": [],
    "venue": "concourse",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Daniel Muggleton",
    "start": "2027-04-24",
    "end": "2027-04-24",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "在澳洲各地巡演一年后，丹尼尔来到查茨伍德的小剧场，让观众近距离听他讲笑话。",
    "source": "https://www.theconcourse.com.au/event/daniel-muggleton-the-price-is-white-the-concourse-chatswood/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172121",
    "bookingLabel": "官方购票",
    "access": "The Concourse · The Lounge。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/11/1600x900.jpg",
    "imageSource": "https://www.theconcourse.com.au/event/daniel-muggleton-the-price-is-white-the-concourse-chatswood/",
    "imageCredit": "官方宣传图 · The Concourse",
    "evidenceUrls": [
      "https://www.theconcourse.com.au/event/daniel-muggleton-the-price-is-white-the-concourse-chatswood/",
      "https://www.theconcourse.com.au/",
      "https://www.theconcourse.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-04-24",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "The Concourse · The Lounge · 场馆列出的逐场开演时间。"
  },
  {
    "id": "concourse-sashi-perera-2027",
    "title": "Sashi Perera — The People vs Sashi Perera",
    "aliases": [],
    "venue": "concourse",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Sashi Perera",
    "start": "2027-05-08",
    "end": "2027-05-08",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "一位律师误打误撞成了喜剧演员。如今她把自己的转行决定送上被告席，请观众一起评判。",
    "source": "https://www.theconcourse.com.au/event/sashi-perera-the-people-vs-sashi-perera-the-concourse-chatswood/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/172476",
    "bookingLabel": "官方购票",
    "access": "The Concourse · Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Search-Tile-1050px-x-520px2.png",
    "imageSource": "https://www.theconcourse.com.au/event/sashi-perera-the-people-vs-sashi-perera-the-concourse-chatswood/",
    "imageCredit": "官方宣传图 · The Concourse",
    "evidenceUrls": [
      "https://www.theconcourse.com.au/event/sashi-perera-the-people-vs-sashi-perera-the-concourse-chatswood/",
      "https://www.theconcourse.com.au/",
      "https://www.theconcourse.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-08",
        "18:30",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "The Concourse · Theatre · 场馆列出的逐场开演时间。"
  },
  {
    "id": "concourse-ivan-aristeguieta-2027",
    "title": "Ivan Aristeguieta — Bob’s Not My Uncle",
    "aliases": [],
    "venue": "concourse",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Ivan Aristeguieta",
    "start": "2027-05-09",
    "end": "2027-05-09",
    "price": 42,
    "priceText": "全票 A$42，优惠 A$40，六人以上每人 A$38",
    "duration": "请查剧院最新公告",
    "desc": "澳洲人为什么总说鲍勃是他舅舅？委内瑞拉喜剧演员伊万从一句英语俗语说起，追问澳洲口头禅里那些神秘人物究竟是谁。",
    "source": "https://www.theconcourse.com.au/event/ivan-aristeguieta-bobs-not-my-uncle-the-concourse-chatswood/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/172527",
    "bookingLabel": "官方购票",
    "access": "The Concourse · Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/BOBS_SYCF-PCF_WEBSITE_1600x900.jpg",
    "imageSource": "https://www.theconcourse.com.au/event/ivan-aristeguieta-bobs-not-my-uncle-the-concourse-chatswood/",
    "imageCredit": "官方宣传图 · The Concourse",
    "evidenceUrls": [
      "https://www.theconcourse.com.au/event/ivan-aristeguieta-bobs-not-my-uncle-the-concourse-chatswood/",
      "https://www.theconcourse.com.au/",
      "https://www.theconcourse.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-05-09",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "The Concourse · Theatre · 场馆列出的逐场开演时间。"
  },
  {
    "id": "concourse-amandeep-singh-2027",
    "title": "Amandeep Singh — Dhak-Dhak",
    "aliases": [],
    "venue": "concourse",
    "genre": "其他",
    "scale": "独立制作",
    "company": "Amandeep Singh",
    "start": "2027-02-27",
    "end": "2027-02-27",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "印度说书人 Amandeep Singh 把故事和诗歌交织在一起，谈爱，也谈如何珍惜自己的每一次呼吸。",
    "source": "https://www.theconcourse.com.au/event/amandeep-singh/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/166946",
    "bookingLabel": "官方购票",
    "access": "The Concourse · The Lounge。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/07/Main-image-4.jpg",
    "imageSource": "https://www.theconcourse.com.au/event/amandeep-singh/",
    "imageCredit": "官方宣传图 · The Concourse",
    "evidenceUrls": [
      "https://www.theconcourse.com.au/event/amandeep-singh/",
      "https://www.theconcourse.com.au/",
      "https://www.theconcourse.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-02-27",
        "17:00",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "The Concourse · The Lounge · 场馆列出的逐场开演时间。"
  },
  {
    "id": "concourse-sonu-venugopal-2027",
    "title": "Sonu Venugopal — High Risk Low Return",
    "aliases": [],
    "venue": "concourse",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Sonu Venugopal",
    "start": "2027-02-27",
    "end": "2027-02-27",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "从失败的投资到糟糕的人生选择，索努回看那些费尽力气却收获甚微的冒险。演出使用卡纳达语和英语。",
    "source": "https://www.theconcourse.com.au/event/sonu-venugopal/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/166930",
    "bookingLabel": "官方购票",
    "access": "The Concourse · The Lounge。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/07/Main-image-3.jpg",
    "imageSource": "https://www.theconcourse.com.au/event/sonu-venugopal/",
    "imageCredit": "官方宣传图 · The Concourse",
    "evidenceUrls": [
      "https://www.theconcourse.com.au/event/sonu-venugopal/",
      "https://www.theconcourse.com.au/",
      "https://www.theconcourse.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-02-27",
        "20:00",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "The Concourse · The Lounge · 场馆列出的逐场开演时间。"
  },
  {
    "id": "concourse-joe-wong-2027",
    "title": "Joe Wong — Go Back To America!",
    "aliases": [],
    "venue": "concourse",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Joe Wong",
    "start": "2027-03-06",
    "end": "2027-03-06",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "黄西以移民的亲身经历讲述文化碰撞和身份认同，也用幽默回应美国移民执法带来的压力。",
    "source": "https://www.theconcourse.com.au/event/joe-wong-2/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/166232",
    "bookingLabel": "官方购票",
    "access": "The Concourse · Pat Reilly Concert Hall。建议 16 岁以上观众观看。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/06/Main-image-21.jpg",
    "imageSource": "https://www.theconcourse.com.au/event/joe-wong-2/",
    "imageCredit": "官方宣传图 · The Concourse",
    "evidenceUrls": [
      "https://www.theconcourse.com.au/event/joe-wong-2/",
      "https://www.theconcourse.com.au/",
      "https://www.theconcourse.com.au/visit/"
    ],
    "sessions": [
      [
        "2027-03-06",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "The Concourse · Pat Reilly Concert Hall · 场馆列出的逐场开演时间。"
  },
  {
    "id": "factory-will-gibb-trial-2027",
    "title": "Will Gibb — Work in Progress",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Will Gibb",
    "start": "2027-01-05",
    "end": "2027-01-05",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "快到三十岁，威尔还是觉得自己像个没长大的少年。他在这场新作试演中尝试给观众的人生难题出主意。",
    "source": "https://www.factorytheatre.com.au/event/will-gibb-trial-show/",
    "booking": "https://aucentury.sales.ticketsearch.com/sales/salesevent/173797",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre · Terminal。19:00 开门，19:15 开演。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/Will-Gibb_HI_RES_by_Ian_laidlaw-2.JPG",
    "imageSource": "https://www.factorytheatre.com.au/event/will-gibb-trial-show/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/will-gibb-trial-show/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-01-05",
        "19:15",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · Terminal · 场馆列出的逐场开演时间。"
  },
  {
    "id": "factory-josh-wolf-2027",
    "title": "Josh Wolf — Touring Hard",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "BOHM Presents",
    "start": "2027-01-21",
    "end": "2027-01-21",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "从波士顿起步，乔希在喜剧舞台和电视圈工作了三十多年。这次他带着巡演单口秀来到马里克维尔。",
    "source": "https://www.factorytheatre.com.au/event/josh-wolf-2/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent?ev=170181",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。19:00 开门，19:30 开演。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-7509ceac79035a2b04422908c5c4f130/2026/10/JOSH-WOLF-CLEAN-800x600.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/josh-wolf-2/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/josh-wolf-2/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-01-21",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 场馆列出的逐场开演时间。"
  },
  {
    "id": "factory-alexei-vhs-2027",
    "title": "Alexei Toliopoulos — VHS",
    "aliases": [],
    "venue": "factory",
    "genre": "喜剧",
    "scale": "独立制作",
    "company": "Alexei Toliopoulos",
    "start": "2027-05-01",
    "end": "2027-05-01",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "请查剧院最新公告",
    "desc": "阿列克谢借不同电影类型讲自己的故事，拆解电影人如何用熟悉的手法让观众笑出来或掉眼泪。",
    "source": "https://www.factorytheatre.com.au/event/alexei-toliopoulos/",
    "booking": "https://AUCENTURY.sales.ticketsearch.com/sales/salesevent/173092",
    "bookingLabel": "官方购票",
    "access": "Factory Theatre。无障碍座位请提前向场馆确认。",
    "image": "https://corewp.century.com.au/wp-content/uploads/gravity_forms/16-0c87153a9303bda2213411014124ec16/2026/12/ALT27_SCF_1600x900.jpg",
    "imageSource": "https://www.factorytheatre.com.au/event/alexei-toliopoulos/",
    "imageCredit": "官方宣传图 · Factory Theatre",
    "evidenceUrls": [
      "https://www.factorytheatre.com.au/event/alexei-toliopoulos/",
      "https://www.factorytheatre.com.au/genre/comedy-stand-up/",
      "https://www.factorytheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-01",
        "17:00",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "Factory Theatre · 场馆列出的逐场开演时间。"
  },
  {
    "id": "state-lucy-darling-2027",
    "title": "Lucy Darling — Cheers with Tom Cardy",
    "aliases": [],
    "venue": "state",
    "genre": "卡巴莱",
    "scale": "商业巡演",
    "company": "Carisa Hendrix and Tom Cardy",
    "start": "2027-02-20",
    "end": "2027-02-21",
    "price": 91.48,
    "priceText": "C 区 A$91.48 起，可能另收手续费",
    "duration": "请查剧院最新公告",
    "desc": "卡里莎化身爱喝鸡尾酒的社交名媛露西，和汤姆一起用魔术、机智的即兴回应和不靠谱的建议庆祝角色诞生十周年。",
    "source": "https://www.statetheatre.com.au/show-calendar/lucy-darling-cheers/",
    "booking": "https://www.ticketmaster.com.au/venueartist/155858/3675399?brand=statetheatre",
    "bookingLabel": "官方购票",
    "access": "State Theatre, Sydney。建议 15 岁以上观众观看。见面会不含演出票。",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/11/09080634/LucyDarling-StateTheatre-750x750-TF-1.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/lucy-darling-cheers/",
    "imageCredit": "官方宣传图 · State Theatre",
    "evidenceUrls": [
      "https://www.statetheatre.com.au/show-calendar/lucy-darling-cheers/",
      "https://www.statetheatre.com.au/show-calendar/",
      "https://www.statetheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-02-20",
        "17:30",
        ""
      ],
      [
        "2027-02-20",
        "20:30",
        ""
      ],
      [
        "2027-02-21",
        "16:00",
        ""
      ],
      [
        "2027-02-21",
        "19:00",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "State Theatre, Sydney · 场馆列出的逐场开演时间。"
  },
  {
    "id": "state-eireborne-2027",
    "title": "Eireborne — The Irish Dance and Rock Spectacular",
    "aliases": [],
    "venue": "state",
    "genre": "舞蹈",
    "scale": "商业巡演",
    "company": "Eireborne",
    "start": "2027-04-10",
    "end": "2027-04-10",
    "price": 89.9,
    "priceText": "成人 B 区 A$89.90 起，另有儿童票",
    "duration": "请查剧院最新公告",
    "desc": "爱尔兰舞者、歌手和现场乐队同台，以密集的脚步声回应摇滚节奏。",
    "source": "https://www.statetheatre.com.au/show-calendar/eireborne/",
    "booking": "https://www.ticketmaster.com.au/venueartist/155858/2768931?brand=statetheatre",
    "bookingLabel": "官方购票",
    "access": "State Theatre, Sydney。无障碍座位请提前向场馆确认。",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/12/07003955/Web_nologo_750x750px_v2_EB27.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/eireborne/",
    "imageCredit": "官方宣传图 · State Theatre",
    "evidenceUrls": [
      "https://www.statetheatre.com.au/show-calendar/eireborne/",
      "https://www.statetheatre.com.au/show-calendar/",
      "https://www.statetheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-04-10",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "State Theatre, Sydney · 场馆列出的逐场开演时间。"
  },
  {
    "id": "state-wankernomics-2027",
    "title": "Wankernomics",
    "aliases": [],
    "venue": "state",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Wankernomics",
    "start": "2027-05-07",
    "end": "2027-05-07",
    "price": 59,
    "priceText": "A 区 A$59，六人以上团体每人 A$49",
    "duration": "请查剧院最新公告",
    "desc": "两个管理顾问只剩六十分钟拆除炸弹，手边只有平时开会用的那套本事。一场企业话术的极限测试就此开始。",
    "source": "https://www.statetheatre.com.au/show-calendar/wankernomics-2027/",
    "booking": "https://www.ticketmaster.com.au/venueartist/155858/2955592?brand=statetheatre",
    "bookingLabel": "官方购票",
    "access": "State Theatre, Sydney。建议 15 岁以上观众观看。",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/12/01221332/28.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/wankernomics-2027/",
    "imageCredit": "官方宣传图 · State Theatre",
    "evidenceUrls": [
      "https://www.statetheatre.com.au/show-calendar/wankernomics-2027/",
      "https://www.statetheatre.com.au/show-calendar/",
      "https://www.statetheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-07",
        "20:00",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "State Theatre, Sydney · 场馆列出的逐场开演时间。"
  },
  {
    "id": "state-arj-barker-2027",
    "title": "Arj Barker — The Eleventh Hour",
    "aliases": [],
    "venue": "state",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Arj Barker",
    "start": "2027-05-08",
    "end": "2027-05-08",
    "price": 69,
    "priceText": "成人紫区 A$69 起",
    "duration": "请查剧院最新公告",
    "desc": "阿吉把脑海里越积越多的紧迫问题整理成一小时的新段子，带到悉尼州立剧院。",
    "source": "https://www.statetheatre.com.au/show-calendar/arj-barker/",
    "booking": "https://www.ticketmaster.com.au/venueartist/155858/855923?brand=statetheatre",
    "bookingLabel": "官方购票",
    "access": "State Theatre, Sydney。无障碍座位请提前向场馆确认。",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/10/27132345/Arjbarker_Eleventhhour_750x750.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/arj-barker/",
    "imageCredit": "官方宣传图 · State Theatre",
    "evidenceUrls": [
      "https://www.statetheatre.com.au/show-calendar/arj-barker/",
      "https://www.statetheatre.com.au/show-calendar/",
      "https://www.statetheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-05-08",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "State Theatre, Sydney · 场馆列出的逐场开演时间。"
  },
  {
    "id": "state-swan-lake-2027",
    "title": "Swan Lake",
    "aliases": [],
    "venue": "state",
    "genre": "舞蹈",
    "scale": "专业制作",
    "company": "Victorian State Ballet",
    "start": "2027-07-30",
    "end": "2027-08-01",
    "price": 79,
    "priceText": "成人 A$79 起，2 至 11 岁 A$59 起",
    "duration": "请查剧院最新公告",
    "desc": "维多利亚州芭蕾舞团以柴科夫斯基的音乐串起湖畔与宫廷舞会，讲述王子的誓言如何在一场骗局中受到考验。",
    "source": "https://www.statetheatre.com.au/show-calendar/swan-lake/",
    "booking": "https://www.ticketmaster.com.au/venueartist/155858/4726536?brand=statetheatre",
    "bookingLabel": "官方购票",
    "access": "State Theatre, Sydney。无障碍座位请提前向场馆确认。",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/10/08152521/VSB_Swan_Lake_750x750_Website_Image.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/swan-lake/",
    "imageCredit": "官方宣传图 · State Theatre",
    "evidenceUrls": [
      "https://www.statetheatre.com.au/show-calendar/swan-lake/",
      "https://www.statetheatre.com.au/show-calendar/",
      "https://www.statetheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-07-30",
        "19:30",
        ""
      ],
      [
        "2027-07-31",
        "14:00",
        ""
      ],
      [
        "2027-07-31",
        "19:30",
        ""
      ],
      [
        "2027-08-01",
        "14:00",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "State Theatre, Sydney · 场馆列出的逐场开演时间。"
  },
  {
    "id": "state-guy-montgomery-2027",
    "title": "Guy Montgomery — What Do People Do All Day?",
    "aliases": [],
    "venue": "state",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Guy Montgomery",
    "start": "2027-08-27",
    "end": "2027-08-28",
    "price": 50.9,
    "priceText": "对号入座 A$50.90，可能另收手续费",
    "duration": "请查剧院最新公告",
    "desc": "别人整天都在忙什么？盖伊从这个看似简单的问题出发，连自己每天到底干了些什么都越想越糊涂。",
    "source": "https://www.statetheatre.com.au/show-calendar/guy-montgomery/",
    "booking": "https://www.ticketmaster.com.au/venueartist/155858/2085918?brand=statetheatre",
    "bookingLabel": "官方购票",
    "access": "State Theatre, Sydney。无障碍座位请提前向场馆确认。",
    "image": "https://cdn.statetheatre.com.au/wp-content/uploads/2026/10/28160004/GM-SYD-750x750-1.jpg",
    "imageSource": "https://www.statetheatre.com.au/show-calendar/guy-montgomery/",
    "imageCredit": "官方宣传图 · State Theatre",
    "evidenceUrls": [
      "https://www.statetheatre.com.au/show-calendar/guy-montgomery/",
      "https://www.statetheatre.com.au/show-calendar/",
      "https://www.statetheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-08-27",
        "19:30",
        ""
      ],
      [
        "2027-08-28",
        "20:30",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "State Theatre, Sydney · 场馆列出的逐场开演时间。"
  },
  {
    "id": "coliseum-xanadu-2027",
    "title": "Xanadu",
    "aliases": [],
    "venue": "coliseum",
    "genre": "音乐剧",
    "scale": "专业制作",
    "company": "Prospero Arts",
    "start": "2027-03-04",
    "end": "2027-03-07",
    "price": null,
    "priceText": "票价见官方售票页",
    "duration": "约 90 分钟，无中场休息",
    "desc": "一九八〇年的威尼斯海滩，希腊缪斯克莉奥穿上轮滑鞋，想给失意的艺术家送去灵感，却让自己也卷入一场浪漫冒险。",
    "source": "https://coliseumtheatre.com.au/whats-on/xanadu/",
    "booking": "https://premier.ticketek.com.au/shows/Show.aspx?sh=XANADU27",
    "bookingLabel": "官方购票",
    "access": "Coliseum Theatre, Rooty Hill。无障碍座位请提前向场馆确认。",
    "image": "https://coliseumtheatre.com.au/wp-content/uploads/2026/10/XAN27-Sydney-Coliseum-1920x1080-Homepage-Carousel-1.jpg",
    "imageSource": "https://coliseumtheatre.com.au/whats-on/xanadu/",
    "imageCredit": "官方宣传图 · Coliseum Theatre",
    "evidenceUrls": [
      "https://coliseumtheatre.com.au/whats-on/xanadu/",
      "https://coliseumtheatre.com.au/whats-on/",
      "https://coliseumtheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-03-04",
        "19:30",
        ""
      ],
      [
        "2027-03-05",
        "19:30",
        ""
      ],
      [
        "2027-03-06",
        "14:00",
        ""
      ],
      [
        "2027-03-06",
        "19:30",
        ""
      ],
      [
        "2027-03-07",
        "13:30",
        ""
      ],
      [
        "2027-03-07",
        "16:30",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "Coliseum Theatre, Rooty Hill · 场馆列出的逐场开演时间。"
  },
  {
    "id": "coliseum-cirque-empire-2027",
    "title": "Cirque Empire",
    "aliases": [],
    "venue": "coliseum",
    "genre": "马戏",
    "scale": "专业制作",
    "company": "Cirque Empire",
    "start": "2027-01-10",
    "end": "2027-01-16",
    "price": 69,
    "priceText": "C 区 A$69 起，B 区 A$99 起，A 区 A$129 起",
    "duration": "约两小时，含 20 分钟中场休息",
    "desc": "一九二二年，年轻的演出经理把继承的财富全押在纽约一家新夜场。来自世界各地的马戏演员轮番登台，撑起他的豪赌。",
    "source": "https://coliseumtheatre.com.au/whats-on/cirque-empire/",
    "booking": "https://premier.ticketek.com.au/shows/Show.aspx?sh=CIRQEMP27",
    "bookingLabel": "官方购票",
    "access": "Coliseum Theatre, Rooty Hill。建议 4 岁以上观众观看。",
    "image": "https://coliseumtheatre.com.au/wp-content/uploads/2026/09/Cirque-Empire-1920x1080-1-1.jpg",
    "imageSource": "https://coliseumtheatre.com.au/whats-on/cirque-empire/",
    "imageCredit": "官方宣传图 · Coliseum Theatre",
    "evidenceUrls": [
      "https://coliseumtheatre.com.au/whats-on/cirque-empire/",
      "https://coliseumtheatre.com.au/whats-on/",
      "https://coliseumtheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-01-10",
        "18:00",
        ""
      ],
      [
        "2027-01-12",
        "19:00",
        ""
      ],
      [
        "2027-01-13",
        "13:00",
        ""
      ],
      [
        "2027-01-13",
        "19:00",
        ""
      ],
      [
        "2027-01-14",
        "19:00",
        ""
      ],
      [
        "2027-01-15",
        "19:30",
        ""
      ],
      [
        "2027-01-16",
        "14:30",
        ""
      ],
      [
        "2027-01-16",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "Coliseum Theatre, Rooty Hill · 场馆列出的逐场开演时间。"
  },
  {
    "id": "coliseum-bron-lewis-2027",
    "title": "Bron Lewis — Brutal",
    "aliases": [],
    "venue": "coliseum",
    "genre": "喜剧",
    "scale": "商业巡演",
    "company": "Bron Lewis",
    "start": "2027-07-09",
    "end": "2027-07-09",
    "price": 50.9,
    "priceText": "票价 A$50.90",
    "duration": "约 60 分钟",
    "desc": "家里的孩子越来越会顶嘴，社交场合又处处得忍住不发作。布朗把白天咽下的话留到台上，一口气讲出来。",
    "source": "https://coliseumtheatre.com.au/whats-on/bron-lewis-brutal/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=LEWBRON27",
    "bookingLabel": "官方购票",
    "access": "Coliseum Theatre, Rooty Hill。建议 15 岁以上观看。所有观众须持票。与 Enmore 演出分开售票。",
    "image": "https://coliseumtheatre.com.au/wp-content/uploads/2026/11/bronlewis_27_clean_1920x1080.jpg",
    "imageSource": "https://coliseumtheatre.com.au/whats-on/bron-lewis-brutal/",
    "imageCredit": "官方宣传图 · Coliseum Theatre",
    "evidenceUrls": [
      "https://coliseumtheatre.com.au/whats-on/bron-lewis-brutal/",
      "https://coliseumtheatre.com.au/whats-on/",
      "https://coliseumtheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-07-09",
        "19:30",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "Coliseum Theatre, Rooty Hill · 场馆列出的逐场开演时间。"
  },
  {
    "id": "coliseum-music-of-the-night-2027",
    "title": "Music of the Night",
    "aliases": [],
    "venue": "coliseum",
    "genre": "音乐剧",
    "scale": "商业巡演",
    "company": "Joey Fimmano",
    "start": "2027-07-31",
    "end": "2027-07-31",
    "price": 89.95,
    "priceText": "A 区 A$89.95，养老金领取者凭证 A$84.95",
    "duration": "约 150 分钟，含 20 分钟中场休息",
    "desc": "乔伊以音乐剧选段串起一场午后演出，回顾安德鲁·劳埃德·韦伯与伦敦西区的舞台作品。",
    "source": "https://coliseumtheatre.com.au/whats-on/music-of-the-night/",
    "booking": "https://premier.ticketek.com.au/shows/show.aspx?sh=MUSNIGH27",
    "bookingLabel": "官方购票",
    "access": "Coliseum Theatre, Rooty Hill。无障碍座位请提前向场馆确认。",
    "image": "https://coliseumtheatre.com.au/wp-content/uploads/2026/10/MOTN_Coliseum-Theatre-Event-Hero-Homepage-Carousel-1920-X1080.jpg",
    "imageSource": "https://coliseumtheatre.com.au/whats-on/music-of-the-night/",
    "imageCredit": "官方宣传图 · Coliseum Theatre",
    "evidenceUrls": [
      "https://coliseumtheatre.com.au/whats-on/music-of-the-night/",
      "https://coliseumtheatre.com.au/whats-on/",
      "https://coliseumtheatre.com.au/"
    ],
    "sessions": [
      [
        "2027-07-31",
        "14:00",
        ""
      ]
    ],
    "verifiedAt": "2027-01-01",
    "sessionsComplete": true,
    "schedule": "Coliseum Theatre, Rooty Hill · 场馆列出的逐场开演时间。"
  }
]);
