---
title: "Ozone photochemistry in fresh biomass burning smoke over the United States"
display_title: "Wildfire Smoke Chemistry Runs in Fast-Forward"
summary_intro: "A chemical clock helped explain why ozone formed faster in some smoke plumes than in others."
related_title: "Rapid chemistry in fresh smoke"
quiz_links:
  - id: age
    label: "How fast do gases react in wildfire smoke?"
description: "Aircraft observations show unusually rapid oxidation in fresh wildfire smoke and how incomplete VOC representation limits modeled OH, ozone, and organic nitrate chemistry."
publication_date: "2026-02-06"
last_modified_at: "2026-12-19"
authors:
  - name: "Lixu Jin"
    citation_name: "Jin, Lixu"
    orcid: "https://orcid.org/0000-0003-1346-5352"
  - name: "Matthew M. Coggon"
    citation_name: "Coggon, Matthew M."
  - name: "Wade Permar"
    citation_name: "Permar, Wade"
  - name: "Julieta F. Juncosa Calahorrano"
    citation_name: "Juncosa Calahorrano, Julieta F."
  - name: "Brett B. Palm"
    citation_name: "Palm, Brett B."
  - name: "Georgios I. Gkatzelis"
    citation_name: "Gkatzelis, Georgios I."
  - name: "Michael A. Robinson"
    citation_name: "Robinson, Michael A."
  - name: "Ilann Bourgeois"
    citation_name: "Bourgeois, Ilann"
  - name: "Samuel R. Hall"
    citation_name: "Hall, Samuel R."
  - name: "Jeff Peischl"
    citation_name: "Peischl, Jeff"
  - name: "Kirk Ullmann"
    citation_name: "Ullmann, Kirk"
  - name: "Joel A. Thornton"
    citation_name: "Thornton, Joel A."
  - name: "Carsten Warneke"
    citation_name: "Warneke, Carsten"
  - name: "Frank Flocke"
    citation_name: "Flocke, Frank"
  - name: "Emily V. Fischer"
    citation_name: "Fischer, Emily V."
  - name: "Robert J. Yokelson"
    citation_name: "Yokelson, Robert J."
    orcid: "https://orcid.org/0000-0002-8415-6808"
  - name: "Lu Hu"
    citation_name: "Hu, Lu"
    orcid: "https://orcid.org/0000-0002-4892-454X"
journal: "Science Advances"
publisher: "American Association for the Advancement of Science"
issn: "2375-2548"
volume: "12"
issue: "6"
article_number: "eads2157"
pagination: "eads2157"
doi: "10.1126/sciadv.ads2157"
paper_url: "https://doi.org/10.1126/sciadv.ads2157"
data_url: "https://doi.org/10.5281/zenodo.18226363"
code_url: "https://github.com/jinlx/Fresh-smoke-chemistry-packages"
supplement_url: "https://www.science.org/doi/suppl/10.1126/sciadv.ads2157/suppl_file/sciadv.ads2157_sm.pdf"
summary_slug: "2026-fresh-smoke-ozone"
media:
  - label: "NSF"
    url: "https://www.nsf.gov/geo/updates/researchers-improve-ability-predict-wildfire-smoke-impacts"
  - label: "UM News"
    url: "https://www.umt.edu/news/2026/03/030326smok.php"
  - label: "NBC Montana"
    url: "https://nbcmontana.com/newsletter-daily/um-graduate-publishes-in-science-advances"
  - label: "WeChat feature"
    label_zh: "微信公众号报道"
    url: "https://mp.weixin.qq.com/s/LuKFe-23Xa6CxjPyr1epcg"
    lang: "zh-CN"
key_figure: "/images/publications/2026-fresh-smoke-ozone/key-figure.jpg"
key_figure_width: 729
key_figure_height: 326
key_figure_alt: "Plots showing high hydroxyl radical concentrations early in five wildfire plumes and chemical age advancing faster than physical travel time."
key_figure_caption: "Chemistry ran fastest early in these five selected daytime plumes: inferred OH levels peaked in the first 1–2 hours, and chemical age advanced faster than travel time. Figure 1 from Jin et al. (2026), CC BY 4.0."
license_url: "https://creativecommons.org/licenses/by/4.0/"
keywords:
  - "fresh wildfire smoke"
  - "ozone photochemistry"
  - "hydroxyl radical"
  - "chemical age"
  - "VOC-limited chemistry"
  - "nitrogen oxides"
  - "chemical mechanisms"
abstract: >-
  The first 5 hours of aging in biomass burning plumes can strongly affect ozone photochemistry. We examine how volatile organic compounds (VOCs), nitrogen oxides, and nitrous acid influence hydroxyl radical, ozone, and peroxyacetyl nitrate (PAN) based on three aircraft campaigns over the United States. Our analyses reveal variable, highly elevated hydroxyl radical concentrations in the first 2 hours, resulting in evident fire-to-fire variability in VOCs oxidation and in ozone and PAN production. About 40 to 70% of the variability is explained by chemical aging. Ozone production in the plumes is usually VOC-limited for the first 2 hours and then nitrogen oxide limited downwind. Box model results for hydroxyl radical, ozone, and most VOCs, using the full, explicit Master Chemical Mechanism (MCM) mechanism, suggest no major gaps in the current best knowledge of gas-phase chemistry. However, the MCM sometimes overestimates PAN due to underestimated nitrogen oxide sinks. GEOS-Chem, a widely used chemical transport model with a reduced mechanism, generally underperforms because of incomplete VOC representation. We identify these critical pathways to guide future model development.
citation: "Jin, L., Coggon, M. M., Permar, W., Juncosa Calahorrano, J. F., Palm, B. B., Gkatzelis, G. I., Robinson, M. A., Bourgeois, I., Hall, S. R., Peischl, J., Ullmann, K., Thornton, J. A., Warneke, C., Flocke, F., Fischer, E. V., Yokelson, R. J., and Hu, L. (2026). Ozone photochemistry in fresh biomass burning smoke over the United States. Science Advances, 12(6), eads2157. https://doi.org/10.1126/sciadv.ads2157"
---

An hour after leaving the fire, some smoke plumes had already produced much more ozone than others. Why?

We compared five daytime plumes sampled during three U.S. aircraft campaigns. Research planes crossed each plume near the fire and again farther downwind. Those measurements let us follow the chemistry at the center of each plume for up to five hours.

Hydroxyl radicals (OH) react quickly with many gases in smoke. We used aircraft measurements and a chemical model to estimate how much OH the smoke encountered along the way. Its **chemical age** tells us how long it would take to accumulate the same OH exposure in ordinary air.

Our simulations suggest that the chemical clock ran fastest in the first two hours. At the center of the plumes, one hour of OH exposure was equivalent to about three to four hours in ordinary air.

{% include publication-figure.html %}

<h2 id="topic-chemical-age"><span id="why-did-ozone-form-faster-in-some-plumes">Why did ozone form faster in some plumes?</span></h2>

<ul class="publication-highlights">
  <li><strong>Sunlight gave the chemistry an early boost.</strong> When sunlight breaks down HONO, it releases OH. We estimated that this reaction produced most of the new radicals in the first hour. Later, oxygenated organic gases and ozone became more important sources.</li>
  <li id="four-findings"><strong>The chemical clock helped explain the difference.</strong> Over the first five hours, the fastest net ozone production rate was about four times the slowest. Comparing the plumes by chemical age narrowed that difference to about twofold. Chemical age also helped explain how quickly volatile organic compounds (VOCs) disappeared and how much peroxyacetyl nitrate (PAN) formed.</li>
  <li id="topic-ozone-sensitivity"><strong>What limited ozone production changed as the smoke aged.</strong> In at least two of the five plumes, conditions shifted from VOC-limited or transitional toward NOₓ-limited. In other words, the supply of nitrogen oxides (NOₓ) became more limiting than the supply of reactive organic gases. Researchers often use the ratio of formaldehyde to nitrogen dioxide (FNR) to identify these conditions in urban air. But the common threshold of 1 missed this early shift in the sampled smoke.</li>
</ul>

<h2 id="topic-model-gases"><span id="which-gases-belong-in-a-smoke-model">Which gases belong in a smoke model?</span></h2>

We tested two ways to improve our simulations. One was to describe the chemical reactions in more detail. The other was to include more of the organic gases that fires emit. **Which gases we included made the bigger difference.**

Some of those gases, including acrolein and several furanoids, react quickly with OH. Their reactions also help produce ozone and organic nitrates. With fewer than 40 VOCs, the models predicted OH concentrations up to about **50% higher** than we inferred from aircraft measurements. In two plumes where the supply of VOCs limited ozone formation, the models predicted **20%–30% too little ozone**.

With about 90 VOCs, predictions of OH, ozone and most organic nitrates came closer to the aircraft data. The model still predicted about 60% too much PAN in one of the four plumes where we measured it. It may have missed some reactions that remove nitrogen oxides.
