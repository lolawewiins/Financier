/* ===================================================================
   FinPilot — BANQUE DE QUESTIONS, ÉTUDES DE CAS, EXAMEN
   Tout est rattaché à une compétence C5-C9 (orientation certification).
   Types : qcm (choix unique), vf (vrai/faux), num (calcul, réponse chiffrée)
=================================================================== */

const QUESTIONS=[
/* ---------- C5 ---------- */
{id:"q1",comp:"C5",notion:"bfr",type:"qcm",q:"Une entreprise a : Stock 10 000, Créances clients 10 000, Dettes fournisseurs 5 000. Quel est son BFR ?",
 opts:["5 000","15 000","25 000","20 000"],answer:1,
 explain:"BFR = Stocks + Créances clients − Dettes fournisseurs = 10 000 + 10 000 − 5 000 = 15 000. C'est le cash immobilisé par le cycle d'exploitation (cours, cas CASQUEDESKI)."},
{id:"q2",comp:"C5",notion:"fr",type:"qcm",q:"Capital 50 000, Résultat 20 000, Emprunt 25 000, Immobilisations 50 000. Quel est le Fonds de Roulement ?",
 opts:["25 000","95 000","45 000","20 000"],answer:2,
 explain:"FR = Capitaux propres (50 000+20 000) + Emprunt 25 000 − Immobilisations 50 000 = 45 000. C'est le reflet de la stratégie financière."},
{id:"q3",comp:"C5",notion:"treso",type:"num",q:"Si FR = 45 000 et BFR = 15 000, quelle est la trésorerie nette ? (en €)",
 answer:30000,tol:1,
 explain:"Trésorerie = FR − BFR = 45 000 − 15 000 = 30 000. La trésorerie relie stratégie financière (FR) et gestion d'exploitation (BFR)."},
{id:"q4",comp:"C5",notion:"besoins",type:"vf",q:"Vrai ou Faux : un besoin durable (machine) doit être financé par des ressources stables.",
 opts:["Vrai","Faux"],answer:0,
 explain:"Vrai. Principe d'équilibre du haut de bilan : financer une immobilisation par du court terme (découvert) est une faute de gestion."},
{id:"q5",comp:"C5",notion:"bfr",type:"vf",q:"Vrai ou Faux : une entreprise rentable ne peut jamais manquer de trésorerie.",
 opts:["Vrai","Faux"],answer:1,
 explain:"Faux. La croissance consomme du cash via le BFR : une entreprise rentable peut faire faillite par manque de trésorerie. « Cash is king »."},
{id:"q6",comp:"C5",notion:"planfin",type:"qcm",q:"Dans un plan de financement, lequel est un EMPLOI (besoin) ?",
 opts:["La CAF","Un apport en capital","La variation de BFR","Une subvention"],answer:2,
 explain:"La variation de BFR est un emploi à financer. CAF, apports et subventions sont des ressources."},

/* ---------- C6 ---------- */
{id:"q7",comp:"C6",notion:"cycle",type:"qcm",q:"Une entreprise en difficulté cherche à se redresser. Quel type de capital-investissement ?",
 opts:["Capital-amorçage","Capital-développement","Capital-transmission","Capital-retournement"],answer:3,
 explain:"Le capital-retournement vise à redresser une entreprise en difficulté (cours, p.4)."},
{id:"q8",comp:"C6",notion:"amorcage",type:"qcm",q:"Au stade le plus précoce (business plan, avant activité), qui intervient surtout ?",
 opts:["Les fonds de LBO","Les business angels et fonds publics","Les banques classiques","Les marchés boursiers"],answer:1,
 explain:"En amorçage (taux d'échec ~80 %), ce sont surtout les business angels et fonds publics (Bpifrance) : les fonds privés sont rares."},
{id:"q9",comp:"C6",notion:"devtrans",type:"vf",q:"Vrai ou Faux : un LBO consiste à racheter une entreprise via une holding endettée, remboursée par les cash-flows de la cible.",
 opts:["Vrai","Faux"],answer:0,
 explain:"Vrai. Le LBO (capital-transmission) repose sur l'effet de levier de la dette ; il exige des cash-flows prévisibles."},
{id:"q10",comp:"C6",notion:"choixfin",type:"qcm",q:"Une startup en forte croissance, non rentable, à burn rate élevé. Quel financement privilégier ?",
 opts:["Beaucoup de dette bancaire","Les fonds propres (equity)","Un LBO","Un crédit-bail uniquement"],answer:1,
 explain:"Equity first : le burn rate interdit le service d'une dette. Le ratio dette/fonds propres reste proche de 0 (cours p.24)."},
{id:"q11",comp:"C6",notion:"bpi",type:"vf",q:"Vrai ou Faux : la présence de Bpifrance peut parfois inhiber des investisseurs privés sur le développement et la transmission.",
 opts:["Vrai","Faux"],answer:0,
 explain:"Vrai. C'est une nuance du cours : marqueur positif sur le risque, mais peut refroidir certains privés sur dev/transmission (p.8)."},
{id:"q12",comp:"C6",notion:"alternatifs",type:"qcm",q:"L'argent apporté par les proches et l'entourage au démarrage s'appelle :",
 opts:["Le crowdfunding","Le love money","Le capital-développement","L'autofinancement"],answer:1,
 explain:"Le love money = apports personnels et de l'entourage, à ne pas négliger au démarrage (p.7)."},

/* ---------- C7 ---------- */
{id:"q13",comp:"C7",notion:"ratios",type:"qcm",q:"Quel ratio mesure la rentabilité des capitaux apportés par les actionnaires ?",
 opts:["ROA","Marge brute","ROE","Rotation des stocks"],answer:2,
 explain:"Le ROE mesure la rentabilité des capitaux propres (part des actionnaires). Le ROA porte sur l'ensemble des actifs."},
{id:"q14",comp:"C7",notion:"seuil",type:"num",q:"Frais fixes 60 000 €, taux de marge sur coûts variables 40 %. Quel est le seuil de rentabilité ? (en €)",
 answer:150000,tol:500,
 explain:"SR = Frais Fixes / Taux de MCV = 60 000 / 0,40 = 150 000 €. À ce CA, le résultat est nul."},
{id:"q15",comp:"C7",notion:"seuil",type:"num",q:"SR = 150 000 €, CA annuel = 300 000 €. Quel est le point mort en jours ?",
 answer:182.5,tol:2,
 explain:"Point mort = SR / CA × 365 = 150 000/300 000 × 365 ≈ 182,5 jours."},
{id:"q16",comp:"C7",notion:"kpisaas",type:"qcm",q:"Pour une SaaS, quel ratio LTV/CAC est considéré comme sain (cible) ?",
 opts:["> 0,5","> 1","> 3","> 10"],answer:2,
 explain:"Le ratio LTV/CAC doit être supérieur à 3 (idéalement). En dessous, l'acquisition brûle du cash (cours p.19)."},
{id:"q17",comp:"C7",notion:"analytique",type:"vf",q:"Vrai ou Faux : la marge sur coûts variables = CA − coûts variables.",
 opts:["Vrai","Faux"],answer:0,
 explain:"Vrai. C'est le premier solde du compte de résultat analytique, base du calcul du seuil de rentabilité."},
{id:"q18",comp:"C7",notion:"tdb",type:"qcm",q:"Un bon tableau de bord doit avant tout :",
 opts:["Contenir le maximum d'indicateurs","Être dimensionné à la taille et à la stratégie","Être identique pour toutes les entreprises","Se limiter au résultat net"],answer:1,
 explain:"Il doit être dimensionné à la taille et à la stratégie, avec peu d'indicateurs mais les bons, pour détecter les écarts (référentiel C7)."},

/* ---------- C8 ---------- */
{id:"q19",comp:"C8",notion:"burn",type:"num",q:"Trésorerie 600 000 €, net burn mensuel 50 000 €. Quel est le runway en mois ?",
 answer:12,tol:0.5,
 explain:"Runway = Trésorerie / Net Burn = 600 000 / 50 000 = 12 mois. On vise souvent 12 à 18 mois après un tour."},
{id:"q20",comp:"C8",notion:"levier",type:"qcm",q:"L'effet de levier est POSITIF lorsque :",
 opts:["Le coût de la dette > rentabilité économique","La rentabilité économique > coût de la dette","L'entreprise n'a aucune dette","Le BFR est négatif"],answer:1,
 explain:"Levier positif si rentabilité économique (REX/Actifs) > coût de la dette. Sinon, effet de massue. Calcul après impôt (p.26)."},
{id:"q21",comp:"C8",notion:"levier",type:"vf",q:"Vrai ou Faux : pour une startup, le risque que l'effet de levier devienne effet de massue est élevé.",
 opts:["Vrai","Faux"],answer:0,
 explain:"Vrai. La rentabilité économique d'une startup est volatile et souvent négative → fort risque de massue (cours p.26)."},
{id:"q22",comp:"C8",notion:"risquebanque",type:"qcm",q:"Quel seuil de couverture des frais financiers (EBE/FF) les banques attendent-elles ?",
 opts:["> 1","> 5","< 3","> 0,5"],answer:1,
 explain:"EBE / Frais Financiers > 5 (cours p.38). Autres repères : dette/FP < 1, dettes LT/EBE < 3."},
{id:"q23",comp:"C8",notion:"ecarts",type:"qcm",q:"Un écart entre coût réel et coût prévu doit être :",
 opts:["Ignoré s'il est favorable","Identifié et expliqué, puis corrigé","Reporté à l'année suivante","Toujours imputé au commercial"],answer:1,
 explain:"C8 : identifier l'écart, l'expliquer (volume vs prix), puis proposer une action corrective efficiente (épreuve E3)."},

/* ---------- C9 ---------- */
{id:"q24",comp:"C9",notion:"cr",type:"qcm",q:"Dans la cascade du compte de résultat, qu'obtient-on après avoir retiré les dotations aux amortissements de l'EBE ?",
 opts:["La valeur ajoutée","Le résultat d'exploitation (REX)","Le résultat net","La marge brute"],answer:1,
 explain:"EBE − dotations aux amortissements = Résultat d'exploitation (REX ≈ EBIT). Puis − financier/exceptionnel/IS = Résultat net."},
{id:"q25",comp:"C9",notion:"capitaux",type:"vf",q:"Vrai ou Faux : le capital social et les capitaux propres sont la même chose.",
 opts:["Vrai","Faux"],answer:1,
 explain:"Faux. Capitaux propres = Capital social + Réserves + Report à nouveau + Résultat net. Le capital social est stable ; les capitaux propres varient (p.23)."},
{id:"q26",comp:"C9",notion:"eva",type:"qcm",q:"L'entreprise crée de la valeur (EVA positive) lorsque :",
 opts:["Le résultat net est positif","Le ROCE > CMPC","Le CA augmente","Le BFR diminue"],answer:1,
 explain:"Création de valeur si ROCE (rendement économique) > CMPC (coût du capital). Un bénéfice comptable ne suffit pas (p.33, p.36)."},
{id:"q27",comp:"C9",notion:"eva",type:"num",q:"NOPAT = 1 200, Capitaux engagés = 10 000, CMPC = 10 %. Quelle est l'EVA ?",
 answer:200,tol:1,
 explain:"EVA = NOPAT − (CE × CMPC) = 1 200 − (10 000 × 0,10) = 1 200 − 1 000 = 200. Valeur créée car positive."},
{id:"q28",comp:"C9",notion:"val_multiples",type:"num",q:"EBITDA = 2 000 000 €, multiple sectoriel = 9×. Valeur d'entreprise indicative ?",
 answer:18000000,tol:1000,
 explain:"Valeur d'entreprise ≈ multiple × EBITDA = 9 × 2 000 000 = 18 000 000 €. (Prix médian PME ≈ 9× l'EBITDA en 2023.)"},
{id:"q29",comp:"C9",notion:"val_dcf",type:"qcm",q:"De quoi dépend principalement une valorisation par DCF ?",
 opts:["Du capital social uniquement","Des FCF, du CMPC et de la valeur terminale","Du nombre de salariés","Du BFR seulement"],answer:1,
 explain:"DCF = Σ FCF actualisés au CMPC + valeur terminale. Ces trois piliers déterminent la valeur (p.30-32)."},
{id:"q30",comp:"C9",notion:"val_dcf",type:"vf",q:"Vrai ou Faux : un CMPC élevé augmente la valeur obtenue par DCF.",
 opts:["Vrai","Faux"],answer:1,
 explain:"Faux. Un CMPC élevé (taux d'actualisation) réduit fortement la valeur actualisée des flux (cours p.32)."},
{id:"q31",comp:"C9",notion:"goodwill",type:"qcm",q:"Le goodwill correspond à :",
 opts:["La valeur des stocks","L'écart entre valeur de rendement et actif net réévalué","Le total des dettes","Le capital social"],answer:1,
 explain:"Goodwill = Valeur de rendement − Actif Net Réévalué : la survaleur immatérielle (marque, clientèle, savoir-faire) au-delà de l'ANR (p.33)."},
{id:"q32",comp:"C9",notion:"val_patrimoniale",type:"vf",q:"Vrai ou Faux : la méthode patrimoniale (ANR) est idéale pour valoriser une startup en hypercroissance.",
 opts:["Vrai","Faux"],answer:1,
 explain:"Faux. L'ANR ignore la rentabilité future et l'immatériel : inadaptée à une startup dont la valeur est dans le potentiel, pas les actifs."},
{id:"q33",comp:"C9",notion:"roce",type:"qcm",q:"Quel ratio est INDÉPENDANT de la structure financière (économique pur) ?",
 opts:["ROE","ROCE","Ratio d'endettement","Effet de levier"],answer:1,
 explain:"Le ROCE = NOPAT / Capitaux engagés mesure la rentabilité économique, indépendamment du mix dette/capitaux propres (contrairement au ROE)."},
];

const QUESTION_BY_ID={};QUESTIONS.forEach(q=>QUESTION_BY_ID[q.id]=q);

/* ===================== ÉTUDES DE CAS ===================== */
/* Chaque étape cible une compétence ; QCM avec explication. */
const CASES=[
{id:"saas",titre:"Start-up SaaS « TrackFlow »",secteur:"Logiciel B2B (abonnement)",emoji:"📡",
 contexte:"TrackFlow édite un logiciel de suivi de chantier en SaaS. 2 ans d'existence, ARR 1,2 M€ en croissance de 90 %/an, non rentable (perte d'exploitation). Trésorerie 900 k€, net burn 75 k€/mois. Churn 5 %/an, LTV/CAC = 4. Les fondateurs veulent accélérer.",
 steps:[
  {comp:"C8",q:"Quel est le runway de TrackFlow ?",opts:["6 mois","12 mois","18 mois","24 mois"],answer:1,
   explain:"Runway = 900 000 / 75 000 = 12 mois. Il faut préparer une levée bien avant la fin (idéalement à 6 mois restants)."},
  {comp:"C6",q:"Quel financement est le plus adapté pour accélérer ?",opts:["Emprunt bancaire long terme","Levée en equity (capital-risque/développement)","LBO","Crédit-bail"],answer:1,
   explain:"Non rentable + burn élevé → equity first. La dette est inadaptée (pas de cash-flows pour la servir, risque d'effet de massue)."},
  {comp:"C9",q:"Quelle méthode de valorisation privilégier à ce stade ?",opts:["Patrimoniale (ANR)","Multiple d'ARR / comparables","DCF sur 20 ans","Valeur du capital social"],answer:1,
   explain:"Startup en perte, peu d'actifs : l'ANR et le DCF sont peu fiables. On valorise en multiple d'ARR (modèle récurrent, LTV/CAC=4 favorable)."},
  {comp:"C7",q:"Quel KPI suivre en priorité dans le tableau de bord ?",opts:["La rotation des stocks","Le ratio LTV/CAC et le churn","Le ratio d'endettement","Le goodwill"],answer:1,
   explain:"Modèle récurrent : LTV/CAC (>3 = sain) et churn sont les KPIs centraux de la scalabilité et de la santé du modèle."},
 ]},
{id:"pme",titre:"PME industrielle « MécaPro »",secteur:"Mécanique de précision",emoji:"🏭",
 contexte:"MécaPro, 25 ans, 80 salariés, CA 12 M€, EBITDA 2 M€, rentable et stable. Le dirigeant part à la retraite et souhaite transmettre. Actif net réévalué 8 M€. Dette nette 1 M€.",
 steps:[
  {comp:"C6",q:"Quel type d'opération correspond à cette transmission ?",opts:["Capital-amorçage","Capital-retournement","Capital-transmission (LBO)","Love money"],answer:2,
   explain:"Transmission d'une PME rentable et stable → capital-transmission, souvent via LBO (cash-flows prévisibles adaptés à l'effet de levier)."},
  {comp:"C9",q:"Valorisation par multiples : avec un multiple de 9× l'EBITDA, quelle valeur d'entreprise ?",opts:["8 M€","12 M€","18 M€","2 M€"],answer:2,
   explain:"VE ≈ 9 × EBITDA = 9 × 2 M€ = 18 M€. (Prix médian PME ≈ 9× l'EBITDA en 2023.) Valeur des fonds propres ≈ 18 − 1 (dette nette) = 17 M€."},
  {comp:"C9",q:"L'ANR est de 8 M€ et la valeur de rendement de 18 M€. Que représente l'écart de 10 M€ ?",opts:["Le BFR","Le goodwill (survaleur)","Le capital social","Une erreur de calcul"],answer:1,
   explain:"Goodwill = Valeur de rendement − ANR = 18 − 8 = 10 M€ : la valeur immatérielle (savoir-faire, clientèle, marque) au-delà des actifs."},
  {comp:"C8",q:"Dans un LBO, quel levier de création de valeur post-acquisition est classique ?",opts:["Augmenter le BFR","Réduire le BFR et désendetter progressivement","Distribuer tout le cash en dividendes","Cesser les investissements"],answer:1,
   explain:"On améliore la marge, on optimise le BFR (libère du cash) et on désendette grâce aux cash-flows : c'est le moteur du LBO."},
 ]},
{id:"commerce",titre:"Commerce en difficulté « BoutikPlus »",secteur:"Distribution spécialisée",emoji:"🛍️",
 contexte:"BoutikPlus, CA en baisse, résultat d'exploitation devenu négatif. Capitaux propres en chute, ratio d'endettement dette/FP = 2,5. EBE faible, couverture des frais financiers EBE/FF = 2. La banque s'inquiète.",
 steps:[
  {comp:"C8",q:"Que dit le ratio EBE/FF = 2 au banquier ?",opts:["Situation très saine","Couverture insuffisante des frais financiers","Aucun risque","Trésorerie excédentaire"],answer:1,
   explain:"La banque attend EBE/FF > 5. À 2, la couverture des frais financiers est insuffisante : signal de risque (cours p.38)."},
  {comp:"C9",q:"Un ratio dette/FP de 2,5 indique :",opts:["Une autonomie financière forte","Une forte dépendance aux financements externes (risque)","Une absence de dette","Un effet de levier toujours positif"],answer:1,
   explain:"Dette/FP > 2 : forte dépendance externe ; au-delà de 2-3 les banques deviennent très réticentes (cours p.24)."},
  {comp:"C6",q:"Quel type de capital-investissement pourrait intervenir ?",opts:["Capital-amorçage","Capital-développement","Capital-retournement","Capital-création"],answer:2,
   explain:"Entreprise en difficulté → capital-retournement, dédié au redressement (cours p.4)."},
  {comp:"C8",q:"Quelle action corrective prioritaire proposer ?",opts:["Augmenter les frais fixes","Réduire les coûts et restructurer la dette (rééchelonnement)","Distribuer des dividendes","Ignorer les écarts"],answer:1,
   explain:"Réduire les coûts, restaurer l'EBE, et rééchelonner/réduire la dette pour redresser la couverture des frais financiers et le FR."},
 ]},
{id:"casquedeski",titre:"Création « CasqueDeSki »",secteur:"Sport / objet connecté",emoji:"🎿",
 contexte:"Projet de casque de ski design et connecté (cas du cours). Les fondateurs établissent un plan de financement pour décider d'investir. Besoins : matériel, stocks initiaux, trésorerie de lancement. Peu d'apport personnel.",
 steps:[
  {comp:"C5",q:"Quel outil permet de décider « j'investis ou pas » ?",opts:["Le bilan seul","Le plan de financement prévisionnel","Le seul compte de résultat","Le ratio d'Altman"],answer:1,
   explain:"Le plan de financement confronte emplois et ressources pluriannuels et vérifie que le solde cumulé reste positif (cas CASQUEDESKI, p.7-8)."},
  {comp:"C6",q:"Au démarrage avec peu d'apport, quelles sources mobiliser en priorité ?",opts:["Un LBO","Love money, aides publiques, crowdfunding, Bpifrance","Une introduction en bourse","Du capital-transmission"],answer:1,
   explain:"Sources alternatives de démarrage : love money, aides publiques, crowdfunding, puis Bpifrance/BA. À ne pas négliger pour une petite structure (p.7)."},
  {comp:"C5",q:"La forte croissance des ventes attendue va surtout :",opts:["Réduire le BFR","Augmenter le BFR (consommer du cash)","Supprimer le besoin de trésorerie","N'avoir aucun impact"],answer:1,
   explain:"Plus de ventes = plus de stocks et de créances → le BFR augmente et consomme du cash. À intégrer dans le plan de financement."},
  {comp:"C6",q:"Quel statut juridique offre une responsabilité limitée et une grande souplesse pour lever des fonds ?",opts:["Entreprise individuelle (EI)","SAS / SASU","SNC","Micro-entreprise"],answer:1,
   explain:"La SAS/SASU : responsabilité limitée aux apports, grande souplesse de capital et de transmission des actions — adaptée à une levée (Statuts, p.6)."},
 ]},
];
const CASE_BY_ID={};CASES.forEach(c=>CASE_BY_ID[c.id]=c);

/* ===================== EXAMEN (mode certification) ===================== */
/* Sélection couvrant C5-C9, notée /20 + note par compétence. */
const EXAM_BLUEPRINT={
 duree:1200, // 20 minutes
 questions:["q1","q3","q6","q8","q10","q12","q13","q14","q16","q19","q20","q22","q24","q26","q27","q28","q29","q31","q33","q5"],
 seuil:12 // /20 pour réussir
};
