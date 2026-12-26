---
title: "Characterizing emissions, chemistry, and health impacts of aged wildfire smoke in a western US city"
display_title: "What Are We Breathing Hundreds of Miles From a Wildfire?"
summary_intro: "By the time wildfire smoke reached a town in Montana, much of it had traveled for days. Along the way, chemical reactions had used up some gases and produced others."
related_title: "What reaches people far from a fire"
quiz_links:
  - id: transport
    label: "Did smokier days always mean more ozone?"
  - id: health
    label: "How do the health risks from particles and gases differ?"
description: "Ground measurements in Montana showed what remained in wildfire smoke after days in the air and why a model could get the timing right but miss how much pollution people breathed."
publication_date: "2026-08-07"
last_modified_at: "2026-12-26"
authors:
  - name: "Lixu Jin"
    citation_name: "Jin, Lixu"
    orcid: "https://orcid.org/0000-0003-1346-5352"
  - name: "Lu Tan"
    citation_name: "Tan, Lu"
  - name: "Damien T. Ketcherside"
    citation_name: "Ketcherside, Damien T."
  - name: "Vanessa Selimovic"
    citation_name: "Selimovic, Vanessa"
  - name: "Keri Nauman"
    citation_name: "Nauman, Keri"
  - name: "Robert J. Yokelson"
    citation_name: "Yokelson, Robert J."
    orcid: "https://orcid.org/0000-0002-8415-6808"
  - name: "Lu Hu"
    citation_name: "Hu, Lu"
    orcid: "https://orcid.org/0000-0002-4892-454X"
journal: "Atmospheric Chemistry and Physics"
publisher: "Copernicus Publications"
issn: "1680-7316"
volume: "26"
issue: "15"
first_page: "11047"
last_page: "11066"
pagination: "11047–11066"
doi: "10.5194/acp-26-11047-2026"
paper_url: "https://doi.org/10.5194/acp-26-11047-2026"
data_url: "https://doi.org/10.5281/zenodo.18209324"
code_url: "https://github.com/jinlx/Aged-wildfire-smoke-emission-chemistry-health"
code_archive_url: "https://doi.org/10.5281/zenodo.21703742"
supplement_url: "https://doi.org/10.5194/acp-26-11047-2026-supplement"
media:
  - label: "Forbes"
    url: "https://www.forbes.com/sites/lauriewinkless/2026/08/31/wildfires-have-left-the-forest-and-moved-into-the-city/"
  - label: "Montana Public Radio"
    url: "https://www.mtpr.org/montana-news/2026-08-28/why-does-wildfire-season-smell-like-this"
summary_slug: "2026-aged-wildfire-smoke"
key_figure: "/images/publications/2026-aged-wildfire-smoke/key-figure.png"
key_figure_width: 600
key_figure_height: 518
key_figure_alt: "Smoke reaching a community. Fine particles accounted for most of the estimated excess cancer risk. Gases accounted for most of the hazard index for other long-term effects."
key_figure_caption: "Orange shows the share from particles and blue the share from gases. The estimate of 100 extra cancer cases per million people assumes repeated smoke seasons. A hazard index (HI) of 3 does not mean anyone was three times as likely to get sick. Jin et al. (2026), CC BY 4.0."
license_url: "https://creativecommons.org/licenses/by/4.0/"
keywords:
  - "aged wildfire smoke"
  - "volatile organic compounds"
  - "ozone"
  - "PM2.5"
  - "health risk screening"
  - "GEOS-Chem"
  - "Missoula"
abstract: >-
  We report hourly surface observations of PM₂.₅, CO, NOₓ, O₃, and 75 speciated VOCs in Missoula, Montana, during a strong smoke event in 2020. This study tests our current understanding of wildfire emissions, chemistry, and health effects as implemented in the GEOS-Chem chemical transport model. Three-or-more-day-old smoke transported from California and the Pacific Northwest increased CO, PM₂.₅, and total measured VOCs by factors of 2–8, with hourly maxima of 800 ppb, 120 µg m⁻³, and 85 ppb, respectively. In contrast, NOₓ levels were not elevated compared to the urban background. O₃ showed a non-monotonic response to wildfire smoke: MDA8 O₃ increased under light smoke but flattened or declined when PM₂.₅ exceeded ∼ 30–40 µg m⁻³, a feature that GEOS-Chem failed to reproduce. A 2020-style wildfire season recurring annually would yield an excess lifetime cancer risk of 100-in-1 million or approximately 7 times the non-smoke baseline. The chronic non-cancer hazard index (HI) would reach 3.0, indicating appreciable potential for chronic non-cancer effects. About 90 % of cancer risks are from PM₂.₅ whereas non-cancer risks are dominated by formaldehyde, benzene, acrolein, and acetaldehyde. GEOS-Chem captured major smoke intrusions but underestimated CO, PM₂.₅, and VOCs by 30 %–90 %. These model biases propagate to health metrics, with GEOS-Chem underestimating smoke-attributable cancer risk by ∼ 40 % and chronic HI by ∼ 10 times. We attribute the model errors to underpredicted fire emissions and unrepresented VOC chemistry, which together led to an overestimation of OH and insufficient secondary production.
citation: "Jin, L., Tan, L., Ketcherside, D. T., Selimovic, V., Nauman, K., Yokelson, R. J., and Hu, L. (2026). Characterizing emissions, chemistry, and health impacts of aged wildfire smoke in a western US city. Atmospheric Chemistry and Physics, 26, 11047–11066. https://doi.org/10.5194/acp-26-11047-2026"
---

On September 8, 2020, winds swept smoke from Oregon and California west over the Pacific. Then the wind turned. The smoke drifted back inland, mixing with smoke from other fires. By September 11, satellites could see a long ribbon of smoke stretching into western Montana.

That was the heaviest of three waves of smoke to reach Missoula that month. Nearby fires may have added to the mix. During smoky hours, fine particles (PM₂.₅) averaged 43&nbsp;ug/m3, **about seven times the usual local level**. The highest hourly reading was 120&nbsp;ug/m3.

On September 20, rain washed many of the particles out of the air. Carbon monoxide and furan, two gases released by fires, were still elevated.

That’s why we used several clues to tell when smoke reached the ground. We compared satellite maps of smoke overhead with ground measurements of particles and gases. In all, we tracked 75 organic gases hour by hour.

<h2 id="topic-emission-ratios"><span id="what-reached-people-on-the-ground">Could we still tell what the fires had released?</span></h2>

As smoke spreads out, gas concentrations fall. But gases can also disappear in chemical reactions. How could we tell the difference?

We tracked two gases that fires release together: benzene and toluene. Both react with a molecule called OH, but toluene reacts faster. As smoke encounters more OH, less toluene remains relative to benzene. We used that changing ratio as a **chemical clock**.

For the heaviest wave of smoke, we worked backward to estimate how much benzene and toluene the fires had released for every unit of carbon monoxide. Both estimates came within about 20% of earlier aircraft measurements near fires.

There’s a catch. We had to assume a starting ratio of toluene to benzene, so this wasn’t a fully independent check. And the clock works less well for gases that react quickly or keep forming as smoke travels. Methanol and formaldehyde, for example, declined more slowly than expected relative to carbon monoxide. Chemical reactions along the way may have replaced some of what was lost.

<h2 id="topic-ozone">Did thicker smoke mean more ozone?</h2>

In light smoke, ground-level ozone generally rose as fine particle levels increased. In heavier smoke, **ozone leveled off or fell**, as earlier studies have also found. Two air quality models, GEOS-Chem and AIRPACT, both predicted that ozone would keep rising.

We saw the same problem at sites in Oregon and Washington. In heavy smoke, AIRPACT predicted that ozone would keep rising even as measured levels fell.

<h2 id="topic-model-test"><span id="why-did-the-model-predict-too-little-of-some-gases">Could we improve the model by changing the emissions?</span></h2>

GEOS-Chem got the timing of the first two waves right but predicted too little of many gases. The fires likely released more gas than the model assumed, and the model used up some gases too quickly. In the simulation, the smoke encountered about twice as much OH as we inferred from ground measurements.

We tripled the model’s wildfire emissions of carbon monoxide and volatile organic compounds (VOCs). Predictions for several gases improved. The model now overestimated OH exposure by about 30%, but it still predicted too little formaldehyde and several other gases.

The model’s fine particle estimates went from **30% too low to 80% too high**. Why would changing gas emissions affect particles? In this version of GEOS-Chem, the more carbon monoxide a fire releases, the more material the model assumes is available to form organic particles. Raising emissions alone couldn’t get both the gases and the particles right.

<h2 id="topic-health"><span id="which-pollutants-contributed-most-to-long-term-health-risks">What would we miss if we only tracked particles?</span></h2>

Imagine living through a smoke season like this one every year for 70 years. We used that scenario to estimate an upper limit on the extra lifetime cancer risk from smoke. Fine particles accounted for **about 90% of that estimate**.

For long-term effects other than cancer, we compared annual average exposure with health benchmarks. Hazardous gases, especially acrolein and formaldehyde, accounted for **nearly 90% of the resulting hazard index**.

{% include publication-figure.html %}

<p id="four-findings">The version of GEOS-Chem we tested left out acrolein. That one gas accounted for <strong>more than half of the chronic noncancer hazard index</strong> we estimated from ground measurements.</p>

Using the original model predictions instead of measured concentrations gave us a hazard index only one-tenth as high. The estimated extra lifetime cancer risk was about 40% lower. These estimates reflect one season in one city. They don’t tell us how many people got sick.
