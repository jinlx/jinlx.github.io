---
title: "Ozone photochemistry in fresh biomass burning smoke over the United States"
display_title: "Wildfire Smoke Chemistry Runs in Fast-Forward"
summary_intro: "Two clouds of smoke have been in the air for an hour. Are they the same age? A chemist might say no."
related_title: "Rapid chemistry in fresh smoke"
quiz_links:
  - id: age
    label: "How fast do gases react in wildfire smoke?"
description: "A chemical clock helped explain why some plumes produced ozone faster than others. Including more of the gases that fires release improved the model’s predictions."
publication_date: "2026-02-06"
last_modified_at: "2026-12-26"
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
key_figure_alt: "In five smoke plumes, estimated OH concentrations peak early. In the first two hours, the modeled chemical age advances faster than the time since the smoke left the fire."
key_figure_caption: "The dashed line on the right shows where the two clocks would agree. Points above it mean that the smoke encountered more OH than it would have in ordinary air over the same time. The left panel shows how high OH levels rose early on. Figure 1 from Jin et al. (2026), CC BY 4.0."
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

Flying through the same smoke plume several times doesn’t guarantee that we’re sampling the same air. To see how the smoke changes, the crew flies farther downwind with each pass, trying to sample the same air as it drifts away from the fire.

Opportunities like this are rare. Across three U.S. aircraft campaigns, we found five plumes we could follow this way in daylight. They came from both wildfires and planned burns. In one case, we had measurements only for the first hour. In two others, the aircraft sampled smoke up to five hours old.

The smoke spread out as it traveled, so ozone concentrations alone couldn’t tell us how fast ozone was forming. We compared the extra ozone in each plume with the extra carbon monoxide, both measured relative to the surrounding air. By that measure, **ozone formed about four times as fast in one plume as in another.** Why?


<h2 id="topic-chemical-age"><span id="why-did-ozone-form-faster-in-some-plumes">What does a chemical clock measure?</span></h2>

Many gases in smoke react with a short-lived molecule called the hydroxyl radical, or OH. The more OH a plume encounters, the more its gases can change in a single hour.

Certain gases in smoke react with OH much faster than carbon monoxide does. On each pass, we checked how much of those gases remained relative to carbon monoxide. Comparing two consecutive passes let us estimate the average OH level between them.

A single average for the whole flight would have hidden an important pattern. At the center of the plumes, OH levels were generally highest in the first hour or two. They then fell at different rates from one plume to another.

We used a model to estimate how much OH the smoke encountered along the way. How long would it take to encounter that much OH in ordinary air? That’s the smoke’s **chemical age**.

Our model showed that the clock ran fastest in the first two hours. At the center of these plumes, **one hour could count as three or four** on the chemical clock.

{% include publication-figure.html %}

<p id="four-findings">How much ozone formed per hour on the chemical clock? This time the fastest rate was <strong>about twice the slowest</strong>. When we used carbon monoxide to account for dilution, chemical age explained about two-thirds of the variation in ozone enhancement. It also helped explain differences in how quickly organic gases were consumed and how fast another pollutant, PAN, formed.</p>

<h2 id="topic-ozone-sensitivity">What does smoke need to make more ozone?</h2>

Sunlight breaks apart a gas called HONO and releases OH. That can set off a chain of reactions that produces ozone. We estimate that in the first hour, HONO supplied most of the new radicals, the molecules that get these reactions going. Two to five hours after the smoke left the fire, about half the new radicals came from sunlight breaking down organic gases that contain oxygen.

Two ingredients matter for making ozone: organic gases and nitrogen oxides. In at least two plumes, more reactive organic gases could have boosted ozone production near the fire. As the smoke drifted downwind, nitrogen oxides became the ingredient in short supply. That switch could happen in about two hours.

One way to spot the switch is to compare the concentrations of formaldehyde and nitrogen dioxide. An urban rule of thumb puts the dividing line at a ratio of 1. In these plumes, the ratio was already above 1 from the start. Our analysis put the transition closer to **4 to 6**.

<h2 id="topic-model-gases"><span id="which-gases-belong-in-a-smoke-model">Which gases belong in a smoke model?</span></h2>

We tried two ways to improve the models: describe the reactions in more detail or include more of the gases that fires release. **For OH and ozone in these plumes, the choice of gases mattered more.**

Some of the gases that fires release are especially reactive. These volatile organic compounds (VOCs) use up OH in reactions that can also help make ozone. When we used a shorter list of gases, the models underestimated the ability of VOCs to remove OH by nearly half. Acrolein, 1,3-butadiene, and a family of gases called furanoids accounted for about three-quarters of that gap.

With these gases missing, the models predicted up to 50% more OH than we inferred from the aircraft data. Yet in the two plumes where ozone formation was most sensitive to VOCs, the rise in ozone relative to carbon monoxide was 20% to 30% smaller than we measured.

When we included about 90 VOCs, the detailed model generally came closer to our estimates of OH and to the ozone increase we measured. In three plumes, it also came closer to the total amount of organic nitrates. But smaller molecules made up a larger share of that total in the model than in our measurements.

PAN can carry reactive nitrogen far from a fire. In one of the four plumes with PAN measurements, even the detailed model overestimated the rise in PAN relative to carbon monoxide by about 50% to 60%.
