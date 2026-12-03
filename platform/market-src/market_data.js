// VanillaBonds market dataset: euro bonds in the Nordic format from issuers outside the Nordics.
// Issuer, ISIN, size, coupon, issue and maturity dates verified at source, August 2026; px = VanillaBonds hand-noted mark, July 2026 (the earliest mark of each
// series; later marks come from market_marks.js); st = status as recorded: Performing, Standstill, Default, Called. No "Watch" (an opinion) and no "Maturing"
// (a date, computed from mat); a written procedure comes from the dated events in market_marks.js.
// One object per line; read by build_platform.py (rows between the brackets are pasted into platform.html).
var BONDS = [
 {n:"BOOSTER Precision",c:"DE",s:"Precision automotive",g:"Industrials",isin:"NO0012713520",size:53,t:"FRN",cp:900,iss:"2022-11",mat:"2026-11",px:42.0,st:"Standstill"},
 {n:"BOS GmbH & Co. KG",c:"DE",s:"Automotive components",g:"Industrials",isin:"NO0013515759",size:150,t:"FRN",cp:900,iss:"2025-06",mat:"2029-06",px:97.8,st:"Performing"},
 // unc: margin unconfirmed (22 Oct 2026): the venue shows only the all-in coupon (BoldR 9.358%, Muehlhan 8.331%), which does not resolve to a margin without the fixing; the margin was not re-verified at source
 {n:"BoldR Group",c:"DE",s:"Towbars / auto parts e-comm.",g:"Consumer",isin:"NO0013648295",size:110,t:"FRN",cp:650,iss:"2025-09",mat:"2030-09",px:100.3,st:"Performing",unc:true},
 {n:"DEAG Deutsche Entertainment",c:"DE",s:"Live entertainment",g:"Services",isin:"NO0013639112",size:75,t:"Fixed",cp:7.75,iss:"2025-10",mat:"2029-10",px:101.2,st:"Performing"},
 {n:"DWK Life Sciences (DURAN)",c:"DE",s:"Laboratory glass",g:"Healthcare",isin:"NO0013696880",size:230,t:"Fixed",cp:8.513,iss:"2025-05",mat:"2030-05",px:101.1,st:"Performing"},
 {n:"Formycon AG",c:"DE",s:"Biosimilars",g:"Healthcare",isin:"NO0013586024",size:70,t:"FRN",cp:700,iss:"2025-07",mat:"2029-07",px:101.0,st:"Performing"},
 {n:"Homann Holzwerkstoffe",c:"DE",s:"Wood materials",g:"Industrials",isin:"NO0013536169",size:120,t:"Fixed",cp:7.5,iss:"2025-06",mat:"2032-06",px:101.5,st:"Performing"},
 {n:"HomeToGo SE",c:"DE",s:"Travel marketplace",g:"Services",isin:"NO0013697268",size:101,t:"FRN",cp:775,iss:"2026-02",mat:"2031-03",px:100.4,st:"Performing"},
 {n:"Hörmann Industries",c:"DE",s:"Diversified industrial",g:"Industrials",isin:"NO0012938325",size:50,t:"Fixed",cp:7.0,iss:"2023-07",mat:"2028-07",px:100.7,st:"Performing"},
 {n:"JDC Group AG",c:"DE",s:"Insurance brokerage",g:"Financials",isin:"NO0013618587",size:70,t:"FRN",cp:450,iss:"2025-08",mat:"2029-08",px:100.9,st:"Performing"},
 {n:"Karlsberg Brauerei",c:"DE",s:"Brewery",g:"Consumer",isin:"NO0013168005",size:55,t:"Fixed",cp:6.0,iss:"2024-05",mat:"2029-05",px:102.6,st:"Performing"},
 {n:"Katjes International",c:"DE",s:"Confectionery",g:"Consumer",isin:"NO0012888769",size:200,t:"Fixed",cp:6.75,iss:"2023-09",mat:"2028-09",px:103.4,st:"Performing"},
 {n:"Kolibri (Zeitfracht)",c:"DE",s:"Logistics / aviation",g:"Services",isin:"NO0013461384",size:145,t:"FRN",cp:700,iss:"2025-02",mat:"2029-02",px:100.2,st:"Performing"},
 {n:"Konzmann (Nexus Bidco)",c:"DE",s:"Technical building services",g:"Industrials",isin:"NO0013683466",size:85,t:"FRN",cp:650,iss:"2025-10",mat:"2030-10",px:100.6,st:"Performing"},
 // diff: terms differ between sources (22 Oct 2026): Börse Frankfurt names this ISIN "LR Health & Beauty GmbH 6,75% 24/30" with maturity 30 Jun 2030; the dataset keeps the floating E+750 2024/2028 verified at source in August 2026, so the app uses the dataset's maturity and shows both
 {n:"LR Health & Beauty",c:"DE",s:"Direct-sales cosmetics",g:"Consumer",isin:"NO0013149658",size:130,t:"FRN",cp:750,iss:"2024-03",mat:"2028-03",px:99.2,st:"Performing",diff:"Börse Frankfurt names this line 6.75% 24/30 with maturity 30 Jun 2030; the dataset records 3M Euribor + 750 bp, 2024/2028 (verified August 2026). Terms differ between sources; the June 2026 restructuring is in the comparables research."},
 {n:"LifeFit Group",c:"DE",s:"Fitness clubs",g:"Consumer",isin:"NO0013252452",size:230,t:"FRN",cp:700,iss:"2024-08",mat:"2029-08",px:100.6,st:"Performing"},
 {n:"MEDIA Central Holding",c:"DE",s:"Retail media / promotions",g:"Services",isin:"NO0012940347",size:200,t:"FRN",cp:975,iss:"2023-06",mat:"2027-06",px:100.9,st:"Performing"},
 {n:"Muehlhan Holding",c:"DE",s:"Industrial / wind services",g:"Industrials",isin:"NO0013682542",size:320,t:"FRN",cp:590,iss:"2025-10",mat:"2030-05",px:100.8,st:"Performing",unc:true},
 {n:"Mutares SE & Co. KGaA",c:"DE",s:"PE / industrial holding",g:"Financials",isin:"NO0013325407",size:135,t:"FRN",cp:625,iss:"2024-09",mat:"2029-09",px:102.1,st:"Performing"},
 {n:"Mutares SE & Co. KGaA",c:"DE",s:"PE / industrial holding",g:"Financials",isin:"NO0012530965",size:250,t:"FRN",cp:850,iss:"2023-03",mat:"2027-03",px:101.5,st:"Performing"},
 {n:"NWI Group",c:"DE",s:"Industrial holding",g:"Industrials",isin:"NO0013355255",size:50,t:"FRN",cp:575,iss:"2024-11",mat:"2028-11",px:99.6,st:"Performing"},
 {n:"O3 Holding (KD Pharma)",c:"DE",s:"Omega-3 / pharma ingredients",g:"Healthcare",isin:"NO0013360552",size:180,t:"FRN",cp:525,iss:"2024-10",mat:"2029-10",px:99.8,st:"Performing"},
 {n:"SLR Group",c:"DE",s:"Ductile iron castings",g:"Industrials",isin:"NO0013177949",size:75,t:"FRN",cp:700,iss:"2024-04",mat:"2027-10",px:98.9,st:"Performing"},
 {n:"Secop Group",c:"DE",s:"Compressors / refrigeration",g:"Industrials",isin:"NO0013752634",size:60,t:"FRN",cp:700,iss:"2026-06",mat:"2029-06",px:100.0,st:"Performing"},
 {n:"Secop Group",c:"DE",s:"Compressors / refrigeration",g:"Industrials",isin:"NO0012923194",size:50,t:"FRN",cp:840,iss:"2023-06",mat:"2026-12",px:100.2,st:"Performing"},
 {n:"Telio Group",c:"DE",s:"Prison communications",g:"Services",isin:"NO0013593913",size:250,t:"FRN",cp:670,iss:"2026-05",mat:"2030-05",px:100.3,st:"Performing"},
 {n:"The Platform Group",c:"DE",s:"E-commerce platform",g:"Services",isin:"NO0013256834",size:70,t:"Fixed",cp:8.875,iss:"2024-07",mat:"2028-07",px:101.8,st:"Performing"},
 {n:"smava GmbH",c:"DE",s:"Consumer-credit marketplace",g:"Financials",isin:"NO0013531590",size:200,t:"FRN",cp:700,iss:"2025-05",mat:"2029-05",px:99.4,st:"Performing"},
 {n:"Keenfinity (Boston Bidco)",c:"DE",s:"Security / building tech",g:"Industrials",isin:"NO0013738609",size:325,t:"FRN",cp:600,iss:"2026-03",mat:"2030-03",px:100.5,st:"Performing"},
 {n:"TIER Mobility (Dott)",c:"DE",s:"Micromobility",g:"Services",isin:"NO0013516369",size:70,t:"FRN",cp:800,iss:"2025-10",mat:"2029-10",px:100.1,st:"Performing"},
 {n:"TEMPTON Personaldienstl.",c:"DE",s:"Staffing / HR services",g:"Services",isin:"NO0013752741",size:30,t:"FRN",cp:425,iss:"2026-06",mat:"2030-06",px:100.0,st:"Performing"},
 {n:"Gentoo Media",c:"MT",s:"iGaming platform",g:"Services",isin:"NO0013024018",size:60,t:"FRN",cp:725,iss:"2023-12",mat:"2026-12",px:101.1,st:"Performing"},
 {n:"Arles I (Fletcher Hotels)",c:"NL",s:"Hotels",g:"Consumer",isin:"NO0013684662",size:225,t:"FRN",cp:650,iss:"2025-11",mat:"2030-11",px:100.7,st:"Performing"},
 {n:"Azerion Group N.V.",c:"NL",s:"Digital advertising / gaming",g:"Services",isin:"NO0013660357",size:225,t:"FRN",cp:550,iss:"2025-10",mat:"2029-10",px:101.3,st:"Performing"},
 {n:"Flora Food Group",c:"NL",s:"Plant-based foods",g:"Consumer",isin:"NO0013606426",size:400,t:"Fixed",cp:8.625,iss:"2025-06",mat:"2031-04",px:102.2,st:"Performing"},
 {n:"Nexus Newco (Dayes)",c:"NL",s:"Consumer products",g:"Consumer",isin:"NO0013511766",size:250,t:"FRN",cp:650,iss:"2025-06",mat:"2030-06",px:100.5,st:"Performing"},
 {n:"Okechamp",c:"PL",s:"Mushroom processing",g:"Consumer",isin:"NO0013364380",size:55,t:"FRN",cp:750,iss:"2024-11",mat:"2028-11",px:18.5,st:"Default"},
 {n:"Fertiberia",c:"ES",s:"Fertilisers / green ammonia",g:"Energy transition",isin:"NO0013740894",size:300,t:"FRN",cp:500,iss:"2026-05",mat:"2031-05",px:100.2,st:"Performing"},
 // added 22 Oct 2026 from the comparables research (mvp/_scratch/comparables_2026-10-22.json, issuer release via boerse-online.de, read 22 Oct 2026): 8.00% fixed 2026/31, EUR 44m, priced 19 Oct 2026, settles 26 Oct 2026 (ABG Sundal Collier); no July mark, so px is null
 {n:"Katjesgreenfood",c:"DE",s:"Food investment holding",g:"Consumer",isin:"NO0013759555",size:44,t:"Fixed",cp:8.0,iss:"2026-10",mat:"2031-10",px:null,st:"Performing"},
];
