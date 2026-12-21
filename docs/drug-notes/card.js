/* MHSA Adult Drug Card, 11/19/26 version ("Anesthesia drills/Drug Card 2026 11.19.26.docx").
   Row: g generic, t trade (shown), ta extra accepted trade answers, a type-of-agent group, y drug type (shown), yk key groups,
   c concentration {t shown, n numbers, u unit, x extra numbers allowed, pct alt %}, d IV dose {t, n, u, kg, time} */
(function(){
const ANTAG=["antagonist","block","inhibit","anti"];
const AGON=["agonist","stimula","activat","!antagonist"];
const G=[
 ["ind","Induction agents",["induction"]],
 ["sed","Sedatives",["sedative","sedation","anxioly"]],
 ["nar","Narcotics",["narcotic","opioid","opiate"]],
 ["ae","Antiemetics",["antiemetic","ponv","nausea"]],
 ["mr","Muscle relaxants",["musclerelax","paralytic","nmb","neuromuscular"]],
 ["rev","Reversal agents",["reversal","reverse"]],
 ["ca","Cholinergic antagonists",["cholinergicantag","anticholinergic","antimuscarin","antichol","muscarinicantag"]],
 ["va","Vasoactive agents",["vasoactive","vasopressor","pressor","adrenergic","cardiovascular","hemodynamic"]],
 ["la","Local anesthetics",["localanest","local"]]];
const mg=(n,t,o)=>Object.assign({t,n,u:"mg"},o||{});
const R=[
 {g:"Propofol",t:"Diprivan",a:"ind",y:"Diisopropylphenol",yk:[["diisopropylphenol","isopropylphenol","phenol"]],c:mg([10],"10 mg/mL"),d:mg([1,2.5],"1-2.5 mg/kg",{kg:1})},
 {g:"Etomidate",t:"Amidate",a:"ind",y:"Carboxylated imidazole",yk:[["imidazole"]],c:mg([2],"2 mg/mL"),d:mg([0.2,0.5],"0.2-0.5 mg/kg",{kg:1})},
 {g:"Ketamine",t:"Ketalar",a:"ind",y:"Phencyclidine",yk:[["phencyclidine","pcp"]],c:mg([5,100],"5-100 mg/mL"),d:mg([1,2],"1-2 mg/kg",{kg:1})},
 {g:"Midazolam",t:"Versed",a:"sed",y:"Benzodiazepine",yk:[["benzo","bzd","!antag"]],c:mg([1,5],"1 or 5 mg/mL"),d:mg([1,5],"1-5 mg")},
 {g:"Diazepam",t:"Valium",a:"sed",y:"Benzodiazepine",yk:[["benzo","bzd","!antag"]],c:mg([5,10],"5 or 10 mg/mL"),d:mg([5,10],"5-10 mg")},
 {g:"Flumazenil",t:"Romazicon",a:"sed",y:"Benzo antagonist",yk:[["benzo","bzd"],ANTAG],c:mg([0.1],"0.1 mg/mL"),d:mg([0.2,1],"0.2-1 mg")},
 {g:"Dexmedetomidine",t:"Precedex",a:"sed",y:"Alpha-2 agonist",yk:[["alpha2"],AGON],c:{t:"100 mcg/mL",n:[100],u:"mcg"},d:{t:"0.2-0.7 mcg/kg/hr",n:[0.2,0.7],u:"mcg",kg:1,time:"hr"}},
 {g:"Morphine",t:"Duramorph",a:"nar",y:"Opioid",yk:[["opioid","narcotic","opiate","mu","!antag"]],c:mg([1,10],"1 or 10 mg/mL"),d:mg([2,10],"2-10 mg")},
 {g:"Hydromorphone",t:"Dilaudid",a:"nar",y:"Opioid",yk:[["opioid","narcotic","opiate","mu","!antag"]],c:mg([1,2],"1 or 2 mg/mL"),d:mg([0.2,1],"0.2-1 mg")},
 {g:"Fentanyl",t:"Sublimaze",a:"nar",y:"Opioid",yk:[["opioid","narcotic","opiate","mu","!antag"]],c:{t:"50 mcg/mL",n:[50],u:"mcg"},d:{t:"0.5-2 mcg/kg",n:[0.5,2],u:"mcg",kg:1}},
 {g:"Remifentanil",t:"Ultiva",a:"nar",y:"Opioid",yk:[["opioid","narcotic","opiate","mu","!antag"]],c:mg([2],"2 mg/mL"),d:{t:"0.05-0.3 mcg/kg/min",n:[0.05,0.3],u:"mcg",kg:1,time:"min"}},
 {g:"Naloxone",t:"Narcan",a:"nar",y:"Opioid antagonist",yk:[["opioid","narcotic","opiate","mu"],ANTAG],c:mg([0.4],"0.4 mg/mL"),d:{t:"40-80 mcg",n:[40,80],u:"mcg"}},
 {g:"Ondansetron",t:"Zofran",a:"ae",y:"5-HT3 antagonist",yk:[["5ht3","ht3","serotonin"],ANTAG],c:mg([2],"2 mg/mL"),d:mg([4,8],"4-8 mg")},
 {g:"Dexamethasone",t:"Decadron",a:"ae",y:"Corticosteroid",yk:[["steroid","glucocorticoid"]],c:mg([4,10],"4 or 10 mg/mL"),d:mg([4,12],"4-12 mg")},
 {g:"Metoclopramide",t:"Reglan",a:"ae",y:"Cholinomimetic",yk:[["cholinomimetic","cholinergic","dopamineantag","d2antag","prokinetic"]],c:mg([5],"5 mg/mL"),d:mg([10,20],"10-20 mg")},
 {g:"Succinylcholine",t:"Anectine",a:"mr",y:"Depolarizing MR",yk:[["depolariz","depolaris","!nondepol"]],c:mg([20],"20 mg/mL"),d:mg([1,1.5],"1-1.5 mg/kg",{kg:1})},
 {g:"Rocuronium",t:"Zemuron",a:"mr",y:"Non-depolarizing MR",yk:[["nondepol","ndmb","ndnmb"]],c:mg([10],"10 mg/mL"),d:mg([0.6,1.2],"0.6-1.2 mg/kg",{kg:1})},
 {g:"Vecuronium",t:"Norcuron",a:"mr",y:"Non-depolarizing MR",yk:[["nondepol","ndmb","ndnmb"]],c:mg([1],"1 mg/mL"),d:mg([0.08,0.12],"0.08-0.12 mg/kg",{kg:1})},
 {g:"Cisatracurium",t:"Nimbex",a:"mr",y:"Non-depolarizing MR",yk:[["nondepol","ndmb","ndnmb"]],c:mg([2],"2 mg/mL"),d:mg([0.1,0.15],"0.1-0.15 mg/kg",{kg:1})},
 {g:"Neostigmine",t:"Prostigmin",ta:["Bloxiverz"],a:"rev",y:"Cholinesterase inhibitor",yk:[["cholinesterase","ache","anticholinesterase","esterase"],["inhib","block","anticholinesterase","antag"]],c:mg([0.5,1],"0.5 or 1 mg/mL"),d:mg([0.04,0.08],"0.04-0.08 mg/kg",{kg:1})},
 {g:"Sugammadex",t:"Bridion",a:"rev",y:"Direct MR inhibitor",yk:[["direct","encapsul","selectiverelaxant","binding","binder"]],c:mg([100],"100 mg/mL"),d:mg([2,4,16],"2, 4, or 16 mg/kg",{kg:1})},
 {g:"Glycopyrrolate",t:"Robinul",a:"ca",y:"Cholinergic antagonist",yk:[["cholinergic","muscarinic"],ANTAG]},
 {g:"Atropine",t:"Atropine",a:"ca",y:"Cholinergic antagonist",yk:[["cholinergic","muscarinic"],ANTAG]},
 {g:"Phenylephrine",t:"Neosynephrine",a:"va",y:"Alpha-1 agonist",yk:[["alpha1"],AGON],c:mg([10],"10 mg/mL"),d:{t:"100-200 mcg",n:[100,200],u:"mcg"}},
 {g:"Ephedrine",t:"Ephedra",ta:["Akovaz"],a:"va",y:"Adrenergic agonist",yk:[["adrenergic","sympathomimetic"],AGON],c:mg([50],"50 mg/mL"),d:mg([5,10],"5-10 mg")},
 {g:"Epinephrine",t:"Adrenaline",ta:["Adrenalin"],a:"va",y:"Adrenergic agonist",yk:[["adrenergic","sympathomimetic"],AGON],c:mg([1],"1 mg/mL"),d:{t:"2-20 mcg/min",n:[2,20],u:"mcg",time:"min"}},
 {g:"Norepinephrine",t:"Levophed",a:"va",y:"Adrenergic agonist",yk:[["adrenergic","sympathomimetic"],AGON],c:mg([1],"1 mg/mL"),d:{t:"2-20 mcg/min",n:[2,20],u:"mcg",time:"min"}},
 {g:"Vasopressin",t:"Vasostrict",a:"va",y:"ADH agonist",yk:[["adh","vasopressin","antidiuretic","v1"],AGON],c:{t:"20 units/mL",n:[20],u:"units"},d:{t:"1-2 units",n:[1,2],u:"units"}},
 {g:"Labetalol",t:"Trandate",a:"va",y:"Adrenergic antagonist",yk:[["adrenergic","alpha","beta"],ANTAG],c:mg([5],"5 mg/mL"),d:mg([5,10],"5-10 mg")},
 {g:"Esmolol",t:"Brevibloc",a:"va",y:"Beta antagonist",yk:[["beta"],ANTAG],c:mg([10],"10 mg/mL"),d:mg([0.2,0.5],"0.2-0.5 mg/kg",{kg:1})},
 {g:"Metoprolol",t:"Lopressor",a:"va",y:"Beta antagonist",yk:[["beta"],ANTAG],c:mg([1],"1 mg/mL"),d:mg([1,5],"1-5 mg")},
 {g:"Hydralazine",t:"Apresoline",a:"va",y:"Arterial vasodilator",yk:[["arteri"],["vasodilat","dilat"]],c:mg([20],"20 mg/mL"),d:mg([5,10],"5-10 mg")},
 {g:"Lidocaine",t:"Xylocaine",a:"la",y:"Amide",yk:[["amide","!ester"]],c:mg([20],"20 mg/mL (2%)",{x:[2],pct:2}),d:mg([1,1.5],"1-1.5 mg/kg",{kg:1})}];
/* glyco/atropine (perioperative bradycardia dosing) */
R[21].c=mg([0.2],"0.2 mg/mL");R[21].d=mg([0.2,0.4],"0.2-0.4 mg");
R[22].c=mg([0.1,0.4],"0.1 or 0.4 mg/mL");R[22].d=mg([0.2,0.4],"0.2-0.4 mg");
/* Onset / peak / duration: Morgan & Mikhail where the book gives an IV number, otherwise lecture/reference ("Drug Card Onset Peak Duration.pdf").
   First item = shown answer; the rest = also accepted. "np" = no peak. mm = which cells come from M&M. */
const TM={
 Propofol:{on:["30-45 sec","rapid"],pk:["1 min","60 sec"],du:["3-10 min"]},
 Etomidate:{on:["30-40 sec"],pk:["1 min","60 sec"],du:["3-10 min"]},
 Ketamine:{on:["30-60 sec"],pk:["1 min","60 sec"],du:["10-20 min"],note:"IM (M&M): onset within 5 min, peak 10-15 min"},
 Midazolam:{on:["1-5 min"],pk:["3-5 min"],du:["1-2 hr"]},
 Diazepam:{on:["1-3 min"],pk:["5 min"],du:["15-60 min"]},
 Flumazenil:{on:["< 1 min"],pk:["6-10 min"],du:["1-2 hr"],mm:"on du",note:"may need a repeat dose (re-sedation)"},
 Dexmedetomidine:{on:["5-10 min","rapid"],pk:["15-30 min"],du:["half-life 2-3 hr","2-3 hr"],mm:"du"},
 Morphine:{on:["15-20 min"],pk:["20-30 min"],du:["3-4 hr"],mm:"pk",note:"intrathecal duration 12-18 hr (M&M)"},
 Hydromorphone:{on:["2-5 min"],pk:["20-30 min"],du:["2-4 hr"],mm:"pk",note:"intrathecal duration 12-18 hr (M&M)"},
 Fentanyl:{on:["3-10 min"],pk:["3-5 min"],du:["60 min","1 hr"],mm:"on du"},
 Remifentanil:{on:["1 min","60 sec"],pk:["1.5 min","90 sec"],du:["3-10 min","3 min"],note:"half-life about 3 min (M&M)"},
 Naloxone:{on:["1-2 min"],pk:["5 min"],du:["30-45 min"],mm:"du"},
 Ondansetron:{on:["immediate"],pk:["30-60 min"],du:["4 hr"],mm:"on"},
 Dexamethasone:{on:["1-2 hr"],pk:["np"],du:["24+ hr","24 hr"]},
 Metoclopramide:{on:["3-5 min"],pk:["np"],du:["1-2 hr"],mm:"on"},
 Succinylcholine:{on:["30-60 sec"],pk:["60 sec","1 min"],du:["< 10 min","5-10 min"],mm:"on du"},
 Rocuronium:{on:["60-90 sec"],pk:["1-3 min"],du:["up to 90 min","90 min"],mm:"on du",note:"M&M: at 0.9-1.2 mg/kg (RSI dose)"},
 Vecuronium:{on:["3-4 min"],pk:["np"],du:["30-50 min"]},
 Cisatracurium:{on:["within 2 min","2 min"],pk:["np"],du:["intermediate","30-50 min"],mm:"on du"},
 Neostigmine:{on:["5 min"],pk:["10 min"],du:["> 1 hr","1 hr"],mm:"on pk du"},
 Sugammadex:{on:["within 2 min","2 min"],pk:["1-3 min"],du:["permanent binding","permanent","2 hr"],mm:"on"},
 Glycopyrrolate:{on:["1 min"],pk:["5 min"],du:["2-4 hr"],mm:"du"},
 Atropine:{on:["< 1 min"],pk:["2-4 min"],du:["30 min"],mm:"du"},
 Phenylephrine:{on:["< 1 min"],pk:["1 min","60 sec"],du:["15 min"],mm:"du"},
 Ephedrine:{on:["1 min","60 sec"],pk:["2-5 min"],du:["10-60 min"]},
 Epinephrine:{on:["30-60 sec"],pk:["1 min","60 sec"],du:["5-10 min"],mm:"on"},
 Norepinephrine:{on:["immediate"],pk:["1-2 min"],du:["1-2 min after the drip stops","1-2 min"]},
 Vasopressin:{on:["< 1 min"],pk:["np"],du:["10-20 min"]},
 Labetalol:{on:["2-5 min"],pk:["within 5 min","5 min"],du:["2-4 hr"],mm:"pk"},
 Esmolol:{on:["30-60 sec"],pk:["2 min"],du:["5 min","9 min"],note:"elimination half-life 9 min (M&M)"},
 Metoprolol:{on:["5 min"],pk:["20 min"],du:["1-3 hr"]},
 Hydralazine:{on:["within 15 min","15 min"],pk:["15 min"],du:["2-4 hr"],mm:"on du"},
 Lidocaine:{on:["45-90 sec"],pk:["1-2 min"],du:["10-20 min"]}};
R.forEach(r=>{r.tm=TM[r.g]});
window.DRUG_CARD={groups:G,rows:R};
})();
