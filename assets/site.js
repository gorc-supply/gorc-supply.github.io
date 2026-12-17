{
const fonts=document.getElementById('portfolio-fonts');
if(fonts)fonts.media='all';
const PG=document.body.dataset.page||'';
const co=(c,t,x)=>`<span class="co"><i aria-hidden="true" style="background:${c}">${x||''}</i>${t}</span>`;
const EY=co('#ffe600','EY','EY'),MU=co('#d98a86','Musashi','M'),BE=co('#7db592','Benteler','B'),HU=co('#8fb4d9','HUOC','H');
const T={
en:{
 themeLight:"Light mode",
 networkAlt:"From the supplier to the warehouse, with routes to the hospital and the port.",
 supplier:"Supplier",
 storeNode:"Warehouse",
 hospitalNode:"Hospital",
 portNode:"Port",
 flowPause:"Pause flow",
 flowPlay:"Play flow",
 m5metric:"item-store sales series",
 abmetric:"simulated SKUs in the A/B test",
 sgmetric:"countries in the synthetic network",
 photoBy:"Photo by",
 queryHeading:"How does demand change from daily to weekly?",
 queryText:"Before choosing a forecast, I group M5 series by demand pattern. This excerpt calculates each class’s share at daily level. The full query repeats the analysis by week.",
 queryLink:"View full SQL",
 metricNumber:"30,490",
 updatedLabel:"Updated on",
 g0d:'Hover over or tap the other strips to see the projects already live, on video.',
 g0a:'Get in touch',
 gpa:'See project',
 g1r:'Supply chain SaaS · live',
 g1d:'The supply chain department of a medical-device distributor as a service: forecasting, purchasing, lots, ANVISA and a read-only AI assistant.',
 g2r:'Data quality · private',
 g2d:'Checks the client\'s ERP file before loading and hands back a list of what to fix at the source.',
 g3r:'Open data · Streamlit',
 g3d:'What Brazil\'s public sector pays for implants, from 6 open sources, with confidence intervals and a monthly refresh.',
 g4r:'Power BI · ANTAQ',
 g4d:'Five years of berthings at Brazilian ports, focused on Suape, with totals checked against ANTAQ\'s official figures.',
 g5r:'dbt · Databricks · Power BI',
 g5d:'From Walmart\'s raw data to a Power BI dashboard, with dbt and Databricks, to decide how to forecast each item.',
 g6r:'Free web app',
 g6d:'ABC-XYZ, safety stock, reorder point and MRP with BOM explosion, all in the browser.',
 st0:'<h2>Problems I have already solved</h2><p>Start with what is holding the operation back today. I lived each of these from the inside and solved it with data.</p>',
 pn1:'<q>The weekly procurement report took 4 hours.</q><span>Dashboards on SAP S/4HANA data at Musashi: down to 1 hour a week.</span><b>Data analysis &amp; BI →</b>',
 pn2:'<q>The ERP file arrives with errors and nobody knows which row.</q><span>A robot with 86 quality rules caught 90 of 90 planted errors in 15 seconds.</span><b>Applied AI →</b>',
 pn3:'<q>Which forecasting method for each of thousands of items?</q><span>A dbt and Databricks lakehouse classifies Walmart\'s 30,490 series before forecasting.</span><b>supply-chain-lakehouse →</b>',
 pn4:'<q>A process improvement was increasing consumption.</q><span>An electrode-consumption tracker at Benteler showed the opposite effect and pointed to the root cause.</span><b>The fix that made it worse →</b>',
 certs3:'<h3>SAP certification</h3><div class="cb sap"><div class="ch"><i>SAP · official certification</i><span class="sp">100% score</span></div><b>SAP Certified – SAP Integrated Business Planning</b><p>The tool I use at EY for demand and supply planning, now with official SAP certification.</p><span>Hands-on exam C_IBP_2608 · Dec 10, 2026</span></div><a class="cl" href="https://www.linkedin.com/in/gabriel-cunha-xp/details/certifications/">See on LinkedIn ↗</a>',
 title:'Gabriel Cunha · Data and systems for supply chain',
 bar:'Open to <b>data, supply chain and planning</b> roles, remote or in Recife.<a href="#contato">Get in touch →</a>',
 n1:'How I work',n2:'Projects',n3:'Experience',n4:'Tools',cv:'Résumé',cv2:'Résumé',cv3:'Résumé →',
 n5:'Applied AI',n6:'Data stories',
 st6:'<h2>Applied AI</h2><p>Two parts of Supply OPME: an assistant that answers with the client\'s data but cannot change it, and a robot that stops bad data before it turns into a decision.</p>',
 iaf:'<div class="fs"><i>1</i><div><b>A question in plain Portuguese</b>"Which lots expire in the next 90 days?"</div></div><div class="ar"></div><div class="fs"><i>2</i><div><b>Server-side function</b>Checks the login and the quota. The AI key never reaches the browser.</div></div><div class="ar"></div><div class="fs"><i>3</i><div><b>Claude picks the queries</b>From 10 ready-made queries, all read-only.</div></div><div class="ar"></div><div class="fs"><i>4</i><div><b>Postgres with RLS</b>Each query runs with the asking user\'s login: no one sees another company\'s data.</div></div><div class="ar"></div><div class="fs"><i>5</i><div><b>Answer with its sources</b>"Queried: expiry dates · stock by product", so it can be checked.</div></div>',
 iah:'supply-opme assistant <span class="pill">Live</span>',
 iad:'Answers questions on stock, lots, expiry dates, consignment and invoices by querying the database <em>with the permissions of whoever is asking</em>. It never posts, edits or deletes anything: when asked to act, it says which screen to use.',
 iakp:'<div><b>10</b><span>ready-made queries, all read-only</span></div><div><b>&lt; US$ 0.01</b><span>per typical question, with Claude Haiku</span></div><div><b>US$ 5</b><span>monthly cap per company, adjustable</span></div><div><b>40</b><span>questions per person per day</span></div>',
 iaa:'<button class="b sm g" type="button" data-open="so">See Supply OPME</button><a class="b sm" href="https://www.supplyopme.com.br">Open site ↗</a>',
 roh:'data-robot <span class="pill">Working</span> <span class="pill pv">Private</span>',
 rod:'Before a client\'s ERP export enters the system, the robot checks every row: <em>structure, dates, duplicates, calculations and statistics</em>, such as a value out of the item\'s pattern or drift from one load to the next. It never touches the original file: it loads what passed and hands the client a list of what to fix at the source.',
 rokp:'<div><b>86</b><span>rules in 12 families</span></div><div><b>90/90</b><span>planted errors found in 15 s</span></div><div><b>234</b><span>automated tests</span></div><div><b>0</b><span>changes to the original file</span></div>',
 roa:'<button class="b sm g" type="button" data-open="robo">See screens</button>',
 st7:'<h2>Data stories</h2><p>What each dashboard says, for someone with five minutes: the charts, the conclusion and the caveats.</p>',
 hb1:'+3.1 pp', hn1:'mean fill rate per SKU',ht1:'An A/B test of two reorder policies',hk1:'Supply chain · A/B test',
 hd1:'I compared min-max and Croston-SBA on 600 simulated SKUs. Mean fill rate per SKU rose by 3.1 percentage points with 69% more orders. I would price the extra orders before switching policies.',
 ha1:'<a class="b sm g" href="stories/replenishment-ab.html" data-story="replenishment-ab">Read</a><a class="b sm" href="https://github.com/gorc-supply/ab-test-replenishment">Code</a>',
 ht2:'Brazil\'s ports hit a record. Suape grew in value, not in weight.',hk2:'Ports · Power BI',hd2:'1,403.8 million tonnes in 2025, and why ships wait 4.3 h at Suape against 26.4 h at its neighbours.',
 ha2:'<a class="b sm g" href="stories/ports.html" data-story="ports">Read</a><button class="b sm" type="button" data-open="rpp">See dashboard</button>',
 ht3:'What Brazil\'s public sector pays for implants',hk3:'Healthcare · Public procurement',hd3:'One catalog code with prices 13 times apart, pacemakers 100% imported and a reimbursement table that lost 47% in real terms.',
 ha3:'<a class="b sm g" href="stories/opme-prices.html" data-story="opme-prices">Read</a><button class="b sm" type="button" data-open="rx">See dashboard</button>',
 h1:'Data for demand planning and purchasing decisions.',
 from:`<span class="fr"><b>Gabriel Cunha</b><span class="fl">now at</span>${EY}</span><span class="fr"><span class="fl">before</span>${MU}${BE}${HU}</span>`,
 lead:'I work in demand planning with SAP IBP. My background spans warehouse operations, purchasing and controlling. I use SQL, Python and Power BI to find stock gaps, decide when to reorder and trace supplier dependencies.',
 seeproj:'See projects',
 stat:'<span><b>4</b> live systems</span><span><b>6</b> open data sources</span><span><b>3+</b> years in supply chain</span><span><b>880h+</b> of data training</span><span><b>SAP IBP</b> certified</span>',
 st1:'<h2>How I work</h2><p>Same path every time, from the ERP to the decision.</p>',
 r1:'<code>/extract</code><p>I pull data from SAP, spreadsheets and public APIs, with no manual copy and paste.</p><span>VBA · SAP GUI Scripting · Python</span>',
 r2:'<code>/validate</code><p>Nothing reaches the model without passing quality rules, and every error comes back with the row and the reason.</p><span>pandera · pytest · SQL</span>',
 r3:'<code>/model</code><p>I turn it into tables that answer questions: turnover, coverage, price, forecast.</p><span>DuckDB · Polars · DAX</span>',
 r4:'<code>/deliver</code><p>A dashboard, an app or a ready spreadsheet, with the math open for anyone who wants to check it.</p><span>Power BI · Streamlit · React</span>',
 st2:'<h2>Projects</h2><p>Four live systems, a dbt and Databricks lakehouse, a Power BI dashboard and a four-project series on Azure, grouped by topic.</p>',
 soh:'supply-opme <span class="pill">Live</span> <span class="pill pv">My own product</span>',
 sod:'The supply chain department of an OPME distributor (orthopedic and medical implants), as a service: <em>forecasting, purchasing, lot traceability</em>, suppliers, finance and S&amp;OP, running alongside the ERP.',
 sokp:'<div><b>15</b><span>pages in the client app</span></div><div><b>474/474</b><span>forecasts matching the check engine</span></div><div><b>31s→0.5s</b><span>dashboard KPIs, before and after</span></div><div><b>1,797</b><span>database and browser tests</span></div>',
 soa:'<button class="b sm g" type="button" data-open="so">See details</button><a class="b sm" href="https://www.supplyopme.com.br">Open site ↗</a>',
 rxh:'raio-x-opme <span class="pill">Live</span>',
 rxd:'<em>Does one state pay more for the same implant?</em> I grouped public purchases by CATMAT code and tested how robust the differences were. No state comparison passed every check. I learned to inspect item specifications before flagging overpricing.',
 rxa:'<button class="b sm g" type="button" data-open="rx">See details</button><a class="b sm" href="https://github.com/gorc-supply/raio-x-opme">View code</a><a class="b sm" href="https://raio-x-opme.streamlit.app">Open ↗</a>',
 kith:'kit-estoque-mrp <span class="pill">Live</span>',
 kitd:'<em>When should you reorder an item with irregular sales?</em> The app backtests moving averages and Croston-SBA on spreadsheet history and suggests purchases. I learned to show the calculation so buyers can check the recommendation.',
 kita:'<button class="b sm g" type="button" data-open="kit">See details</button><a class="b sm" href="https://github.com/gorc-supply/kit-estoque-mrp">View code</a><a class="b sm" href="https://gorc-supply.github.io/kit-estoque-mrp/?demo=industria">Open ↗</a>',
 sgm:'<img src="img/sg-erp-x-grafo-en-t.webp" alt="SupplyGraph OPME chart comparing, by country, the share of revenue that cannot be produced without that country in the ERP view (tier 1 only) and in the graph view (full network): China is 0.4% in one and 43.6% in the other." width="1280" height="720">',
 sgh:'supplygraph-opme <span class="pill">Live</span>',
 sgd:'<em>Do two suppliers guarantee a backup?</em> I traced components through a synthetic implant network in Neo4j. Several suppliers relied on the same source. I learned to check the whole chain before counting on a backup.',
 sgkp:'<div><b>0.4% → 43.6%</b><span>of revenue cannot be produced without China: ERP view × graph view</span></div><div><b>66 of 224</b><span>components with 2+ suppliers that are really single-sourced (29%)</span></div><div style="grid-column:1/-1"><b>10 of 10</b><span>top suppliers by revenue at risk are tier-2/3; the first tier-1 is #74</span></div>',
 sga:'<a class="b sm g" href="https://supplygraph-opme.streamlit.app/?lang=en">Open demo ↗</a><a class="b sm" href="https://github.com/gorc-supply/supplygraph-opme">Code</a><a class="b sm" href="https://github.com/gorc-supply/supplygraph-opme/releases/download/v1.0-demo/supplygraph-demo-en-1080p.mp4">Video</a>',
 sclalt:'Power BI report page with the ABC-XYZ matrix, the Syntetos-Boylan intermittency classes and the ADI × CV² scatter of the M5 series',
 sclh:'supply-chain-lakehouse <span class="pill pv">Done</span>',
 scld:'<em>How do you forecast an item that goes days without a sale?</em> I combined ABC-XYZ classes with gaps between Walmart sales (M5) in dbt and Databricks. Even high-value items showed intermittent demand. That taught me to check sales frequency before choosing a model.',
 sclkp:'<div><b>72.7%</b><span>of series are intermittent at daily grain</span></div><div><b>49.5%</b><span>of A-item value sits in those intermittent series</span></div><div><b>99</b><span>dbt tests on every build</span></div><div><b>PBIP</b><span>Power BI report generated as code</span></div>',
 sclt:'<span class="chip">SQL</span><span class="chip">dbt</span><span class="chip">Databricks</span><span class="chip">Delta Lake</span><span class="chip">Unity Catalog</span><span class="chip">Power BI</span><span class="chip">DAX</span><span class="chip">GitHub Actions</span>',
 scla:'<button class="b sm g" type="button" data-open="scl">See details</button><a class="b sm" href="https://github.com/gorc-supply/supply-chain-lakehouse">GitHub</a><a class="b sm" href="https://gorc-supply.github.io/supply-chain-lakehouse/">dbt docs</a><a class="b sm" href="https://github.com/gorc-supply/supply-chain-lakehouse/blob/main/powerbi/export/supply-chain-lakehouse.pdf">PDF</a>',
 rpph:'raio-x-portuario <span class="pill pv">Done</span>',
 rppd:'<em>Did Suape handle more containers?</em> I checked ANTAQ totals in DuckDB and compared tonnage with container throughput in Power BI. Traffic rose from 519,000 TEU in 2021 to 698,000 in 2025. I learned to separate weight from cargo mix to understand what changed at the dock.',
 rppkp:'<div><b>1,403.8 Mt</b><span>handled by Brazilian ports in 2025</span></div><div><b>≤ 1.16%</b><span>gap to ANTAQ\'s official total</span></div><div><b>5</b><span>pages, from Brazil down to the Suape quay</span></div><div><b>PBIP</b><span>report generated by code and tested</span></div>',
 rppt:'<span class="chip">Power BI</span><span class="chip">DAX</span><span class="chip">Python</span><span class="chip">DuckDB</span><span class="chip">Open data</span>',
 rppa:'<button class="b sm g" type="button" data-open="rpp">See details</button><a class="b sm" href="https://github.com/gorc-supply/raio-x-portuario">GitHub</a><a class="b sm" href="https://github.com/gorc-supply/raio-x-portuario/blob/main/docs/RaioXPortuario.pdf">PDF</a>',
 st3:'<h2>Other projects</h2><p>Some run on internal company data, others are still being built.</p>',
 t1:'<b>SAP → Power BI</b><b>9 VBA modules</b>',
 t2:'<b>Student portal</b><b>@upe.br login only</b>',
 t3:'<b>ETS × Prophet</b><b>× LightGBM</b>',
 t4:'<b>Peleja de</b><b>Severina</b>',
 t5:'<b>Study guide</b><b>generated by code</b>',
 t6:'<b>The fix</b><b>that backfired</b>',
 v1:'<h3>Warehouse and purchasing BI pipeline at Musashi, <em>from SAP to Power BI</em></h3><p>A VBA orchestrator that runs MB51, MB52, ME2M, ME5A, ME2L and ME1P in SAP, cleans the data in Power Query and feeds DAX dashboards. It comes with a 49-page technical guide.</p><span class="pill pv">In use at the company</span>',
 v2:'<h3>Management system for the business school student association, with <em>access by area</em></h3><p>Each area sees only its own data, the board sees everything and the academic calendar is read from the official file. Supabase, Postgres and Cloudflare.</p><span class="pill w8">Rolling out</span>',
 v3:'<h3>Does the fanciest model really win? A <em>forecasting lab</em> on Walmart\'s M5 data</h3><p>An open comparison measured by WMAPE, bias and FVA, in Python and Streamlit.</p><span class="pill w8">In progress</span>',
 v4:'<h3>A 2D pixel-art game set in a hell that is <em>the Brazilian backlands turned inside out</em></h3><p>Action-adventure in the style of A Link to the Past, built in Godot. It\'s where I practice state machines and organizing a large project.</p><span class="pill w8">In development</span>',
 v5:'<h3>Teaching-assistant study guides built by <em>Python pipelines</em></h3><p>FIFO, LIFO, weighted average cost, economic order quantity and stock cards, with ReportLab, WeasyPrint and Playwright.</p><span class="pill pv">Done</span>',
 v6:'<h3>How a spreadsheet showed that an improvement was <em>increasing the consumption</em> of welding electrodes</h3><p>In Benteler\'s controlling team, the data showed the opposite of the expected effect and the problem was fixed at the source.</p><span class="pill pv">Real case</span>',
 t7:'<b>Neo4j</b><b>Music graph</b>',
 v7:'<h3>Graph-based music recommendation, with <em>every suggestion\'s score explained</em></h3><p>How can I explain a song recommendation? I modeled listeners, tracks and synthetic interactions in Neo4j. The Cypher query shows how each signal contributes. I learned to make hand-picked weights visible because changing them can reorder the tracks. <a href="https://github.com/gorc-supply/neo4j-music-recommendation">See on GitHub ↗</a></p><span class="pill pv">Done</span>',
 st4:'<h2>Experience</h2><p>Each place gave me one part of the chain: orders, purchasing, cost, inventory and planning.</p>',
 b1:'<h3>EY <small>Supply &amp; Operations Trainee</small><span>Aug 2026 – present</span></h3><p>Supply Chain &amp; Operations consulting with <em>SAP IBP</em>, in demand and supply planning routines.</p>',
 b2:'<h3>Musashi do Brasil <small>Procurement Intern</small><span>2025 – 2026</span></h3><p>Took part in rolling out <em>inventory MRP in SAP S/4HANA</em>, with better accuracy and fewer zero-stock materials, and cut the weekly procurement report from 4 hours to 1.</p>',
 b3:'<h3>Benteler Sistemas Automotivos <small>Controlling Intern</small><span>2024 – 2025</span></h3><p>Forecast, budget and gross margin, automated sales data consolidation, and the analysis that exposed a false improvement in electrode consumption.</p>',
 b4:'<h3>Hospital Universitário Oswaldo Cruz <small>Purchasing Intern</small><span>2023 – 2024</span></h3><p>Quotes and supplier comparisons for hospital supplies, weighing cost and quality.</p>',
 b5:'<h3>Level Group <small>Follow-up Intern</small><span>2022 – 2023</span></h3><p>Purchase order cycle tracking and lead time and cost analysis to find bottlenecks.</p>',
 st5:'<h2>Tools</h2><p>Everything here shows up in at least one project or work routine.</p>',
 tg1:'data',tg4:'erp &amp; supply',ch1:'Excel &amp; VBA',ch2:'SAP S/4HANA MM &amp; MRP',ch3:'Safety stock',
 certs:'<h3>Neo4j certifications</h3><div class="cg"><div><i>Neo4j</i><b>Neo4j Certified Professional</b><p>Cypher, graph data modeling, data import and indexes.</p><span>GraphAcademy · 2026</span></div><div><i>Neo4j</i><b>Neo4j Graph Data Science Certification</b><p>Algorithms, graph projections and analytics workflows with the GDS library.</p><span>GraphAcademy · 2026</span></div><div><i>Neo4j</i><b>Neo4j &amp; Generative AI Certification</b><p>RAG, vector search and knowledge graphs with Neo4j.</p><span>GraphAcademy · 2026</span></div></div><a class="cl" href="https://www.linkedin.com/in/gabriel-cunha-xp/details/certifications/">See on LinkedIn ↗</a>',
 edu:'<div><b>Bachelor of Business Administration</b><span>FCAP/UPE · 2023 – 2026</span></div><div><b>Associate degree in Logistics</b><span>UFBRA · in progress</span></div><div><b>Technical diploma in Finance</b><span>Escola Politécnica Brasileira · 2024 – 2025</span></div><div><b>Technical diploma in Administration</b><span>ETE Prof. Lucilo Ávila · 2022 – 2023</span></div><div><b>Data courses, 880h+</b><span>Alura · SQL, BI, Power BI, Python, Airflow, Databricks</span></div><div><b>Languages</b><span>Portuguese (native) · English and Spanish (intermediate)</span></div>',
 ctah:'Let\'s talk',ctap:'I\'m looking for data analyst, BI and software roles, ideally connected to supply chain.',
 close:'Close',close2:'Close',zoom:'Enlarge',
 zh1:'OPME &amp; healthcare',
 zk1:'3 systems · applied AI · 1 story',
 zd1:'Orthopedic and cardiac implants, from the tier-3 supplier to the hospital: a distributor\'s supply chain as a service, multi-tier risk as a graph and what the public sector pays.',
 zc1:'<span class="chip">supplygraph-opme</span><span class="chip">supply-opme</span><span class="chip">raio-x-opme</span><span class="chip">AI assistant</span><span class="chip">data-robot</span>',
 zp1:'<h1>OPME &amp; healthcare</h1><p>Systems for the orthopedic and cardiac implant (OPME) supply chain: from purchasing and lot traceability at the distributor to the risk hidden in tier-2 and tier-3 suppliers and the prices the public sector pays.</p>',
 tt_opme:'OPME & healthcare · Gabriel Cunha',
 zh2:'Planning &amp; inventory',
 zk2:'1 system · 1 story · 1 in progress',
 zd2:'ABC-XYZ, safety stock and MRP in the browser, an A/B test of replenishment policies and a demand forecasting lab.',
 zc2:'<span class="chip">kit-estoque-mrp</span><span class="chip">replenishment A/B test</span><span class="chip">forecasting lab</span>',
 zp2:'<h1>Planning &amp; inventory</h1><p>Materials planning in practice: classifying items, sizing safety stock, running MRP and measuring which replenishment policy works best.</p>',
 tt_planejamento:'Planning & inventory · Gabriel Cunha',
 zh3:'Data analysis &amp; BI',
 zk3:'1 lakehouse · 1 dashboard · 1 story · 2 workplace cases',
 zd3:'A dbt and Databricks lakehouse that classifies 30,490 Walmart series to pick the right forecasting method, a Power BI dashboard on Brazilian ports, the SAP-to-Power BI pipeline at Musashi and the analysis that showed an improvement was increasing consumption.',
 zc3:'<span class="chip">supply-chain-lakehouse</span><span class="chip">raio-x-portuario</span><span class="chip">SAP → Power BI</span><span class="chip">the fix that backfired</span>',
 zp3:'<h1>Data analysis &amp; BI</h1><p>A dbt and Databricks lakehouse, Power BI dashboards and analyses on open and company data: from choosing a forecasting method to what moves through Brazil\'s ports and a procurement report pulled straight from SAP.</p>',
 tt_dados:'Data analysis & BI · Gabriel Cunha',
 zh4:'Software &amp; other projects',
 zk4:'4 projects',
 zd4:'Beyond supply chain: a student association management system with access by area, a 2D game in Godot, a graph-based music recommender and study guides generated by code.',
 zc4:'<span class="chip">Student portal</span><span class="chip">Peleja de Severina</span><span class="chip">Neo4j</span><span class="chip">code-built study guides</span>',
 zp4:'<h1>Software &amp; other projects</h1><p>Projects outside supply chain, where I practice web development, games, graph databases and document automation.</p>',
 tt_outros:'Software & other projects · Gabriel Cunha',
 zv:'See projects →',
 zb:'← All topics',
 zs1:'Data story',
 zs2:'Other work',
 zh5:'Data engineering on Azure',
 zk5:'4 projects · DIO + Microsoft bootcamp',
 zd5:'From the warehouse ERP to the data lake: costs under control, ingestion from an on-premises database, Databricks notebooks with AI and CI/CD on Azure DevOps.',
 zc5:'<span class="chip">Data Factory</span><span class="chip">Databricks</span><span class="chip">Azure DevOps</span><span class="chip">infrastructure as code</span>',
 zp5:'<h1>Data engineering on Azure</h1><p>Four projects from the Microsoft AI for Tech – Azure Databricks bootcamp (DIO, sponsored by Microsoft), all built on the same fictional warehouse ERP. The series grows in layers: cost control first, then ingestion from an on-premises database into the data lake, then notebooks with AI and CI/CD, and finally Data Factory under version control in Azure DevOps. Everything was created as code and torn down at the end of each challenge, for a few reais of trial credit across the series.</p>',
 tt_azure:'Data engineering on Azure · Gabriel Cunha',
 zs3:'Certifications',
 a1h:'01 · Data Factory with cost governance <span class="pill pv">Done</span>',
 a1d:'<em>How can I track spending from the first run?</em> I set up budgets, alerts and a dashboard for a test pipeline in Azure Data Factory. ARM templates and cleanup scripts let me recreate the lab and remove resources the same day. I learned to plan teardown alongside setup.',
 a1a:'<button class="b sm g" type="button" data-open="az1">See screens</button><a class="b sm" href="https://github.com/gorc-supply/dio-azure-databricks-01-adf-custos">GitHub</a>',
 a2h:'02 · From the on-premises ERP to the data lake <span class="pill pv">Done</span>',
 a2d:'<em>Did all inventory records reach the data lake?</em> I copied 11,385 rows from a mock ERP in local SQL Server to Azure via Integration Runtime. A control table drove the loads and I logged batch counts. I learned to check the destination before marking a copy complete.',
 a2a:'<button class="b sm g" type="button" data-open="az2">See screens</button><a class="b sm" href="https://github.com/gorc-supply/dio-azure-databricks-02-adf-redundancia">GitHub</a>',
 a3h:'03 · Notebooks with AI and CI/CD on Databricks <span class="pill pv">Done</span>',
 a3d:'<em>Which orders are late?</em> I turned purchasing files from the simulated ERP into Delta tables in Databricks. I calculated supplier lead times and flagged delays. Separating business rules from notebooks let me test the calculations with pytest in Azure DevOps without starting a cluster.',
 a3a:'<button class="b sm g" type="button" data-open="az3">See screens</button><a class="b sm" href="https://github.com/gorc-supply/dio-azure-databricks-03-notebooks-devops">GitHub</a>',
 a4h:'04 · Data Factory under version control in Azure DevOps <span class="pill pv">Done</span>',
 a4d:'<em>How can changes be reviewed before release?</em> I imported lab Data Factory pipelines into Azure Repos. I switched to pull request reviews and deployed the validated ARM template to a separate instance. I learned to trace each release back to reviewed code.',
 a4a:'<button class="b sm g" type="button" data-open="az4">See screens</button><a class="b sm" href="https://github.com/gorc-supply/dio-azure-databricks-04-adf-devops">GitHub</a>',
 certs2:'<h3>Microsoft Azure certifications · DIO</h3><div class="cb"><div class="ch"><i>DIO · bootcamp</i><span class="sp">sponsored by Microsoft</span></div><b>Microsoft AI for Tech – Azure Databricks</b><p>Certified skills: Azure, Azure Databricks, Microsoft Fabric and Azure Data Factory. All four hands-on challenges are published on GitHub.</p><span>Bootcamp · Nov 30, 2026 · 30 h · code HLQXPLON</span></div><div class="cg c4"><div><a class="ci" href="https://www.dio.me/certificate/ITMLLSAL"><img src="img/dio-fundamentos-azure.webp" alt="DIO certificate for the Fundamentos do Azure module, 7 hours, November 29, 2026" loading="lazy"></a><i>DIO · module</i><b>Fundamentos do Azure</b><p>Azure fundamentals</p><span>Nov 29, 2026 · 7 h · <a href="https://www.dio.me/certificate/ITMLLSAL">ITMLLSAL ↗</a></span></div><div><a class="ci" href="https://www.dio.me/certificate/C1GSUM7J"><img src="img/dio-recursos-azure.webp" alt="DIO certificate for the Explorando os Recursos do Azure module, 8 hours, November 30, 2026" loading="lazy"></a><i>DIO · module</i><b>Explorando os Recursos do Azure</b><p>Exploring Azure resources</p><span>Nov 30, 2026 · 8 h · <a href="https://www.dio.me/certificate/C1GSUM7J">C1GSUM7J ↗</a></span></div><div><a class="ci" href="https://www.dio.me/certificate/JVCTF0BL"><img src="img/dio-databricks.webp" alt="DIO certificate for the Dominando o Databricks module, 6 hours, November 30, 2026" loading="lazy"></a><i>DIO · module</i><b>Dominando o Databricks</b><p>Mastering Databricks</p><span>Nov 30, 2026 · 6 h · <a href="https://www.dio.me/certificate/JVCTF0BL">JVCTF0BL ↗</a></span></div><div><a class="ci" href="https://www.dio.me/certificate/JJXASKBJ"><img src="img/dio-fabric-devops.webp" alt="DIO certificate for the Implementação de Fabric e DevOps module, 7 hours, November 30, 2026" loading="lazy"></a><i>DIO · module</i><b>Implementação de Fabric e DevOps</b><p>Implementing Fabric and DevOps. Fabric was course content only; it is not used in the projects.</p><span>Nov 30, 2026 · 7 h · <a href="https://www.dio.me/certificate/JJXASKBJ">JJXASKBJ ↗</a></span></div></div>'
},
es:{
 themeLight:"Modo claro",
 networkAlt:"Del proveedor al almacén, con rutas al hospital y al puerto.",
 supplier:"Proveedor",
 storeNode:"Almacén",
 hospitalNode:"Hospital",
 portNode:"Puerto",
 flowPause:"Pausar flujo",
 flowPlay:"Animar flujo",
 m5metric:"series de ventas por artículo y tienda",
 abmetric:"SKU simulados en la prueba A/B",
 sgmetric:"países en la red sintética",
 photoBy:"Foto de",
 queryHeading:"¿Cómo cambia la demanda al pasar de días a semanas?",
 queryText:"Antes de elegir el pronóstico, agrupo las series M5 por patrón de demanda. Este fragmento calcula la proporción de cada clase a escala diaria. La consulta completa repite el análisis por semana.",
 queryLink:"Ver SQL completo",
 metricNumber:"30.490",
 updatedLabel:"Actualizado el",
 g0d:'Pase el mouse o toque las otras franjas para ver, en video, los proyectos que ya están en línea.',
 g0a:'Hablar conmigo',
 gpa:'Ver proyecto',
 g1r:'SaaS de supply chain · en línea',
 g1d:'El departamento de supply chain de una distribuidora de OPME como servicio: pronóstico, compras, lotes, ANVISA y un asistente de IA que solo lee.',
 g2r:'Calidad de datos · privado',
 g2d:'Revisa el archivo del ERP del cliente antes de la carga y devuelve la lista de lo que hay que corregir en el origen.',
 g3r:'Datos abiertos · Streamlit',
 g3d:'Cuánto paga el sector público por implantes, cruzando 6 fuentes abiertas, con intervalos de confianza y actualización mensual.',
 g4r:'Power BI · ANTAQ',
 g4d:'Cinco años de atraques en los puertos de Brasil, con foco en Suape, y totales verificados con los oficiales de ANTAQ.',
 g5r:'dbt · Databricks · Power BI',
 g5d:'Del dato bruto de Walmart al panel de Power BI, con dbt y Databricks, para decidir cómo pronosticar cada ítem.',
 g6r:'App web gratuita',
 g6d:'ABC-XYZ, stock de seguridad, punto de pedido y MRP con explosión de BOM, todo en el navegador.',
 st0:'<h2>Problemas que ya resolví</h2><p>Empiece por lo que traba la operación hoy. Viví cada uno desde adentro y lo resolví con datos.</p>',
 pn1:'<q>El informe semanal de compras tomaba 4 horas.</q><span>Paneles con datos de SAP S/4HANA en Musashi: bajó a 1 hora por semana.</span><b>Análisis de datos y BI →</b>',
 pn2:'<q>El archivo del ERP llega con errores y nadie sabe en qué fila.</q><span>Un robot con 86 reglas de calidad encontró 90 de 90 errores plantados en 15 segundos.</span><b>IA aplicada →</b>',
 pn3:'<q>¿Qué método de pronóstico usar en cada uno de miles de ítems?</q><span>Un lakehouse en dbt y Databricks clasifica las 30.490 series de Walmart antes de pronosticar.</span><b>supply-chain-lakehouse →</b>',
 pn4:'<q>Una mejora en el proceso estaba aumentando el consumo.</q><span>La planilla de consumo de electrodos en Benteler mostró el efecto contrario y permitió atacar la causa.</span><b>La mejora que empeoraba →</b>',
 certs3:'<h3>Certificación SAP</h3><div class="cb sap"><div class="ch"><i>SAP · certificación oficial</i><span class="sp">100% de aciertos</span></div><b>SAP Certified – SAP Integrated Business Planning</b><p>La herramienta que uso en EY en la planificación de demanda y suministro, ahora con certificación oficial de SAP.</p><span>Examen práctico C_IBP_2608 · 10/12/2026</span></div><a class="cl" href="https://www.linkedin.com/in/gabriel-cunha-xp/details/certifications/">Ver en LinkedIn ↗</a>',
 title:'Gabriel Cunha · Datos y sistemas para supply chain',
 bar:'Busco oportunidades en <b>datos, cadena de suministro y planificación</b>, en remoto o en Recife.<a href="#contato">Contactar →</a>',
 n1:'Cómo trabajo',n2:'Proyectos',n3:'Trayectoria',n4:'Herramientas',cv:'CV (EN)',cv2:'CV (EN)',cv3:'CV (EN) →',
 n5:'IA aplicada',n6:'Historias',
 st6:'<h2>IA aplicada</h2><p>Dos piezas de Supply OPME: un asistente que responde con los datos del cliente sin poder modificarlos, y un robot que frena el dato malo antes de que se convierta en decisión.</p>',
 iaf:'<div class="fs"><i>1</i><div><b>Una pregunta en portugués</b>"¿Qué lotes vencen en los próximos 90 días?"</div></div><div class="ar"></div><div class="fs"><i>2</i><div><b>Función en el servidor</b>Verifica el inicio de sesión y la cuota. La clave de la IA nunca llega al navegador.</div></div><div class="ar"></div><div class="fs"><i>3</i><div><b>Claude elige las consultas</b>Entre 10 consultas listas, todas de solo lectura.</div></div><div class="ar"></div><div class="fs"><i>4</i><div><b>Postgres con RLS</b>Cada consulta corre con el usuario de quien preguntó: nadie ve datos de otra empresa.</div></div><div class="ar"></div><div class="fs"><i>5</i><div><b>Respuesta con fuente</b>"Consultó: vencimientos · posición por producto", para verificar.</div></div>',
 iah:'asistente de supply-opme <span class="pill">En línea</span>',
 iad:'Responde sobre stock, lotes, vencimientos, consignación y facturas consultando la base de datos <em>con los permisos de quien pregunta</em>. No registra, no corrige y no borra nada: cuando le piden una acción, explica en qué pantalla hacerla.',
 iakp:'<div><b>10</b><span>consultas listas, todas de solo lectura</span></div><div><b>&lt; US$ 0,01</b><span>por pregunta típica, con Claude Haiku</span></div><div><b>US$ 5</b><span>tope mensual por empresa, ajustable</span></div><div><b>40</b><span>preguntas por persona por día</span></div>',
 iaa:'<button class="b sm g" type="button" data-open="so">Ver Supply OPME</button><a class="b sm" href="https://www.supplyopme.com.br">Abrir sitio ↗</a>',
 roh:'robot-de-datos <span class="pill">Funcionando</span> <span class="pill pv">Privado</span>',
 rod:'Antes de que el archivo del ERP del cliente entre al sistema, el robot revisa cada fila: <em>estructura, fechas, duplicados, cálculos y estadística</em>, como un valor fuera del patrón del ítem o un cambio entre una carga y otra. No toca el archivo original: sube lo que pasó y le devuelve al cliente la lista de lo que debe corregir en el origen.',
 rokp:'<div><b>86</b><span>reglas en 12 familias</span></div><div><b>90/90</b><span>errores plantados encontrados en 15 s</span></div><div><b>234</b><span>pruebas automatizadas</span></div><div><b>0</b><span>cambios en el archivo original</span></div>',
 roa:'<button class="b sm g" type="button" data-open="robo">Ver pantallas</button>',
 st7:'<h2>Historias con datos</h2><p>Lo que dice cada panel, para quien tiene cinco minutos: los gráficos, la conclusión y las salvedades.</p>',
 hb1:'+3,1 pp', hn1:'atención media por SKU',ht1:'Un test A/B de dos políticas de reposición',hk1:'Supply chain · Test A/B',
 hd1:'Comparé mínimo-máximo y Croston-SBA en 600 SKU simulados. La tasa media de atención por SKU subió 3,1 puntos porcentuales con un 69 % más de pedidos. Antes de cambiar la política, calcularía el coste por pedido.',
 ha1:'<a class="b sm g" href="stories/replenishment-ab.es.html" data-story="replenishment-ab">Leer</a><a class="b sm" href="https://github.com/gorc-supply/ab-test-replenishment">Código</a>',
 ht2:'Los puertos de Brasil batieron un récord. Suape creció en valor, no en peso.',hk2:'Puertos · Power BI',hd2:'1.403,8 millones de toneladas en 2025, y por qué el buque espera 4,3 h en Suape frente a 26,4 h en sus vecinos.',
 ha2:'<a class="b sm g" href="stories/ports.es.html" data-story="ports">Leer</a><button class="b sm" type="button" data-open="rpp">Ver panel</button>',
 ht3:'Cuánto paga el sector público brasileño por implantes',hk3:'Salud · Compras públicas',hd3:'El mismo código de catálogo con precios 13 veces distintos, marcapasos 100% importados y una tabla SUS que perdió 47% en términos reales.',
 ha3:'<a class="b sm g" href="stories/opme-prices.es.html" data-story="opme-prices">Leer</a><button class="b sm" type="button" data-open="rx">Ver panel</button>',
 h1:'Datos para planificar la demanda y decidir qué comprar.',
 from:`<span class="fr"><b>Gabriel Cunha</b><span class="fl">hoy en</span>${EY}</span><span class="fr"><span class="fl">antes</span>${MU}${BE}${HU}</span>`,
 lead:'Trabajo en planificación de demanda con SAP IBP. Pasé por almacén, compras y control de gestión. Uso SQL, Python y Power BI para detectar faltantes, decidir cuándo reponer e identificar de qué proveedores depende la operación.',
 seeproj:'Ver proyectos',
 stat:'<span><b>4</b> sistemas en línea</span><span><b>6</b> fuentes de datos abiertos</span><span><b>3+</b> años en supply chain</span><span><b>880h+</b> de formación en datos</span><span><b>SAP IBP</b> certificado</span>',
 st1:'<h2>Cómo trabajo</h2><p>El camino es siempre el mismo, del ERP a la decisión.</p>',
 r1:'<code>/extraer</code><p>Saco los datos de SAP, de hojas de cálculo y de APIs públicas, sin copiar y pegar a mano.</p><span>VBA · SAP GUI Scripting · Python</span>',
 r2:'<code>/validar</code><p>Nada entra al modelo sin pasar por reglas de calidad, y cada error vuelve con la fila y el motivo.</p><span>pandera · pytest · SQL</span>',
 r3:'<code>/modelar</code><p>Lo transformo en tablas que responden preguntas: rotación, cobertura, precio, pronóstico.</p><span>DuckDB · Polars · DAX</span>',
 r4:'<code>/entregar</code><p>Un panel, una aplicación o una hoja lista, con el cálculo abierto para quien quiera revisarlo.</p><span>Power BI · Streamlit · React</span>',
 st2:'<h2>Proyectos</h2><p>Cuatro sistemas en línea, un lakehouse con dbt y Databricks, un panel de Power BI y una serie de cuatro proyectos en Azure, agrupados por tema.</p>',
 soh:'supply-opme <span class="pill">En línea</span> <span class="pill pv">Producto propio</span>',
 sod:'El departamento de supply chain de una distribuidora de OPME (implantes ortopédicos y médicos), como servicio: <em>pronóstico, compras, trazabilidad por lote</em>, proveedores, finanzas y S&amp;OP, funcionando junto al ERP.',
 sokp:'<div><b>15</b><span>páginas en el sistema del cliente</span></div><div><b>474/474</b><span>pronósticos iguales al motor de verificación</span></div><div><b>31s→0,5s</b><span>indicadores del panel, antes y después</span></div><div><b>1.797</b><span>pruebas de base de datos y navegador</span></div>',
 soa:'<button class="b sm g" type="button" data-open="so">Ver detalles</button><a class="b sm" href="https://www.supplyopme.com.br">Abrir sitio ↗</a>',
 rxh:'raio-x-opme <span class="pill">En línea</span>',
 rxd:'<em>¿Paga un estado más por el mismo implante?</em> Agrupé compras públicas por código CATMAT y evalué la solidez de las diferencias. Ninguna comparación entre estados superó todos los criterios. Aprendí a revisar la especificación antes de señalar un sobreprecio.',
 rxa:'<button class="b sm g" type="button" data-open="rx">Ver detalles</button><a class="b sm" href="https://github.com/gorc-supply/raio-x-opme">Ver código</a><a class="b sm" href="https://raio-x-opme.streamlit.app">Abrir ↗</a>',
 kith:'kit-estoque-mrp <span class="pill">En línea</span>',
 kitd:'<em>¿Cuándo reponer un artículo con ventas irregulares?</em> La aplicación compara la media móvil y Croston-SBA con el historial de la hoja y sugiere compras. Aprendí a mostrar el cálculo para que el comprador pueda verificar la propuesta.',
 kita:'<button class="b sm g" type="button" data-open="kit">Ver detalles</button><a class="b sm" href="https://github.com/gorc-supply/kit-estoque-mrp">Ver código</a><a class="b sm" href="https://gorc-supply.github.io/kit-estoque-mrp/?demo=industria">Abrir ↗</a>',
 sgm:'<img src="img/sg-erp-x-grafo-en-t.webp" alt="Gráfico de SupplyGraph OPME que compara, por país, la parte de los ingresos que no existe sin ese país en la vista del ERP (solo tier 1) y en la vista del grafo (red completa): China tiene 0,4% en una y 43,6% en la otra." width="1280" height="720">',
 sgh:'supplygraph-opme <span class="pill">En línea</span>',
 sgd:'<em>¿Dos proveedores garantizan una alternativa?</em> Rastreé componentes en una red sintética de implantes con Neo4j. Encontré proveedores con un origen común. Aprendí a revisar toda la cadena antes de contar con una segunda opción.',
 sgkp:'<div><b>0,4% → 43,6%</b><span>de los ingresos no existe sin China: vista del ERP × vista del grafo</span></div><div><b>66 de 224</b><span>componentes con 2+ proveedores que, en la práctica, tienen fuente única (29%)</span></div><div style="grid-column:1/-1"><b>10 de 10</b><span>mayores riesgos de ingresos son proveedores tier-2/3; el primer tier-1 es el 74.º</span></div>',
 sga:'<a class="b sm g" href="https://supplygraph-opme.streamlit.app/?lang=en">Abrir demo ↗</a><a class="b sm" href="https://github.com/gorc-supply/supplygraph-opme">Código</a><a class="b sm" href="https://github.com/gorc-supply/supplygraph-opme/releases/download/v1.0-demo/supplygraph-demo-en-1080p.mp4">Video</a>',
 sclalt:'Página del panel de Power BI con la matriz ABC-XYZ, las clases de intermitencia de Syntetos-Boylan y la dispersión ADI × CV² de las series del M5',
 sclh:'supply-chain-lakehouse <span class="pill pv">Concluido</span>',
 scld:'<em>¿Cómo prever la demanda de un artículo que pasa días sin venderse?</em> Crucé las clases ABC-XYZ con los intervalos entre ventas de Walmart (M5) en dbt y Databricks. Hasta los artículos de mayor valor tenían demanda intermitente. Por eso reviso la frecuencia de venta antes de elegir un modelo.',
 sclkp:'<div><b>72,7%</b><span>de las series son intermitentes a nivel diario</span></div><div><b>49,5%</b><span>del valor de los ítems A está en esas series intermitentes</span></div><div><b>99</b><span>pruebas de dbt en cada build</span></div><div><b>PBIP</b><span>panel de Power BI generado por código</span></div>',
 sclt:'<span class="chip">SQL</span><span class="chip">dbt</span><span class="chip">Databricks</span><span class="chip">Delta Lake</span><span class="chip">Unity Catalog</span><span class="chip">Power BI</span><span class="chip">DAX</span><span class="chip">GitHub Actions</span>',
 scla:'<button class="b sm g" type="button" data-open="scl">Ver detalles</button><a class="b sm" href="https://github.com/gorc-supply/supply-chain-lakehouse">GitHub</a><a class="b sm" href="https://gorc-supply.github.io/supply-chain-lakehouse/">Docs de dbt</a><a class="b sm" href="https://github.com/gorc-supply/supply-chain-lakehouse/blob/main/powerbi/export/supply-chain-lakehouse.pdf">PDF</a>',
 rpph:'raio-x-portuario <span class="pill pv">Concluido</span>',
 rppd:'<em>¿Suape movió más contenedores?</em> Verifiqué los totales de ANTAQ en DuckDB y comparé toneladas y tráfico de contenedores en Power BI. El tráfico pasó de 519 mil TEU en 2021 a 698 mil en 2025. Aprendí a distinguir el peso de la composición de la carga.',
 rppkp:'<div><b>1.403,8 Mt</b><span>movidas por los puertos brasileños en 2025</span></div><div><b>≤ 1,16%</b><span>de diferencia con el total oficial de ANTAQ</span></div><div><b>5</b><span>páginas, de Brasil al muelle de Suape</span></div><div><b>PBIP</b><span>informe generado por código y probado</span></div>',
 rppt:'<span class="chip">Power BI</span><span class="chip">DAX</span><span class="chip">Python</span><span class="chip">DuckDB</span><span class="chip">Datos abiertos</span>',
 rppa:'<button class="b sm g" type="button" data-open="rpp">Ver detalles</button><a class="b sm" href="https://github.com/gorc-supply/raio-x-portuario">GitHub</a><a class="b sm" href="https://github.com/gorc-supply/raio-x-portuario/blob/main/docs/RaioXPortuario.pdf">PDF</a>',
 st3:'<h2>Otros proyectos</h2><p>Algunos funcionan con datos internos de empresa, otros todavía están en construcción.</p>',
 t1:'<b>SAP → Power BI</b><b>9 módulos VBA</b>',
 t2:'<b>Portal del DA</b><b>Login solo @upe.br</b>',
 t3:'<b>ETS × Prophet</b><b>× LightGBM</b>',
 t4:'<b>Peleja de</b><b>Severina</b>',
 t5:'<b>Apuntes</b><b>generados por código</b>',
 t6:'<b>La mejora</b><b>que empeoraba</b>',
 v1:'<h3>Pipeline de BI de almacén y compras en Musashi, <em>de SAP a Power BI</em></h3><p>Un orquestador VBA que ejecuta MB51, MB52, ME2M, ME5A, ME2L y ME1P en SAP, trata los datos en Power Query y alimenta paneles con DAX. Tiene una guía técnica de 49 páginas.</p><span class="pill pv">En uso en la empresa</span>',
 v2:'<h3>Sistema de gestión del centro de estudiantes de Administración con <em>acceso por área</em></h3><p>Cada área ve solo lo suyo, la directiva ve todo y el calendario académico se lee del archivo oficial. Supabase, Postgres y Cloudflare.</p><span class="pill w8">En implantación</span>',
 v3:'<h3>¿El modelo más sofisticado gana de verdad? <em>Laboratorio de pronóstico</em> con el M5 de Walmart</h3><p>Comparación abierta medida por WMAPE, sesgo y FVA, en Python y Streamlit.</p><span class="pill w8">En construcción</span>',
 v4:'<h3>Juego 2D en pixel art en un infierno que es <em>el sertón nordestino al revés</em></h3><p>Acción y aventura al estilo de A Link to the Past, hecho en Godot. Es donde practico máquinas de estados y la organización de un proyecto grande.</p><span class="pill w8">En desarrollo</span>',
 v5:'<h3>Apuntes de la monitoría armados con <em>pipelines en Python</em></h3><p>PEPS, UEPS, costo promedio, lote económico y fichas kardex, con ReportLab, WeasyPrint y Playwright.</p><span class="pill pv">Concluido</span>',
 v6:'<h3>Cómo una hoja de cálculo mostró que una mejora <em>aumentaba el consumo</em> de electrodos</h3><p>En el controlling de Benteler, los datos mostraron el efecto contrario al esperado y el problema se corrigió en el origen.</p><span class="pill pv">Caso real</span>',
 t7:'<b>Neo4j</b><b>Música en grafo</b>',
 v7:'<h3>Recomendación de música en grafo, con <em>el score de cada sugerencia explicado</em></h3><p>¿Cómo explicar una sugerencia musical? Modelé oyentes, canciones e interacciones sintéticas en Neo4j. La consulta en Cypher muestra cuánto aporta cada señal. Aprendí a mostrar los pesos elegidos a mano porque pueden cambiar el orden de las canciones. <a href="https://github.com/gorc-supply/neo4j-music-recommendation">Ver en GitHub ↗</a></p><span class="pill pv">Concluido</span>',
 st4:'<h2>Trayectoria</h2><p>Cada lugar me dejó una parte de la cadena: pedidos, compras, costos, inventario y planificación.</p>',
 b1:'<h3>EY <small>Trainee de Supply &amp; Operations</small><span>ago/2026 – hoy</span></h3><p>Consultoría en Supply Chain &amp; Operations con <em>SAP IBP</em>, en las rutinas de planificación de demanda y suministro.</p>',
 b2:'<h3>Musashi do Brasil <small>Pasante de Suministros</small><span>2025 – 2026</span></h3><p>Participé en la implantación del <em>MRP de inventarios en SAP S/4HANA</em>, con más precisión y menos materiales en cero, y bajé el informe semanal de suministros de 4 horas a 1.</p>',
 b3:'<h3>Benteler Sistemas Automotivos <small>Pasante de Controlling</small><span>2024 – 2025</span></h3><p>Forecast, presupuesto y margen bruto, automatización de la consolidación de ventas y el análisis que desmontó una falsa mejora en el consumo de electrodos.</p>',
 b4:'<h3>Hospital Universitário Oswaldo Cruz <small>Pasante de Compras</small><span>2023 – 2024</span></h3><p>Cotizaciones y comparativos de proveedores de materiales hospitalarios, sopesando costo y calidad.</p>',
 b5:'<h3>Level Group <small>Pasante de Follow-up</small><span>2022 – 2023</span></h3><p>Seguimiento del ciclo de órdenes de compra y análisis de plazos y costos para encontrar cuellos de botella.</p>',
 st5:'<h2>Herramientas</h2><p>Todo lo que está aquí aparece en al menos un proyecto o rutina de trabajo.</p>',
 tg1:'datos',tg4:'erp y supply',ch1:'Excel y VBA',ch2:'SAP S/4HANA MM y MRP',ch3:'Stock de seguridad',
 certs:'<h3>Certificaciones Neo4j</h3><div class="cg"><div><i>Neo4j</i><b>Neo4j Certified Professional</b><p>Cypher, modelado de grafos, importación de datos e índices.</p><span>GraphAcademy · 2026</span></div><div><i>Neo4j</i><b>Neo4j Graph Data Science Certification</b><p>Algoritmos, proyecciones y flujos de análisis con la biblioteca GDS.</p><span>GraphAcademy · 2026</span></div><div><i>Neo4j</i><b>Neo4j &amp; Generative AI Certification</b><p>RAG, búsqueda vectorial y knowledge graphs con Neo4j.</p><span>GraphAcademy · 2026</span></div></div><a class="cl" href="https://www.linkedin.com/in/gabriel-cunha-xp/details/certifications/">Ver en LinkedIn ↗</a>',
 edu:'<div><b>Licenciatura en Administración</b><span>FCAP/UPE · 2023 – 2026</span></div><div><b>Tecnicatura superior en Logística</b><span>UFBRA · en curso</span></div><div><b>Técnico en Finanzas</b><span>Escola Politécnica Brasileira · 2024 – 2025</span></div><div><b>Técnico en Administración</b><span>ETE Prof. Lucilo Ávila · 2022 – 2023</span></div><div><b>Formación en datos, 880h+</b><span>Alura · SQL, BI, Power BI, Python, Airflow, Databricks</span></div><div><b>Idiomas</b><span>Portugués nativo · inglés y español intermedios</span></div>',
 ctah:'¿Hablamos?',ctap:'Busco vacantes de analista de datos, BI y desarrollo, preferentemente ligadas a supply chain.',
 close:'Cerrar',close2:'Cerrar',zoom:'Ampliar',
 zh1:'OPME y salud',
 zk1:'3 sistemas · IA aplicada · 1 historia',
 zd1:'Implantes ortopédicos y cardíacos, del proveedor de tier 3 al hospital: el supply chain de la distribuidora como servicio, el riesgo multi-tier en grafo y cuánto paga el sector público.',
 zc1:'<span class="chip">supplygraph-opme</span><span class="chip">supply-opme</span><span class="chip">raio-x-opme</span><span class="chip">asistente con IA</span><span class="chip">robot-de-datos</span>',
 zp1:'<h1>OPME y salud</h1><p>Sistemas para la cadena de implantes ortopédicos y cardíacos (OPME): de la compra y la trazabilidad por lote en la distribuidora al riesgo oculto en los proveedores de tier 2 y 3 y a los precios que paga el sector público.</p>',
 tt_opme:'OPME y salud · Gabriel Cunha',
 zh2:'Planificación e inventario',
 zk2:'1 sistema · 1 historia · 1 en construcción',
 zd2:'ABC-XYZ, stock de seguridad y MRP en el navegador, un test A/B de políticas de reposición y un laboratorio de pronóstico de demanda.',
 zc2:'<span class="chip">kit-estoque-mrp</span><span class="chip">test A/B de reposición</span><span class="chip">laboratorio de pronóstico</span>',
 zp2:'<h1>Planificación e inventario</h1><p>Planificación de materiales en la práctica: clasificar ítems, dimensionar el stock de seguridad, correr el MRP y medir qué política de reposición funciona mejor.</p>',
 tt_planejamento:'Planificación e inventario · Gabriel Cunha',
 zh3:'Análisis de datos y BI',
 zk3:'1 lakehouse · 1 panel · 1 historia · 2 casos de empresa',
 zd3:'Un lakehouse con dbt y Databricks que clasifica las 30.490 series de Walmart para elegir el método de pronóstico, el panel de Power BI de los puertos brasileños, el pipeline de BI desde SAP en Musashi y el análisis que mostró que una mejora aumentaba el consumo.',
 zc3:'<span class="chip">supply-chain-lakehouse</span><span class="chip">raio-x-portuario</span><span class="chip">SAP → Power BI</span><span class="chip">la mejora que empeoraba</span>',
 zp3:'<h1>Análisis de datos y BI</h1><p>Un lakehouse con dbt y Databricks, paneles de Power BI y análisis con datos abiertos y de empresa: de la elección del método de pronóstico a lo que mueven los puertos de Brasil y al informe de compras que sale directo de SAP.</p>',
 tt_dados:'Análisis de datos y BI · Gabriel Cunha',
 zh4:'Desarrollo y otros',
 zk4:'4 proyectos',
 zd4:'Fuera de supply chain: un sistema de gestión estudiantil con acceso por área, un juego 2D en Godot, un recomendador de música en grafo y apuntes generados por código.',
 zc4:'<span class="chip">Portal del DA</span><span class="chip">Peleja de Severina</span><span class="chip">Neo4j</span><span class="chip">apuntes por código</span>',
 zp4:'<h1>Desarrollo y otros</h1><p>Proyectos fuera de supply chain, donde practico desarrollo web, juegos, bases de datos en grafo y automatización de documentos.</p>',
 tt_outros:'Desarrollo y otros · Gabriel Cunha',
 zv:'Ver proyectos →',
 zb:'← Todos los temas',
 zs1:'Historia con datos',
 zs2:'Otros trabajos',
 zh5:'Ingeniería de datos en Azure',
 zk5:'4 proyectos · bootcamp DIO + Microsoft',
 zd5:'Del ERP del almacén al data lake: costos bajo control, ingesta desde una base de datos local, notebooks en Databricks con IA y CI/CD en Azure DevOps.',
 zc5:'<span class="chip">Data Factory</span><span class="chip">Databricks</span><span class="chip">Azure DevOps</span><span class="chip">infraestructura como código</span>',
 zp5:'<h1>Ingeniería de datos en Azure</h1><p>Cuatro proyectos del bootcamp Microsoft AI for Tech – Azure Databricks (DIO, patrocinado por Microsoft), todos sobre el mismo ERP ficticio de almacén. La serie crece por capas: primero el control de costos, luego la ingesta de una base de datos local al data lake, después notebooks con IA y CI/CD y, al final, el versionado de Data Factory en Azure DevOps. Todo se creó como código y se eliminó al final de cada desafío, con unos pocos reales de crédito de prueba en toda la serie.</p>',
 tt_azure:'Ingeniería de datos en Azure · Gabriel Cunha',
 zs3:'Certificaciones',
 a1h:'01 · Data Factory con gobierno de costos <span class="pill pv">Concluido</span>',
 a1d:'<em>¿Cómo controlar el gasto desde la primera ejecución?</em> Configuré presupuestos, alertas y un panel para el pipeline de prueba en Azure Data Factory. Con plantillas ARM y scripts de limpieza pude repetir el laboratorio y eliminar los recursos el mismo día. Aprendí a planificar el cierre desde el inicio.',
 a1a:'<button class="b sm g" type="button" data-open="az1">Ver pantallas</button><a class="b sm" href="https://github.com/gorc-supply/dio-azure-databricks-01-adf-custos">GitHub</a>',
 a2h:'02 · Del ERP local al data lake <span class="pill pv">Concluido</span>',
 a2d:'<em>¿Llegó todo el inventario al data lake?</em> Copié 11.385 filas de un ERP ficticio en SQL Server local a Azure mediante Integration Runtime. Una tabla de control guio las cargas y registré los recuentos por lote. Aprendí a verificar el destino antes de dar por terminada la copia.',
 a2a:'<button class="b sm g" type="button" data-open="az2">Ver pantallas</button><a class="b sm" href="https://github.com/gorc-supply/dio-azure-databricks-02-adf-redundancia">GitHub</a>',
 a3h:'03 · Notebooks con IA y CI/CD en Databricks <span class="pill pv">Concluido</span>',
 a3d:'<em>¿Qué pedidos están atrasados?</em> Convertí los archivos de compras del ERP simulado en tablas Delta en Databricks. Calculé plazos por proveedor e identifiqué retrasos. Al separar las reglas de los notebooks pude probar los cálculos con pytest en Azure DevOps sin iniciar un clúster.',
 a3a:'<button class="b sm g" type="button" data-open="az3">Ver pantallas</button><a class="b sm" href="https://github.com/gorc-supply/dio-azure-databricks-03-notebooks-devops">GitHub</a>',
 a4h:'04 · Data Factory versionado en Azure DevOps <span class="pill pv">Concluido</span>',
 a4d:'<em>¿Cómo revisar un cambio antes de publicarlo?</em> Importé los pipelines de un Data Factory de laboratorio a Azure Repos. Pasé a revisar cambios mediante pull requests y a publicar la plantilla ARM validada en otra instancia. Aprendí a vincular cada publicación con el código revisado.',
 a4a:'<button class="b sm g" type="button" data-open="az4">Ver pantallas</button><a class="b sm" href="https://github.com/gorc-supply/dio-azure-databricks-04-adf-devops">GitHub</a>',
 certs2:'<h3>Certificaciones Microsoft Azure · DIO</h3><div class="cb"><div class="ch"><i>DIO · bootcamp</i><span class="sp">sponsored by Microsoft</span></div><b>Microsoft AI for Tech – Azure Databricks</b><p>Habilidades certificadas: Azure, Azure Databricks, Microsoft Fabric y Azure Data Factory. Los cuatro desafíos prácticos están publicados en GitHub.</p><span>Bootcamp · 30/11/2026 · 30 h · código HLQXPLON</span></div><div class="cg c4"><div><a class="ci" href="https://www.dio.me/certificate/ITMLLSAL"><img src="img/dio-fundamentos-azure.webp" alt="Certificado DIO del módulo Fundamentos do Azure, 7 horas, 29/11/2026" loading="lazy"></a><i>DIO · módulo</i><b>Fundamentos do Azure</b><p>Fundamentos de Azure</p><span>29/11/2026 · 7 h · <a href="https://www.dio.me/certificate/ITMLLSAL">ITMLLSAL ↗</a></span></div><div><a class="ci" href="https://www.dio.me/certificate/C1GSUM7J"><img src="img/dio-recursos-azure.webp" alt="Certificado DIO del módulo Explorando os Recursos do Azure, 8 horas, 30/11/2026" loading="lazy"></a><i>DIO · módulo</i><b>Explorando os Recursos do Azure</b><p>Explorando los recursos de Azure</p><span>30/11/2026 · 8 h · <a href="https://www.dio.me/certificate/C1GSUM7J">C1GSUM7J ↗</a></span></div><div><a class="ci" href="https://www.dio.me/certificate/JVCTF0BL"><img src="img/dio-databricks.webp" alt="Certificado DIO del módulo Dominando o Databricks, 6 horas, 30/11/2026" loading="lazy"></a><i>DIO · módulo</i><b>Dominando o Databricks</b><p>Dominando Databricks</p><span>30/11/2026 · 6 h · <a href="https://www.dio.me/certificate/JVCTF0BL">JVCTF0BL ↗</a></span></div><div><a class="ci" href="https://www.dio.me/certificate/JJXASKBJ"><img src="img/dio-fabric-devops.webp" alt="Certificado DIO del módulo Implementação de Fabric e DevOps, 7 horas, 30/11/2026" loading="lazy"></a><i>DIO · módulo</i><b>Implementação de Fabric e DevOps</b><p>Implementación de Fabric y DevOps. Fabric fue contenido del curso; no se usó en los proyectos.</p><span>30/11/2026 · 7 h · <a href="https://www.dio.me/certificate/JJXASKBJ">JJXASKBJ ↗</a></span></div></div>'
}};
const U={pt:{copy:'Copiar e-mail',copied:'E-mail copiado',video:'Vídeo',group:'Idioma'},en:{copy:'Copy email',copied:'Email copied',video:'Video',group:'Language'},es:{copy:'Copiar e-mail',copied:'E-mail copiado',video:'Video',group:'Idioma'}};
const P={
 so:{n:'supply-opme',
  q:['O departamento de supply chain de uma distribuidora de OPME, como serviço, rodando ao lado do ERP que ela já usa.','The supply chain department of an OPME distributor, as a service, running alongside the ERP it already uses.','El departamento de supply chain de una distribuidora de OPME, como servicio, funcionando junto al ERP que ya usa.'],
  v:['video/supply-opme-tour.mp4','img/so-painel-t.webp',['Tour pelas telas com a empresa fictícia de demonstração.','Screen tour using the fictional demo company.','Recorrido por las pantallas con la empresa ficticia de demostración.']],
  m:[['so-painel',['Painel de gestão: cobertura, giro, validade, rastreabilidade e a fila de ações do dia.','Management dashboard: coverage, turnover, expiry, traceability and the day\'s action queue.','Panel de gestión: cobertura, rotación, vencimiento, trazabilidad y la cola de acciones del día.']],
     ['so-planejamento',['Planejamento: erro e viés da previsão, riscos de ruptura e sugestão de compra com a conta aberta.','Planning: forecast error and bias, stockout risks and purchase suggestions with the math open.','Planificación: error y sesgo del pronóstico, riesgos de quiebre de stock y sugerencia de compra con el cálculo abierto.']],
     ['so-fornecedores',['Scorecard de fornecedores: OTIF, prazo real, preço, documentos e ocorrências.','Supplier scorecard: OTIF, actual lead time, price, documents and incidents.','Scorecard de proveedores: OTIF, plazo real, precio, documentos e incidencias.']]],
  li:[['Sistema web completo: painel, planejamento de demanda, compras com aprovação por alçada, fornecedores, consignação em hospitais, notas por XML, planilha ou DANFE, <b>rastreabilidade por lote e registro Anvisa</b> com quarentena e recall, almoxarifado em 3D, financeiro e S&amp;OP.','Previsão por média móvel, SES, Croston-SBA e TSB, escolhida pelo menor erro recente e com backtest. Conferi o motor contra um segundo, escrito à parte em Python: <b>474 previsões idênticas</b>.','Multiempresa com isolamento no próprio banco (RLS no Postgres): cada empresa vê só os seus dados e cada usuário só as áreas liberadas.','Otimizei as consultas e os indicadores do painel caíram de <b>31 s para 0,5 s</b>, medidos com a segurança por linha ligada, numa base de teste com 3.000 produtos e 9.000 lotes.','<b>1.029 verificações no banco e 768 testes no navegador</b> (Playwright e acessibilidade com axe-core) a cada push, mais trava contra dado de paciente e assistente de IA que só lê.'],
      ['A full web system: dashboard, demand planning, purchasing with approval limits, suppliers, hospital consignment, invoices from XML, spreadsheet or DANFE PDF, <b>lot and ANVISA registration traceability</b> with quarantine and recall, 3D warehouse, finance and S&amp;OP.','Forecasting by moving average, SES, Croston-SBA and TSB, picked by the lowest recent error and backtested. I checked the engine against a second one written separately in Python: <b>474 identical forecasts</b>.','Multi-company, with isolation enforced in the database itself (Postgres RLS): each company sees only its own data and each user only the areas they were given.','I optimized the queries and the dashboard KPIs dropped from <b>31 s to 0.5 s</b>, measured with row-level security on, on a test base with 3,000 products and 9,000 lots.','<b>1,029 database checks and 768 browser tests</b> (Playwright plus axe-core accessibility) on every push, plus a guard against patient data and a read-only AI assistant.'],
      ['Sistema web completo: panel, planificación de la demanda, compras con aprobación por niveles, proveedores, consignación en hospitales, facturas por XML, hoja de cálculo o DANFE, <b>trazabilidad por lote y registro ANVISA</b> con cuarentena y recall, almacén en 3D, finanzas y S&amp;OP.','Pronóstico por media móvil, SES, Croston-SBA y TSB, elegido por el menor error reciente y con backtest. Verifiqué el motor contra un segundo, escrito aparte en Python: <b>474 pronósticos idénticos</b>.','Multiempresa con aislamiento en la propia base de datos (RLS en Postgres): cada empresa ve solo sus datos y cada usuario solo las áreas habilitadas.','Optimicé las consultas y los indicadores del panel bajaron de <b>31 s a 0,5 s</b>, medidos con la seguridad por fila activada, en una base de prueba con 3.000 productos y 9.000 lotes.','<b>1.029 verificaciones en la base de datos y 768 pruebas en el navegador</b> (Playwright y accesibilidad con axe-core) en cada push, además de un bloqueo contra datos de pacientes y un asistente de IA que solo lee.']],
  c:['PostgreSQL','Supabase','JavaScript','three.js','Deno',['API da Anthropic','Anthropic API','API de Anthropic'],'Playwright','Cloudflare Pages','GitHub Actions'],
  a:[[['Abrir site ↗','Open site ↗','Abrir sitio ↗'],'https://www.supplyopme.com.br',1]],
  note:['Código privado, por ser um produto comercial. O site tem um vídeo de 4 minutos mostrando o sistema.','Private code, since it\'s a commercial product. The site has a 4-minute video walking through the system.','Código privado, por ser un producto comercial. El sitio tiene un video de 4 minutos que muestra el sistema.']},
 rx:{n:'raio-x-opme',
  q:['Quanto o setor público paga por stents, próteses e implantes, e quanto disso depende de importação?','How much does the Brazilian public sector pay for stents, prostheses and implants, and how much of it depends on imports?','¿Cuánto paga el sector público brasileño por stents, prótesis e implantes, y cuánto de eso depende de importaciones?'],
  v:['video/raio-x-opme-tour.mp4','img/rx-inicio-t.webp',['Tour pelas telas: início, preços por UF, explorar item e importação.','Screen tour: home, prices by state, item explorer and imports.','Recorrido: inicio, precios por estado, explorar ítem e importación.']],
  m:[['rx-inicio',['Página inicial com indicadores e achados de robustez forte.','Home page with indicators and strong-robustness findings.','Página de inicio con indicadores y hallazgos de robustez fuerte.']],
     ['rx-precos-uf',['Mapa e distribuição de preços por UF.','Map and price distribution by state.','Mapa y distribución de precios por estado.']],
     ['rx-explorar',['Explorar item: distribuição, série em R$ constantes, fornecedores e compras.','Item explorer: distribution, series in constant BRL, suppliers and purchases.','Explorar ítem: distribución, serie en reales constantes, proveedores y compras.']],
     ['rx-importacao',['Importação: série, balança comercial, países de origem e registros ANVISA.','Imports: time series, trade balance, countries of origin and ANVISA registrations.','Importación: serie, balanza comercial, países de origen y registros ANVISA.']],
     ['rx-tabela-sus',['Preço pago dividido pelo valor da Tabela SUS (SIGTAP).','Price paid divided by the SUS reference table value (SIGTAP).','Precio pagado dividido por el valor de la tabla SUS (SIGTAP).']],
     ['rx-celular-escuro',['Versão de celular no modo escuro.','Mobile version in dark mode.','Versión móvil en modo oscuro.'],1]],
  li:[['Pipeline que cruza <b>6 fontes abertas</b> (Compras.gov.br, ComexStat, Banco Central, IBGE, ANVISA e SIGTAP) em camadas raw, bronze, silver e gold.','<b>783 compras</b> de 25 itens em 25 UFs, de nov/2024 a out/2026, corrigidas pelo IPCA.','Comparação entre estados só com o mesmo código CATMAT, amostra mínima e intervalo de confiança por bootstrap. Nenhuma diferença passou em todas as regras, e eu publiquei isso como achado.','Validação com pandera que derruba o pipeline se o schema quebrar, modo offline e atualização mensal automática.','Um dos achados: <b>os 51 registros vigentes de marca-passo</b> na ANVISA têm só fabricante estrangeiro.'],
      ['A pipeline that combines <b>6 open data sources</b> (Compras.gov.br, ComexStat, Central Bank of Brazil, IBGE, ANVISA and SIGTAP) in raw, bronze, silver and gold layers.','<b>783 purchases</b> of 25 items across 25 states, Nov 2024 to Oct 2026, adjusted for inflation (IPCA).','State comparisons only with the same CATMAT code, a minimum sample and bootstrap confidence intervals. No gap passed every rule, and I published that as a finding.','pandera validation that stops the pipeline if the schema breaks, offline mode and an automatic monthly refresh.','One finding: <b>all 51 active pacemaker registrations</b> at ANVISA list only foreign manufacturers.'],
      ['Pipeline que cruza <b>6 fuentes abiertas</b> (Compras.gov.br, ComexStat, Banco Central de Brasil, IBGE, ANVISA y SIGTAP) en capas raw, bronze, silver y gold.','<b>783 compras</b> de 25 ítems en 25 estados, de nov/2024 a oct/2026, ajustadas por la inflación (IPCA).','Comparación entre estados solo con el mismo código CATMAT, muestra mínima e intervalo de confianza por bootstrap. Ninguna diferencia pasó todas las reglas, y lo publiqué como hallazgo.','Validación con pandera que detiene el pipeline si el esquema se rompe, modo offline y actualización mensual automática.','Un hallazgo: <b>los 51 registros vigentes de marcapasos</b> en ANVISA tienen solo fabricantes extranjeros.']],
  c:['Python 3.12','Polars','DuckDB','pandera','Streamlit','pytest','GitHub Actions'],
  a:[[['Abrir o painel ↗','Open dashboard ↗','Abrir el panel ↗'],'https://raio-x-opme.streamlit.app',1],[['Ver código','View code','Ver código'],'https://github.com/gorc-supply/raio-x-opme']]},
 scl:{n:'supply-chain-lakehouse',
  q:['Que método de previsão cada item merece? Classifiquei as 30.490 séries item × loja do M5 (Walmart) por valor (ABC), previsibilidade (XYZ) e padrão de demanda (Syntetos-Boylan).','Which forecasting method does each item need? I classified the 30,490 item-store series in M5 (Walmart) by value (ABC), predictability (XYZ) and demand pattern (Syntetos-Boylan).','¿Qué método de pronóstico necesita cada ítem? Clasifiqué las 30.490 series ítem × tienda del M5 (Walmart) por valor (ABC), previsibilidad (XYZ) y patrón de demanda (Syntetos-Boylan).'],
  v:['video/supply-chain-lakehouse-tour.webm','img/scl-pbi-visao-executiva-t.webp',['Tour de 80 s pelas três páginas do painel, com as dicas de ferramenta e um filtro por categoria.','An 80-second tour of the three report pages, with tooltips and a category filter.','Recorrido de 80 s por las tres páginas del panel, con los tooltips y un filtro por categoría.']],
  m:[['scl-pbi-visao-executiva',['Visão executiva: demanda semanal por categoria e loja, e o peso de cada dia da semana.','Executive view: weekly demand by category and store, and how much each weekday weighs.','Visión ejecutiva: demanda semanal por categoría y tienda, y el peso de cada día de la semana.']],
     ['scl-pbi-abc-xyz',['ABC-XYZ e intermitência: a matriz, as classes de Syntetos-Boylan no grão diário e semanal e o que isso muda no método de forecast.','ABC-XYZ and intermittency: the matrix, the Syntetos-Boylan classes at daily and weekly grain, and what that changes in the forecasting method.','ABC-XYZ e intermitencia: la matriz, las clases de Syntetos-Boylan a nivel diario y semanal y lo que eso cambia en el método de pronóstico.']],
     ['scl-dbt-lineage',['Lineage do dbt: das tabelas raw no Unity Catalog aos marts, ao painel e ao Forecast Lab.','dbt lineage: from the raw tables in Unity Catalog to the marts, the report and the Forecast Lab.','Lineage de dbt: de las tablas raw en Unity Catalog a los marts, al panel y al Forecast Lab.'],1]],
  li:[['Lakehouse no <b>Databricks Free Edition</b>, a custo zero: os CSVs do M5 num volume do Unity Catalog, tabelas Delta e um SQL warehouse 2X-Small.','Modelagem com <b>dbt</b> em staging, intermediate e marts: UNPIVOT do formato largo gerado por macro, fato incremental com merge e marts com window functions, QUALIFY e PIVOT.','No grão diário, <b>72,7%</b> das séries são intermitentes, e elas carregam <b>49,5%</b> do valor das séries A. Por semana, 52,4% viram regulares: planejar a reposição por semana torna boa parte da demanda previsível.','<b>99 testes</b> a cada build, com regras de negócio e um unit test, e a documentação de cada modelo e coluna publicada no GitHub Pages.','Power BI em <b>PBIP</b> gerado por código (TMDL + PBIR), com 23 medidas DAX documentadas, e 30 exercícios de SQL sobre as mesmas tabelas.'],
      ['A lakehouse on <b>Databricks Free Edition</b> at zero cost: the M5 CSVs in a Unity Catalog volume, Delta tables and a 2X-Small SQL warehouse.','Modeled with <b>dbt</b> across staging, intermediate and marts: a macro-generated UNPIVOT of the wide format, an incremental merge fact table, and marts built on window functions, QUALIFY and PIVOT.','At daily grain, <b>72.7%</b> of series are intermittent, and they carry <b>49.5%</b> of A-item value. At weekly grain, 52.4% become smooth: planning replenishment by week makes much of the demand forecastable.','<b>99 tests</b> on every build, including business rules and a unit test, with every model and column documented on GitHub Pages.','A Power BI report as <b>PBIP</b> generated as code (TMDL + PBIR), with 23 documented DAX measures, plus 30 SQL exercises on the same tables.'],
      ['Lakehouse en <b>Databricks Free Edition</b>, a costo cero: los CSV del M5 en un volumen de Unity Catalog, tablas Delta y un SQL warehouse 2X-Small.','Modelado con <b>dbt</b> en staging, intermediate y marts: UNPIVOT del formato ancho generado por macro, tabla de hechos incremental con merge y marts con window functions, QUALIFY y PIVOT.','A nivel diario, el <b>72,7%</b> de las series son intermitentes, y concentran el <b>49,5%</b> del valor de los ítems A. Por semana, el 52,4% pasan a ser regulares: planificar la reposición por semana vuelve previsible buena parte de la demanda.','<b>99 pruebas</b> en cada build, con reglas de negocio y un unit test, y la documentación de cada modelo y columna publicada en GitHub Pages.','Power BI en <b>PBIP</b> generado por código (TMDL + PBIR), con 23 medidas DAX documentadas, y 30 ejercicios de SQL sobre las mismas tablas.']],
  c:['SQL','dbt Core','Databricks','Delta Lake','Unity Catalog','Power BI','DAX','PBIP (TMDL + PBIR)','GitHub Actions'],
  a:[[['GitHub','GitHub','GitHub'],'https://github.com/gorc-supply/supply-chain-lakehouse',1],[['Docs do dbt ↗','dbt docs ↗','Docs de dbt ↗'],'https://gorc-supply.github.io/supply-chain-lakehouse/'],[['PDF','PDF','PDF'],'https://github.com/gorc-supply/supply-chain-lakehouse/blob/main/powerbi/export/supply-chain-lakehouse.pdf']],
  note:['O painel Power BI não tem link público: ele está em PDF e no vídeo acima. Dados do M5 (Walmart, Kaggle), uso não comercial.','The Power BI report has no public link: it is available as a PDF and in the video above. M5 data (Walmart, Kaggle), non-commercial use.','El panel de Power BI no tiene enlace público: está en PDF y en el video de arriba. Datos del M5 (Walmart, Kaggle), uso no comercial.']},
 rpp:{n:'raio-x-portuario',
  q:['Quanto os portos brasileiros movimentam, onde os navios esperam e como Suape se compara aos vizinhos do Nordeste?','How much do Brazilian ports handle, where do ships wait, and how does Suape compare with its Northeast neighbors?','¿Cuánto mueven los puertos brasileños, dónde esperan los buques y cómo se compara Suape con sus vecinos del Nordeste?'],
  v:['video/raio-x-portuario-tour.mp4','img/raio-x-portuario-t.webp',['Tour de 78 s pelas páginas, com o filtro do Nordeste e as dicas de ferramenta.','78-second tour of the pages, with the Northeast filter and the tooltips.','Recorrido de 78 s por las páginas, con el filtro del Nordeste y la información sobre herramientas.']],
  m:[['rpp-visao-geral',['Visão geral de 2025: cartões, linha mês a mês contra 2024, mapa com a malha do IBGE e as 10 maiores instalações.','2025 overview: cards, month-by-month line against 2024, a map on IBGE\'s boundaries and the 10 largest terminals.','Visión general de 2025: tarjetas, línea mes a mes frente a 2024, mapa con la malla del IBGE y las 10 mayores instalaciones.'],1],
     ['rpp-nordeste-suape',['Suape contra os portos públicos do Nordeste: espera, prancha, crescimento e ranking.','Suape against the Northeast\'s public ports: waiting time, handling rate, growth and ranking.','Suape frente a los puertos públicos del Nordeste: espera, productividad, crecimiento y ranking.'],1],
     ['rpp-eficiencia',['Eficiência e gargalos: espera x prancha, mapa de calor da fila e motivos de paralisação.','Efficiency and bottlenecks: waiting vs handling rate, queue heatmap and stoppage reasons.','Eficiencia y cuellos de botella: espera vs productividad, mapa de calor de la cola y motivos de paralización.'],1],
     ['rpp-perfil-carga',['Perfil de carga: natureza, mercadorias, navegação e sentido, por porto.','Cargo profile: cargo type, goods, navigation and direction, by port.','Perfil de carga: naturaleza, mercancías, navegación y sentido, por puerto.'],1],
     ['rpp-sobre',['Sobre: fonte, método, conferência com a ANTAQ e limitações.','About: source, method, check against ANTAQ and limitations.','Acerca de: fuente, método, verificación con ANTAQ y limitaciones.'],1]],
  li:[['Pipeline em Python e DuckDB sobre o Estatístico Aquaviário da ANTAQ: <b>481 mil atracações e 11,7 milhões de registros de carga</b>, nos anos completos de 2021 a 2025.','O total anual que eu calculo bate com o oficial da ANTAQ com diferença de <b>no máximo 1,16%</b>, conferido em teste automático. Em 2025 também conferi natureza da carga, regiões e os boletins trimestrais.','Suape movimentou <b>698 mil TEU em 2025, 34,6% a mais que em 2021</b>, com a tonelagem estável.','Espera mediana para atracar em Suape de 4,3 h, contra 26,4 h na média dos pares do Nordeste.','Mapa próprio sobre a malha do IBGE, sem depender de login. Modelo e relatório versionados em PBIP (TMDL + PBIR) e validados contra os schemas oficiais.'],
      ['A Python and DuckDB pipeline over ANTAQ\'s Waterway Statistics: <b>481 thousand berthings and 11.7 million cargo records</b>, covering the full years 2021 to 2025.','My annual total matches ANTAQ\'s official figure within <b>1.16% at most</b>, checked by an automated test. For 2025 I also checked cargo types, regions and the quarterly bulletins.','Suape handled <b>698 thousand TEU in 2025, 34.6% more than in 2021</b>, with flat tonnage.','Median wait to berth at Suape was 4.3 h, against 26.4 h on average among its Northeast peers.','A custom map on IBGE\'s boundaries that needs no sign-in. Model and report versioned as PBIP (TMDL + PBIR) and validated against the official schemas.'],
      ['Pipeline en Python y DuckDB sobre el Estadístico Acuaviario de ANTAQ: <b>481 mil atraques y 11,7 millones de registros de carga</b>, en los años completos de 2021 a 2025.','El total anual que calculo coincide con el oficial de ANTAQ con una diferencia de <b>como máximo 1,16%</b>, verificado en una prueba automática. En 2025 también verifiqué naturaleza de la carga, regiones y los boletines trimestrales.','Suape movió <b>698 mil TEU en 2025, un 34,6% más que en 2021</b>, con el tonelaje estable.','Espera mediana para atracar en Suape de 4,3 h, frente a 26,4 h en promedio entre sus pares del Nordeste.','Mapa propio sobre la malla del IBGE, sin depender de inicio de sesión. Modelo e informe versionados en PBIP (TMDL + PBIR) y validados contra los esquemas oficiales.']],
  c:['Power BI','DAX','Power Query','PBIP (TMDL + PBIR)','Python 3.12','DuckDB','pytest',['Dados abertos','Open data','Datos abiertos']],
  a:[[['GitHub','GitHub','GitHub'],'https://github.com/gorc-supply/raio-x-portuario',1],[['PDF','PDF','PDF'],'https://github.com/gorc-supply/raio-x-portuario/blob/main/docs/RaioXPortuario.pdf']]},
 robo:{n:'robo-de-dados',
  q:['O que separa o arquivo do ERP do cliente do sistema: nada entra sem passar pelas regras, e o cliente recebe a lista do que corrigir.','What stands between the client\'s ERP export and the system: nothing gets in without passing the rules, and the client gets a list of what to fix.','Lo que separa el archivo del ERP del cliente del sistema: nada entra sin pasar las reglas, y el cliente recibe la lista de lo que debe corregir.'],
  v:['video/robo-dados-tour.mp4','img/robo-inicio-t.webp',['Tour com uma empresa fictícia: início, visão geral, ocorrências, gráficos e devolutiva.','Tour with a fictional company: home, overview, issues, charts and client report.','Recorrido con una empresa ficticia: inicio, visión general, incidencias, gráficos e informe al cliente.']],
  m:[['robo-visao-geral',['Visão geral da carga: score, registros aprovados, com ressalva e bloqueados, e a dimensão de qualidade mais fraca.','Load overview: score, approved, flagged and blocked records, and the weakest quality dimension.','Visión general de la carga: score, registros aprobados, con salvedad y bloqueados, y la dimensión de calidad más débil.']],
     ['robo-ocorrencias',['Ocorrências com arquivo, linha, regra e severidade, para decidir uma a uma.','Issues with file, row, rule and severity, to decide one by one.','Incidencias con archivo, fila, regla y severidad, para decidir una por una.']],
     ['robo-graficos',['Gráficos por dimensão de qualidade e quantos registros estão prontos para subir.','Charts by quality dimension and how many records are ready to load.','Gráficos por dimensión de calidad y cuántos registros están listos para subir.']],
     ['robo-devolutiva',['Devolutiva ao cliente: o que corrigir no ERP, por área e por arquivo.','Client report: what to fix in the ERP, by area and by file.','Informe al cliente: qué corregir en el ERP, por área y por archivo.']],
     ['robo-regras',['Catálogo de regras: cada uma com fonte, severidade e status. Regra nova nasce desligada até eu validar.','Rule catalog: each with its source, severity and status. A new rule starts switched off until I validate it.','Catálogo de reglas: cada una con fuente, severidad y estado. Una regla nueva nace apagada hasta que yo la valide.']]],
  li:[['Aplicativo desktop que roda offline no computador do analista e lê Excel, CSV e outros formatos que os ERPs de OPME exportam.','<b>86 regras em 12 famílias</b>: estrutura, formato, datas, duplicidade, identificadores, referências, cálculos, texto e estatística (valor fora do padrão do item, dependência entre campos, picos no tempo e mudança entre cargas).','Num teste com erros plantados de propósito, encontrou <b>90 de 90 em 15 segundos</b>. São 234 testes automatizados.','Não corrige o dado por conta própria: sobe ao sistema só o que passou e gera a devolutiva para o cliente corrigir na origem, para a próxima carga já vir certa.','Construído com agentes de IA. As regras que o próprio robô sugere nascem desligadas até eu validar.'],
      ['A desktop app that runs offline on the analyst\'s computer and reads Excel, CSV and the other formats medical-device ERPs export.','<b>86 rules in 12 families</b>: structure, format, dates, duplicates, identifiers, references, calculations, text and statistics (a value out of the item\'s pattern, field dependencies, spikes over time and drift between loads).','In a test with deliberately planted errors it found <b>90 of 90 in 15 seconds</b>. It has 234 automated tests.','It never fixes data on its own: only what passed is loaded, and the client gets a report to fix the source, so the next load comes in clean.','Built with AI coding agents. Rules the robot suggests on its own start switched off until I validate them.'],
      ['Aplicación de escritorio que funciona sin conexión en la computadora del analista y lee Excel, CSV y otros formatos que exportan los ERP de OPME.','<b>86 reglas en 12 familias</b>: estructura, formato, fechas, duplicados, identificadores, referencias, cálculos, texto y estadística (valor fuera del patrón del ítem, dependencia entre campos, picos en el tiempo y cambios entre cargas).','En una prueba con errores plantados a propósito, encontró <b>90 de 90 en 15 segundos</b>. Tiene 234 pruebas automatizadas.','No corrige el dato por su cuenta: sube al sistema solo lo que pasó y genera el informe para que el cliente corrija en el origen y la próxima carga llegue bien.','Construido con agentes de IA. Las reglas que el propio robot sugiere nacen apagadas hasta que yo las valide.']],
  c:['Python','Streamlit','YAML','pytest',['Agentes de IA','AI coding agents','Agentes de IA']],
  a:[],
  note:['Código privado, por fazer parte do Supply OPME. As telas usam uma empresa fictícia.','Private code, as part of Supply OPME. The screens use a fictional company.','Código privado, por ser parte de Supply OPME. Las pantallas usan una empresa ficticia.']},
 kit:{n:'kit-estoque-mrp',
  q:['O comprador sobe a planilha que já exporta do ERP e recebe de volta quanto e quando comprar.','The buyer uploads the spreadsheet already exported from the ERP and gets back how much to buy and when.','El comprador sube la hoja que ya exporta del ERP y recibe cuánto y cuándo comprar.'],
  v:['video/kit-estoque-tour.mp4','img/kit-visao-geral-t.webp',['Tour pelas telas: visão geral, ABC-XYZ, MRP e o passo a passo do cálculo.','Screen tour: overview, ABC-XYZ, MRP and the step-by-step calculation.','Recorrido: visión general, ABC-XYZ, MRP y el cálculo paso a paso.']],
  m:[['kit-visao-geral',['Visão geral com KPIs, status do estoque e entradas contra saídas.','Overview with KPIs, stock status and inflows versus outflows.','Visión general con KPIs, estado del stock y entradas contra salidas.']],
     ['kit-abc-xyz',['Matriz ABC-XYZ clicável e curva de Pareto.','Clickable ABC-XYZ matrix and Pareto curve.','Matriz ABC-XYZ clicable y curva de Pareto.']],
     ['kit-mrp',['Registro de MRP semanal com explosão de BOM, no modo escuro.','Weekly MRP record with BOM explosion, in dark mode.','Registro de MRP semanal con explosión de BOM, en modo oscuro.']],
     ['kit-calculo',['Ver o cálculo: cada número com a fórmula e os valores substituídos.','Show the math: every number with its formula and the values plugged in.','Ver el cálculo: cada número con la fórmula y los valores sustituidos.']],
     ['kit-celular',['Dashboard no celular.','Dashboard on a phone.','Panel en el celular.'],1]],
  li:[['Curva ABC-XYZ, padrão de demanda de Syntetos-Boylan, previsão por média móvel ou SBA com backtest, estoque de segurança, ponto de pedido, lote econômico e <b>MRP semanal com explosão de BOM</b> em vários níveis.','<b>2.000 itens e 100.000 movimentações em cerca de 2,5 s</b>, num Web Worker, sem travar a tela.','14 KPIs, 17 gráficos interativos e uma planilha de saída com 11 abas formatadas.','Tudo roda no navegador: sem servidor, sem banco, sem cookies. A planilha da empresa não sai do computador.','O botão "Ver o cálculo" mostra a fórmula de cada número com os valores substituídos.'],
      ['ABC-XYZ classification, Syntetos-Boylan demand patterns, moving-average or SBA forecasting with backtest, safety stock, reorder point, economic order quantity and <b>weekly MRP with multi-level BOM explosion</b>.','<b>2,000 items and 100,000 movements in about 2.5 s</b>, in a Web Worker, without freezing the screen.','14 KPIs, 17 interactive charts and an output workbook with 11 formatted sheets.','Everything runs in the browser: no server, no database, no cookies. The company\'s spreadsheet never leaves the computer.','The "Show the math" button reveals each number\'s formula with the values plugged in.'],
      ['Curva ABC-XYZ, patrón de demanda de Syntetos-Boylan, pronóstico por media móvil o SBA con backtest, stock de seguridad, punto de pedido, lote económico y <b>MRP semanal con explosión de BOM</b> en varios niveles.','<b>2.000 ítems y 100.000 movimientos en unos 2,5 s</b>, en un Web Worker, sin congelar la pantalla.','14 KPIs, 17 gráficos interactivos y una hoja de salida con 11 pestañas formateadas.','Todo funciona en el navegador: sin servidor, sin base de datos, sin cookies. La hoja de la empresa no sale de la computadora.','El botón "Ver el cálculo" muestra la fórmula de cada número con los valores sustituidos.']],
  c:['React 19','TypeScript','Vite','Tailwind CSS','ECharts','ExcelJS','Vitest','GitHub Pages'],
  a:[[['Testar com dados de exemplo ↗','Try it with sample data ↗','Probar con datos de ejemplo ↗'],'https://gorc-supply.github.io/kit-estoque-mrp/?demo=industria',1],[['Ver código','View code','Ver código'],'https://github.com/gorc-supply/kit-estoque-mrp']]},
 az1:{n:'dio-azure-databricks-01-adf-custos',
  q:['Como criar recursos na Azure sabendo, antes, quanto eles podem custar?','How do you create Azure resources knowing up front what they can cost?','¿Cómo crear recursos en Azure sabiendo de antemano cuánto pueden costar?'],
  m:[['az1-dashboard',['Dashboard do desafio no portal: atalhos de custo, recursos do grupo e execuções do pipeline nas últimas 24 horas.','The challenge dashboard in the portal: cost shortcuts, the group\'s resources and pipeline runs over the last 24 hours.','Dashboard del desafío en el portal: accesos a costos, recursos del grupo y ejecuciones del pipeline en las últimas 24 horas.'],1],
     ['az1-budget',['Orçamentos da assinatura (R$ 25/mês) e do grupo de recursos (R$ 10/mês), criados antes de qualquer recurso.','Budgets for the subscription (R$ 25/month) and the resource group (R$ 10/month), created before any resource.','Presupuestos de la suscripción (R$ 25/mes) y del grupo de recursos (R$ 10/mes), creados antes de cualquier recurso.'],1],
     ['az1-arm',['Implantações ARM do grupo: o Data Factory e o monitoramento saem de templates versionados.','The group\'s ARM deployments: Data Factory and monitoring come from version-controlled templates.','Despliegues ARM del grupo: Data Factory y el monitoreo salen de plantillas versionadas.'],1]],
  li:[['Orçamento na assinatura <b>antes</b> de qualquer recurso e outro no grupo de recursos, com aviso por e-mail.','Nomes no padrão CAF (Cloud Adoption Framework) que já reservam os recursos dos próximos desafios, e tags de custo com o número do desafio e data de expiração.','Data Factory, alerta de falha de pipeline, Action Group e dashboard descritos em <b>templates ARM</b>, conferidos com validate e what-if antes de cada deploy.','Scripts de Cloud Shell, em Bash e PowerShell, que criam, executam e apagam tudo. O grupo foi apagado no mesmo dia.','Comparação entre o template que o portal exporta e o template escrito à mão.'],
      ['A budget on the subscription <b>before</b> any resource and another on the resource group, with email notifications.','CAF (Cloud Adoption Framework) naming that already reserves names for the next challenges, and cost tags with the challenge number and an expiry date.','Data Factory, a pipeline failure alert, an Action Group and the dashboard written as <b>ARM templates</b>, checked with validate and what-if before every deployment.','Cloud Shell scripts, in Bash and PowerShell, that create, run and delete everything. The group was deleted the same day.','A comparison between the template the portal exports and the hand-written one.'],
      ['Presupuesto en la suscripción <b>antes</b> de cualquier recurso y otro en el grupo de recursos, con aviso por correo.','Nombres según CAF (Cloud Adoption Framework) que ya reservan los recursos de los próximos desafíos, y etiquetas de costo con el número del desafío y fecha de vencimiento.','Data Factory, alerta de falla de pipeline, Action Group y dashboard descritos en <b>plantillas ARM</b>, verificados con validate y what-if antes de cada despliegue.','Scripts de Cloud Shell, en Bash y PowerShell, que crean, ejecutan y borran todo. El grupo se eliminó el mismo día.','Comparación entre la plantilla que exporta el portal y la escrita a mano.']],
  c:['Azure Data Factory',['Templates ARM','ARM templates','Plantillas ARM'],'Azure CLI','Cloud Shell','Azure Monitor','Cost Management'],
  a:[[['Ver no GitHub','View on GitHub','Ver en GitHub'],'https://github.com/gorc-supply/dio-azure-databricks-01-adf-custos',1]],
  note:['Feito numa assinatura de avaliação, tratando o crédito como dinheiro de verdade.','Built on a trial subscription, treating the credit as real money.','Hecho en una suscripción de prueba, tratando el crédito como dinero real.']},
 az2:{n:'dio-azure-databricks-02-adf-redundancia',
  q:['Como levar as tabelas de um ERP que só existe dentro da empresa para um Data Lake na nuvem, sem abrir porta para a internet?','How do you move the tables of an ERP that only lives inside the company into a cloud data lake, without opening a port to the internet?','¿Cómo llevar las tablas de un ERP que solo existe dentro de la empresa a un data lake en la nube, sin abrir puertos a internet?'],
  m:[['az2-pipeline-master',['O pl_master no ADF Studio: define o lote, carrega as tabelas ativas da tabela de controle, valida os arquivos e confere as contagens.','pl_master in ADF Studio: sets the batch, loads the active tables from the control table, validates the files and checks the row counts.','El pl_master en ADF Studio: define el lote, carga las tablas activas de la tabla de control, valida los archivos y verifica los conteos.'],1],
     ['az2-datalake-raw',['Camada raw no ADLS Gen2, particionada por tabela, ano, mês e dia: um arquivo por lote.','The raw layer in ADLS Gen2, partitioned by table, year, month and day: one file per batch.','Capa raw en ADLS Gen2, particionada por tabla, año, mes y día: un archivo por lote.'],1],
     ['az2-sql-log',['Log de execução no Azure SQL: linhas lidas e gravadas, duração e paralelismo de cada cópia.','Run log in Azure SQL: rows read and written, duration and parallelism of each copy.','Log de ejecución en Azure SQL: filas leídas y escritas, duración y paralelismo de cada copia.'],1]],
  li:[['ERP de almoxarifado fictício num <b>SQL Server 2022 Express no meu PC</b>: 11.385 linhas de materiais, fornecedores, pedidos de compra e movimentos de estoque.','O Data Factory alcança o banco local por um <b>Self-hosted Integration Runtime</b>, com login só de leitura e senha guardada no Key Vault.','Três pipelines dirigidos por metadados: uma tabela de controle no Azure SQL diz o que carregar, a <b>raw</b> guarda o arquivo como veio e a <b>bronze</b> padroniza nomes e tipos.','Cada cópia é conferida, linhas lidas contra gravadas, e registrada num log. Uma falha proposital disparou o alerta por e-mail.','Infraestrutura em templates ARM com validate e what-if, e análise de desempenho da cópia documentada.'],
      ['A fictional warehouse ERP on <b>SQL Server 2022 Express on my PC</b>: 11,385 rows of materials, suppliers, purchase orders and stock movements.','Data Factory reaches the local database through a <b>Self-hosted Integration Runtime</b>, with a read-only login and the password kept in Key Vault.','Three metadata-driven pipelines: a control table in Azure SQL says what to load, <b>raw</b> keeps the file as it came and <b>bronze</b> standardizes names and types.','Every copy is checked, rows read against rows written, and logged. A deliberate failure triggered the email alert.','Infrastructure as ARM templates with validate and what-if, plus a documented copy performance analysis.'],
      ['ERP ficticio de almacén en un <b>SQL Server 2022 Express en mi PC</b>: 11.385 filas de materiales, proveedores, pedidos de compra y movimientos de stock.','Data Factory llega a la base local por un <b>Self-hosted Integration Runtime</b>, con un login de solo lectura y la contraseña guardada en Key Vault.','Tres pipelines guiados por metadatos: una tabla de control en Azure SQL dice qué cargar, la <b>raw</b> guarda el archivo tal como llegó y la <b>bronze</b> estandariza nombres y tipos.','Cada copia se verifica, filas leídas contra escritas, y se registra en un log. Una falla provocada a propósito disparó la alerta por correo.','Infraestructura en plantillas ARM con validate y what-if, y análisis de rendimiento de la copia documentado.']],
  c:['Azure Data Factory','Self-hosted IR','ADLS Gen2','Azure SQL','Key Vault','SQL Server',['Templates ARM','ARM templates','Plantillas ARM']],
  a:[[['Ver no GitHub','View on GitHub','Ver en GitHub'],'https://github.com/gorc-supply/dio-azure-databricks-02-adf-redundancia',1]]},
 az3:{n:'dio-azure-databricks-03-notebooks-devops',
  q:['Como transformar o extrato do ERP em respostas de MRP com notebooks versionados, usando IA sem confiar nela de olhos fechados?','How do you turn the ERP extract into MRP answers with version-controlled notebooks, using AI without trusting it blindly?','¿Cómo convertir el extracto del ERP en respuestas de MRP con notebooks versionados, usando IA sin confiar en ella a ciegas?'],
  m:[['az3-visualizacao',['Notebook das análises gold: curva de Pareto do consumo real, que mostra quantos materiais formam a classe A.','Gold analytics notebook: Pareto curve of actual consumption, showing how many materials make up class A.','Notebook de análisis gold: curva de Pareto del consumo real, que muestra cuántos materiales forman la clase A.'],1],
     ['az3-assistente',['Databricks Assistant corrigindo uma célula com dois erros plantados de propósito: nome de função e nome de coluna.','The Databricks Assistant fixing a cell with two deliberately planted mistakes: a function name and a column name.','Databricks Assistant corrigiendo una celda con dos errores puestos a propósito: nombre de función y nombre de columna.'],1],
     ['az3-ci-cd',['Pipeline do Azure DevOps depois do merge do PR: CI (lint e testes) e CD (deploy do bundle) verdes.','Azure DevOps pipeline after the PR merge: CI (lint and tests) and CD (bundle deployment) both green.','Pipeline de Azure DevOps después del merge del PR: CI (lint y pruebas) y CD (despliegue del bundle) en verde.'],1]],
  li:[['Arquivos do Desafio 2 num volume do <b>Unity Catalog</b>, processados em tabelas <b>Delta</b> bronze, silver (com quarentena) e gold.','Análises de MRP: cobertura do ponto de pedido, lead time real por fornecedor, pedidos atrasados e reclassificação ABC pelo consumo.','Quatro interações reais com o <b>Databricks Assistant</b>, registradas com o que ele acertou e as duas falhas que ele achou na minha quarentena.','Notebooks num Git folder ligado ao Azure Repos. A main só aceita PR com CI verde: ruff, 31 testes pytest e validação do bundle.','Deploy por <b>Databricks Asset Bundles</b> e job rodando como service principal, sem token pessoal (PAT).'],
      ['Challenge 2 files in a <b>Unity Catalog</b> volume, processed into bronze, silver (with quarantine) and gold <b>Delta</b> tables.','MRP analytics: reorder point coverage, actual lead time by supplier, late orders and ABC reclassification by consumption.','Four real sessions with the <b>Databricks Assistant</b>, logged with what it got right and the two flaws it found in my quarantine logic.','Notebooks in a Git folder linked to Azure Repos. Main only accepts PRs with green CI: ruff, 31 pytest tests and bundle validation.','Deployment through <b>Databricks Asset Bundles</b> and a job running as a service principal, with no personal access token (PAT).'],
      ['Archivos del Desafío 2 en un volumen de <b>Unity Catalog</b>, procesados en tablas <b>Delta</b> bronze, silver (con cuarentena) y gold.','Análisis de MRP: cobertura del punto de pedido, lead time real por proveedor, pedidos atrasados y reclasificación ABC por consumo.','Cuatro interacciones reales con el <b>Databricks Assistant</b>, registradas con lo que acertó y las dos fallas que encontró en mi cuarentena.','Notebooks en una Git folder conectada a Azure Repos. La main solo acepta PR con CI en verde: ruff, 31 pruebas pytest y validación del bundle.','Despliegue con <b>Databricks Asset Bundles</b> y un job que corre como service principal, sin token personal (PAT).']],
  c:['Azure Databricks','Unity Catalog','Delta Lake','PySpark','Databricks Assistant','Azure DevOps','Asset Bundles','pytest'],
  a:[[['Ver no GitHub','View on GitHub','Ver en GitHub'],'https://github.com/gorc-supply/dio-azure-databricks-03-notebooks-devops',1]]},
 az4:{n:'dio-azure-databricks-04-adf-devops',
  q:['Como colocar sob controle de versão um Data Factory que já roda, sem perder nada, e passar a mudar só por pull request?','How do you put a Data Factory that is already running under version control, without losing anything, and change it only through pull requests from then on?','¿Cómo poner bajo control de versiones un Data Factory que ya funciona, sin perder nada, y cambiarlo solo por pull request a partir de entonces?'],
  m:[['az4-git-ligado',['ADF Studio ligado ao Azure Repos: o trabalho acontece na main ou em branches, com o Publicar desabilitado.','ADF Studio connected to Azure Repos: work happens on main or in branches, with Publish disabled.','ADF Studio conectado a Azure Repos: el trabajo ocurre en la main o en ramas, con Publicar deshabilitado.'],1],
     ['az4-diff-json',['Pull request no Azure Repos com o diff do JSON do pipeline: a coluna de linhagem _carregado_em_utc entrando na bronze.','A pull request in Azure Repos with the pipeline JSON diff: the _carregado_em_utc lineage column going into bronze.','Pull request en Azure Repos con el diff del JSON del pipeline: la columna de linaje _carregado_em_utc entrando en la bronze.'],1],
     ['az4-ci-cd',['Esteira depois do merge: o CI valida e exporta o ARM, o CD implanta no factory de produção.','The pipeline after the merge: CI validates and exports the ARM template, CD deploys to the production factory.','El pipeline después del merge: el CI valida y exporta el ARM, el CD despliega en el factory de producción.'],1]],
  li:[['Factory "legado", publicado direto no modo live, ligado ao <b>Azure Repos</b> pelo Studio com importação dos recursos existentes.','Política na main: mudança só entra por pull request, com aprovação e CI verde, a partir de uma feature branch.','O CI valida os recursos e exporta o template ARM com o pacote oficial da Microsoft (azure-data-factory-utilities).','O CD publica no factory de produção com <b>workload identity federation</b>, sem segredo guardado: para os gatilhos, implanta e religa. Mesmo template para dev e prd, só os parâmetros mudam.','Infraestrutura em Bicep, e espelho público no GitHub com e-mails e IDs sanitizados no histórico.'],
      ['A "legacy" factory, published straight to live mode, connected to <b>Azure Repos</b> from the Studio, importing the existing resources.','Policy on main: changes only get in through a pull request, with approval and green CI, from a feature branch.','CI validates the resources and exports the ARM template with Microsoft\'s official package (azure-data-factory-utilities).','CD deploys to the production factory with <b>workload identity federation</b>, no stored secret: it stops the triggers, deploys and restarts them. Same template for dev and prod, only the parameters change.','Infrastructure in Bicep, and a public GitHub mirror with emails and IDs scrubbed from the history.'],
      ['Factory "heredado", publicado directo en modo live, conectado a <b>Azure Repos</b> desde el Studio importando los recursos existentes.','Política en la main: los cambios solo entran por pull request, con aprobación y CI en verde, desde una feature branch.','El CI valida los recursos y exporta la plantilla ARM con el paquete oficial de Microsoft (azure-data-factory-utilities).','El CD despliega en el factory de producción con <b>workload identity federation</b>, sin secretos guardados: detiene los disparadores, despliega y los reactiva. La misma plantilla para dev y prd; solo cambian los parámetros.','Infraestructura en Bicep, y un espejo público en GitHub con correos e IDs eliminados del historial.']],
  c:['Azure Data Factory','Azure Repos','Azure Pipelines','ARM','Bicep','Workload identity','CI/CD'],
  a:[[['Ver no GitHub','View on GitHub','Ver en GitHub'],'https://github.com/gorc-supply/dio-azure-databricks-04-adf-devops',1]]}
};
const LS=['pt','en','es'];
let lang='pt',li=0;
const L=x=>Array.isArray(x)?x[li]:x;
const $=id=>document.getElementById(id);
const md=$('md'),stage=$('stage'),cap=$('cap'),tb=$('tb'),mt=$('mt'),zoom=$('zoom'),lb=$('lb');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce)document.querySelectorAll('.pc video').forEach(v=>{v.removeAttribute('autoplay');v.pause();});
const orig={};document.querySelectorAll('[data-i]').forEach(e=>{orig[e.dataset.i]=e.innerHTML;});
const origAlt={};document.querySelectorAll('[data-ia]').forEach(e=>{origAlt[e.dataset.ia]=e.alt;});
const origTitle=document.title;
let full='',fcap='',last=null,cur=null;
const show=btn=>{
  tb.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===btn));
  stage.querySelectorAll('img,video').forEach(n=>n.remove());
  stage.classList.toggle('ct',btn.dataset.fit==='1');
  cap.textContent=btn.dataset.cap;
  if(btn.dataset.video){
    const v=document.createElement('video');
    Object.assign(v,{src:btn.dataset.video,poster:btn.dataset.poster,muted:true,loop:true,playsInline:true,controls:reduce});
    stage.prepend(v); if(!reduce)v.play().catch(()=>{v.controls=true}); zoom.hidden=true;
  }else{
    const i=document.createElement('img'); i.src=btn.dataset.img; i.alt=btn.dataset.cap; i.style.cursor='zoom-in';
    i.addEventListener('click',()=>openLb(btn.dataset.full,btn.dataset.cap)); stage.prepend(i);
    full=btn.dataset.full; fcap=btn.dataset.cap; zoom.hidden=false;
  }
};
const esc=t=>String(t).replace(/"/g,'&quot;');
const fill=(k,keep)=>{
  const p=P[k];
  const sel=keep?[...tb.querySelectorAll('button')].findIndex(b=>b.getAttribute('aria-pressed')==='true'):0;
  $('mdt').textContent=p.n;
  tb.innerHTML=(p.v?`<button type="button" data-video="${p.v[0]}" data-poster="${p.v[1]}" data-cap="${esc(L(p.v[2]))}"><img src="${p.v[1]}" alt="${U[lang].video}"><span class="pl">▶</span></button>`:'')+
    p.m.map(([f,c,fit])=>`<button type="button" data-img="img/${f}-t.webp" data-full="img/${f}.webp" data-cap="${esc(L(c))}" data-fit="${fit?1:0}"><img src="img/${f}-t.webp" alt="${esc(L(c))}"></button>`).join('');
  tb.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>show(b)));
  mt.innerHTML=`<p class="q">${L(p.q)}</p><ul>${p.li[li].map(l=>`<li>${l}</li>`).join('')}</ul><div class="chips">${p.c.map(c=>`<span class="chip">${L(c)}</span>`).join('')}</div><div class="acts">${p.a.map(([t,u,g])=>`<a class="b sm${g?' g':''}" href="${u}">${L(t)}</a>`).join('')}</div>${p.note?`<p class="note">${L(p.note)}</p>`:''}`;
  show(tb.querySelectorAll('button')[Math.max(sel,0)]);
};
const open=(k,from)=>{
  last=from; cur=k; fill(k,false);
  md.classList.add('on'); md.scrollTop=0; document.body.style.overflow='hidden'; $('mdx').focus();
};
const close=()=>{md.classList.remove('on');cur=null;stage.querySelectorAll('video').forEach(v=>v.pause());document.body.style.overflow='';if(last&&document.contains(last))last.focus();};
const openLb=(src,c)=>{$('lbi').src=src;$('lbc').textContent=c;lb.classList.add('on');$('lbx').focus();};
const closeLb=()=>{lb.classList.remove('on');$('mdx').focus();};
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)open(b.dataset.open,b);});
$('mdx').addEventListener('click',close);
md.addEventListener('click',e=>{if(e.target===md)close();});
zoom.addEventListener('click',()=>openLb(full,fcap));
$('lbx').addEventListener('click',closeLb);
addEventListener('keydown',e=>{if(e.key!=='Escape')return; if(lb.classList.contains('on'))closeLb(); else if(md.classList.contains('on'))close();});
const cp=$('copy');
if(cp)cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(cp.dataset.mail);cp.textContent=U[lang].copied;}catch(e){cp.textContent=cp.dataset.mail;}setTimeout(()=>cp.textContent=U[lang].copy,2400);});
// Only read the static snapshot published with the site.
let repositories;
function renderUpdates(){
  if(!repositories)return;
  const format=new Intl.DateTimeFormat(document.documentElement.lang,{dateStyle:'medium',timeZone:'America/Sao_Paulo'});
  const label=document.querySelector('[data-i="updatedLabel"]').textContent;
  document.querySelectorAll('article a[href^="https://github.com/gorc-supply/"]').forEach(link=>{
    const repo=repositories[link.pathname.split('/')[2]];
    if(!repo || repo.url!==link.href || !Number.isFinite(Date.parse(repo.updated)))return;
    const card=link.closest('.in, .vi');
    if(!card)return;
    const line=card.querySelector('.repo-date') || document.createElement('small');
    line.className='repo-date';
    const time=document.createElement('time');
    time.dateTime=repo.updated;
    time.textContent=format.format(new Date(repo.updated));
    line.replaceChildren(repo.language ? repo.language+' · ' : '',label+' ',time);
    if(!line.isConnected)card.append(line);
  });
}
function loadDates(){
  fetch('assets/repositories.json',{credentials:'omit'})
    .then(response=>response.ok ? response.json() : null)
    .then(data=>{repositories=data;renderUpdates();})
    .catch(()=>{}); // The project links work offline without dates.
}
const stories=document.getElementById('historias');
if(stories && !PG){
  const datesObserver=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting)){
      datesObserver.disconnect();
      loadDates();
    }
  },{rootMargin:'600px'});
  datesObserver.observe(stories);
}else window.addEventListener('load',loadDates,{once:true});
const setLang=l=>{
  if(!LS.includes(l))l='pt';
  lang=l; li=LS.indexOf(l);
  document.documentElement.lang=l==='pt'?'pt-BR':l;
  document.querySelectorAll('[data-i]').forEach(e=>{const k=e.dataset.i;const next=l==='pt'?orig[k]:(T[l][k]??orig[k]);if(e.innerHTML!==next){e.innerHTML=next;delete e.dataset.split;}});
  document.querySelectorAll('[data-ia]').forEach(e=>{const k=e.dataset.ia;e.alt=l==='pt'?origAlt[k]:(T[l][k]??origAlt[k]);});
  document.title=l==='pt'?origTitle:(T[l]['tt_'+PG]||T[l].title);
  document.querySelectorAll('a[data-story]').forEach(a=>a.setAttribute('href','stories/'+a.dataset.story+(l==='en'?'':'.'+l)+'.html'));
  document.querySelectorAll('a[data-pg]').forEach(a=>{const[p,h]=a.dataset.pg.split('#');a.setAttribute('href',p+(l==='pt'?'':'?lang='+l)+(h?'#'+h:''));});
  document.querySelectorAll('a[href^="curriculo"]').forEach(a=>a.setAttribute('href',l==='pt'?'curriculo.html':'curriculo-en.html'));
  if(cp)cp.textContent=U[l].copy;
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
  document.querySelector('.lang').setAttribute('aria-label',U[l].group);
  renderUpdates();
  if(cur)fill(cur,true);
  if(window.fx)window.fx();
  try{localStorage.setItem('lang',l);}catch(e){}
};
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.l)));
let start='pt';
try{
  const q=new URLSearchParams(location.search).get('lang');
  const saved=localStorage.getItem('lang');
  const nav=(navigator.language||'').slice(0,2).toLowerCase();
  start=LS.includes(q)?q:LS.includes(saved)?saved:(nav==='en'||nav==='es')?nav:'pt';
}catch(e){}
if(start!=='pt')setLang(start);
}

/* ============================================================
   V6 · movimento: títulos com palavra dourada, palavras que sobem,
   revelar ao rolar, contador nos números, carrossel de pílulas
   e transição entre páginas. Tudo respeita prefers-reduced-motion.
   ============================================================ */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const first={done:false};

/* última palavra do título em dourado */
const accent=el=>{
  if(!el||el.querySelector('em'))return;
  const tn=[...el.childNodes].reverse().find(n=>n.nodeType===3&&n.textContent.trim());
  if(!tn)return;
  const m=tn.textContent.match(/^([\s\S]*?)(\S+)(\s*)$/); if(!m)return;
  const em=document.createElement('em'); em.textContent=m[2];
  tn.textContent=m[1]; tn.after(em); if(m[3])em.after(m[3]);
};
/* quebra em palavras com máscara para a animação de entrada */
const split=el=>{
  if(!el||el.dataset.split)return;
  let k=0;
  const walk=node=>{
    [...node.childNodes].forEach(n=>{
      if(n.nodeType===3){
        const frag=document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part=>{
          if(!part)return;
          if(/^\s+$/.test(part)){frag.append(part);return;}
          const w=document.createElement('span');w.className='wd';
          const i=document.createElement('span');i.textContent=part;i.style.setProperty('--k',k++);
          w.append(i);frag.append(w);
        });
        n.replaceWith(frag);
      }else if(n.nodeType===1)walk(n);
    });
  };
  walk(el); el.dataset.split='1';
};

/* contador nos números do hero */
const countUp=root=>{
  if(RM||!root||matchMedia('(max-width: 700px)').matches)return;
  root.querySelectorAll('b').forEach(b=>{
    const m=b.textContent.match(/^(\d+)(.*)$/); if(!m)return;
    const end=+m[1],suf=m[2],t0=performance.now(),dur=1100+end*0.6;
    const step=t=>{const p=Math.min(1,(t-t0)/Math.min(dur,1800));const value=Math.round(end*(1-Math.pow(1-p,3)))+suf;if(b.textContent!==value)b.textContent=value;if(p<1)requestAnimationFrame(step);};
    requestAnimationFrame(step);
  });
};

/* revelar ao rolar */
/* a margem de cima enorme faz contar como "visto" tudo o que já passou acima da tela,
   inclusive quando a página salta para uma âncora ou muda de altura depois da carga */
const io=RM?null:new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target);}}),{rootMargin:'100000px 0px -8% 0px'});
/* posições lidas por um IntersectionObserver de uma só vez: ele entrega as caixas
   depois do layout normal da página, sem getBoundingClientRect (sem reflow forçado) */
const once=(els,fn)=>{if(!els.length)return;const o=new IntersectionObserver(es=>{o.disconnect();fn(es);});els.forEach(el=>o.observe(el));};
const reveal=()=>{
  if(!io)return;
  const els=[...document.querySelectorAll('main .st,.pain,.rows .r,.hs .hc,.tl .node,.tools .tg,.certs,.edu>div,.pg>*,.ai>*,.vg>*,.cf-nav,.ph .w>*,.cta>*')]
    .filter(el=>!el.classList.contains('rv')&&!el.closest('.md'));
  const idx=new Map(els.map((el,i)=>[el,i]));
  once(els,es=>es.forEach(e=>{
    const r=e.boundingClientRect,el=e.target;
    if(r.top<innerHeight&&r.bottom>0)return; // já visível na carga: sem animação
    if(r.bottom<=0)return;                    // carregou já rolada (âncora): o que ficou acima fica visível
    el.classList.add('rv'); el.style.setProperty('--d',(idx.get(el)%4)*80+'ms'); io.observe(el);
  }));
};

/* carrossel de pílulas nos projetos */
const COLORS=['#c9a96e','#8a6a3c','#e0c48f','#5e4729','#a8844f','#d9b77f'];
let cf=null;
const buildCF=()=>{
  const tm=document.querySelector('#projetos .tm');
  if(!tm||tm.classList.contains('cf'))return;
  const arts=[...tm.children].filter(n=>n.matches('article.hc'));
  if(arts.length<3)return;
  tm.classList.add('cf');
  const stage=document.createElement('div');stage.className='cf-stage';
  const items=arts.map((a,i)=>{
    const it=document.createElement('div');it.className='cf-item';it.style.setProperty('--c',COLORS[i%COLORS.length]);
    const pill=document.createElement('button');pill.type='button';pill.className='cf-pill';
    pill.innerHTML=`<i></i><span>${String(i+1).padStart(2,'0')}</span>`;
    it.append(pill,a);stage.append(it);
    pill.addEventListener('click',()=>go(i));
    return it;
  });
  const nav=document.createElement('div');
  nav.innerHTML=`<div class="cf-nav"><button type="button" class="cf-prev" aria-label="‹">‹</button><div class="cf-info" aria-live="polite"><span class="cf-count"></span><span class="cf-name"></span></div><button type="button" class="cf-next" aria-label="›">›</button></div><div class="cf-dots"></div>`;
  tm.append(stage,...nav.children);
  const dots=tm.querySelector('.cf-dots');
  items.forEach((_,i)=>{const d=document.createElement('button');d.type='button';d.setAttribute('aria-label',String(i+1));d.addEventListener('click',()=>go(i));dots.append(d);});
  let cur=0;
  const n=items.length;
  const rel=i=>{let r=(i-cur)%n;if(r>n/2)r-=n;if(r<-n/2)r+=n;return r;};
  const layout=()=>{
    const W=stage.clientWidth; if(!W)return;
    const mob=W<720;
    const slots=mob?[[14,.8],[0,.6]]:W<1100?[[50,.86],[30,.68]]:[[60,.86],[38,.7]];
    const gap=mob?8:14;
    let side=0; slots.forEach(([w])=>{if(w)side+=w+gap;});
    const cw=Math.min(mob?W:980,W-2*side);
    stage.style.setProperty('--cw',cw+'px');
    let H=0;
    /* escreve tudo, mede tudo de uma vez, depois desfaz (um só reflow) */
    arts.forEach(a=>{a.style.height='auto';a.style.width=cw+'px';});
    arts.forEach(a=>{H=Math.max(H,a.offsetHeight);});
    arts.forEach(a=>{a.style.height='';});
    H=Math.max(H,mob?0:440); stage.style.height=H+'px';
    const cl=(W-cw)/2;
    items.forEach((it,i)=>{
      const r=rel(i),a=Math.abs(r);
      it.classList.toggle('is-center',r===0);
      it.classList.toggle('slim',a>=2||mob);
      if(r===0){Object.assign(it.style,{left:cl+'px',width:cw+'px',height:H+'px',top:'0px'});it.classList.remove('off');arts[i].inert=false;return;}
      arts[i].inert=true;
      const s=slots[a-1];
      if(!s||!s[0]){it.classList.add('off');const w=6,h=H*.5;Object.assign(it.style,{left:(r<0?0:W-w)+'px',width:w+'px',height:h+'px',top:(H-h)/2+'px'});return;}
      it.classList.remove('off');
      let off=0;for(let k=0;k<a-1;k++)off+=slots[k][0]+gap;
      const w=s[0],h=H*s[1];
      const left=r>0?cl+cw+gap+off:cl-gap-off-w;
      Object.assign(it.style,{left:left+'px',width:w+'px',height:h+'px',top:(H-h)/2+'px'});
    });
    tm.querySelector('.cf-count').textContent=`${String(cur+1).padStart(2,'0')} / ${String(n).padStart(2,'0')}`;
    tm.querySelector('.cf-name').textContent=(arts[cur].querySelector('h3')||{}).textContent||'';
    [...dots.children].forEach((d,i)=>d.setAttribute('aria-current',i===cur));
    items.forEach((it,i)=>it.querySelector('.cf-pill').setAttribute('aria-label',String(i+1).padStart(2,'0')+' '+(arts[i].querySelector('h3')?.textContent||'')));
  };
  const go=i=>{cur=(i+n)%n;layout();};
  tm.querySelector('.cf-prev').addEventListener('click',()=>go(cur-1));
  tm.querySelector('.cf-next').addEventListener('click',()=>go(cur+1));
  tm.addEventListener('keydown',e=>{if(e.target.closest('input,textarea'))return;if(e.key==='ArrowLeft')go(cur-1);if(e.key==='ArrowRight')go(cur+1);});
  let x0=null;
  stage.addEventListener('pointerdown',e=>{x0=e.clientX;});
  stage.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>45)go(cur+(dx<0?1:-1));});
  /* a primeira montagem vem do próprio ResizeObserver, que dispara logo antes da primeira pintura */
  new ResizeObserver(()=>layout()).observe(stage);
  cf={layout};
};

/* roda na carga e depois de cada troca de idioma */
window.fx=()=>{
  document.querySelectorAll('main .st h2,.ph h1,.cta h2').forEach(accent);
  const h1=document.querySelector('.hero h1');
  if(h1){accent(h1);if(!RM && !matchMedia('(max-width: 700px)').matches)split(h1);}
  if(first.done){if(cf)cf.layout();return;} // troca de idioma: o texto muda a altura dos cards
  first.done=true;
  if(h1?.dataset.split)document.documentElement.classList.add('intro');
  countUp(document.querySelector('.stat'));
};
buildCF();
window.fx();
reveal();

/* transição entre páginas: voltar desce a folha */
const depth=u=>{try{const p=new URL(u,location.href).pathname;return /\/stories\//.test(p)?2:/\/(opme|dados|planejamento|azure|outros)\.html$/.test(p)?1:0;}catch(e){return 0;}};
addEventListener('pagereveal',e=>{
  if(!e.viewTransition)return;
  try{const a=navigation.activation;if(a&&a.from&&depth(a.entry.url)<depth(a.from.url))e.viewTransition.types.add('back');}catch(_){}
});
})();

/* ============================================================
   V7 · galeria "quem está por trás": a faixa sob o mouse (ou tocada,
   ou com foco do teclado) expande; o vídeo só carrega quando a faixa abre
   ============================================================ */
(()=>{
const gal=document.querySelector('.gal'); if(!gal)return;
const items=[...gal.querySelectorAll('.gi')];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer=null;
const open=it=>{
  if(it.classList.contains('on'))return;
  items.forEach(o=>{
    const on=o===it;
    o.classList.toggle('on',on);
    o.setAttribute('aria-expanded',on);
    const v=o.querySelector('video');
    if(v&&!on)v.pause();
  });
  const src=it.dataset.v;
  if(!src)return;
  let v=it.querySelector('video');
  if(!v){
    v=document.createElement('video');
    Object.assign(v,{muted:true,loop:true,playsInline:true,preload:'metadata'});
    v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');
    v.addEventListener('loadeddata',()=>v.classList.add('ready'),{once:true});
    v.src=src;
    it.querySelector('img').after(v);
  }
  if(!RM)v.play().catch(()=>{});
};
items.forEach(it=>{
  it.setAttribute('aria-expanded',it.classList.contains('on'));
  it.addEventListener('mouseenter',()=>{clearTimeout(timer);timer=setTimeout(()=>open(it),70);});
  it.addEventListener('mouseleave',()=>clearTimeout(timer));
  it.addEventListener('focusin',()=>open(it));
  it.addEventListener('click',e=>{if(!it.classList.contains('on')){e.preventDefault();e.stopPropagation();open(it);}},true);
  it.addEventListener('keydown',e=>{
    const i=items.indexOf(it);
    if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();items[(i+1)%items.length].focus();}
    if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();items[(i-1+items.length)%items.length].focus();}
  });
});
/* as imagens das faixas (menos a foto) vêm em data-src e carregam no load da página.
   V8: com a galeria no topo ela já aparece na carga, então carregar "quando aparece"
   punha seis miniaturas na frente do LCP (home 89→86 no Lighthouse); no load fica igual à base */
const imgs=()=>gal.querySelectorAll('img[data-src]').forEach(i=>{i.decoding='async';i.fetchPriority='low';i.src=i.dataset.src;i.removeAttribute('data-src');});
if(document.readyState==='complete')imgs();else addEventListener('load',imgs,{once:true});
/* pausa o vídeo quando a galeria sai da tela */
if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting&&document.readyState==='complete')imgs();
  const v=gal.querySelector('.gi.on video'); if(!v)return;
  if(e.isIntersecting){if(!RM)v.play().catch(()=>{});}else v.pause();
})).observe(gal);
else imgs();
})();

/* V9 · Rede de suprimentos. O desenho estático também funciona sem JS. */
(()=>{
  const map=document.querySelector('.network');
  if(!map)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const compact=matchMedia('(max-width: 900px)');
  const button=document.querySelector('.flow-control');
  const canvas=map.querySelector('canvas');
  const palette=getComputedStyle(map);
  let pulse,spark;
  function updateColors(){
    pulse=palette.getPropertyValue('--pulse');
    spark=palette.getPropertyValue('--spark');
  }
  updateColors();
  document.addEventListener('themechange',updateColors);
  let ctx;
  let visible=false,paused=false,frame=0,clock=0,last=0;
  const paths=[
    [[28,112],[112,112],[198,198],[310,198],[420,88],[504,88]],
    [[28,112],[112,112],[198,198],[310,198],[420,308],[504,308]]
  ].map(points=>{
    let length=0;
    const segments=points.slice(1).map(([x,y],i)=>{
      const [x0,y0]=points[i],dx=x-x0,dy=y-y0;
      const start=length;
      length+=Math.hypot(dx,dy);
      return {x0,y0,dx,dy,start,end:length};
    });
    return {segments,length};
  });
  function tick(now){
    frame=requestAnimationFrame(tick);
    if(now-last<40)return;
    clock+=last?Math.min(90,now-last):0;
    last=now;
    ctx.clearRect(0,0,540,396);
    paths.forEach(({segments,length},i)=>{
      for(let j=0;j<3;j++){
        const pos=(clock/15+(i+2*j)*length/6)%length;
        const s=segments.find(v=>pos<v.end);
        const t=(pos-s.start)/(s.end-s.start);
        const x=s.x0+s.dx*t,y=s.y0+s.dy*t;
        if(Math.hypot(x-112,y-112)<38||Math.hypot(x-252,y-198)<38||Math.hypot(x-420,y-(i?308:88))<38)continue;
        ctx.beginPath();
        ctx.arc(x,y,3.5,0,2*Math.PI);
        ctx.shadowColor=spark;ctx.shadowBlur=11;
        ctx.fillStyle=pulse;ctx.fill();
      }
    });
  }
  function sync(){
    cancelAnimationFrame(frame);
    last=0;
    if(!compact.matches&&!reduce.matches)ctx??=canvas.getContext('2d');
    button.hidden=!ctx||compact.matches||reduce.matches;
    if(button.hidden)ctx?.clearRect(0,0,540,396);
    else if(!paused&&visible&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  button.addEventListener('click',()=>{
    paused=!paused;
    button.classList.toggle('paused',paused);
    sync();
  });
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(map);
  compact.addEventListener('change',sync);
  reduce.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  sync();

  // Os ícones ficam abaixo da dobra e não disputam o carregamento do hero.
  const tools=document.getElementById('ferramentas');
  const icons=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return;
    icons.disconnect();
    tools.querySelectorAll('use[data-icon]').forEach(use=>{
      use.setAttribute('href','assets/tools.svg#'+use.dataset.icon);
    });
  },{rootMargin:'900px'});
  icons.observe(tools);

  // A leitura assistiva recebe o SQL inteiro, sem atualizações por caractere.
  const code=document.querySelector('.terminal code');
  const source=code.textContent;
  const painted=document.createElement('span');
  painted.setAttribute('aria-hidden','true');
  const original=document.createElement('span');
  original.className='sql-original';
  original.textContent=source;
  code.replaceChildren(original,painted);
  function show(n){
    const frag=document.createDocumentFragment();
    source.slice(0,n).split(/\b(SELECT|AS|COUNT|ROUND|SUM|OVER|FROM|GROUP BY)\b/g).forEach((part,i)=>{
      const token=document.createElement(i%2?'strong':'span');
      token.textContent=part;frag.append(token);
    });
    if(n<source.length){
      frag.lastChild.className='cursor';
      const rest=document.createElement('span');
      rest.className='pending';rest.textContent=source.slice(n);frag.append(rest);
    }
    painted.replaceChildren(frag);
  }
  show(source.length);
  const numbers=[...document.querySelectorAll('.metrics b')];
  const format=()=>new Intl.NumberFormat(document.documentElement.lang);
  const effects=new Map();
  function animate(el,duration,render){
    let start;
    function step(now){
      start??=now;
      const progress=Math.min(1,(now-start)/duration);
      render(progress);
      if(progress<1)effects.set(el,requestAnimationFrame(step));
      else effects.delete(el);
    }
    effects.set(el,requestAnimationFrame(step));
  }
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    const el=entry.target;
    observer.unobserve(el);
    if(reduce.matches || (compact.matches && el!==code))return;
    if(el===code){
      let count=0;
      animate(el,3200,p=>{
        const n=Math.floor(source.length*p);
        if(n!==count){show(n);count=n;}
      });
    }else{
      const end=Number(el.textContent.replace(/\D/g,''));
      const label=el.textContent,formatter=format();
      const wrapper=document.createElement('span');
      wrapper.setAttribute('aria-hidden','true');
      const sr=original.cloneNode(false);sr.textContent=label;
      el.replaceChildren(sr,wrapper);
      animate(el,850,p=>{
        if(p===1){if(wrapper.isConnected)el.textContent=label;return;}
        const value=formatter.format(Math.round(end*(1-(1-p)**3)));
        if(wrapper.textContent!==value)wrapper.textContent=value;
      });
    }
  }),{threshold:0.3});
  [code,...numbers].forEach(el=>observer.observe(el));
  function finish(){
    for(const [el,id] of effects){
      cancelAnimationFrame(id);
      if(el===code)show(source.length);
      else if(el.querySelector('.sql-original'))el.textContent=el.firstChild.textContent;
    }
    effects.clear();
  }
  reduce.addEventListener('change',finish);
  document.addEventListener('visibilitychange',finish);
  document.querySelector('.lang').addEventListener('click',finish,true);
})();
