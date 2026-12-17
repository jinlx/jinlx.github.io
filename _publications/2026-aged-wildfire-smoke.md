---
title: "Characterizing emissions, chemistry, and health impacts of aged wildfire smoke in a western US city"
display_title: "What Happens to Wildfire Smoke After Days in the Air?"
summary_intro: "By the time the smoke reached Missoula, its chemistry had changed but pollution levels were still high."
related_title: "What aged smoke brings to a city"
quiz_links:
  - id: transport
    label: "Did smokier days always mean more ozone?"
  - id: health
    label: "How do the health risks from particles and gases differ?"
description: "Hourly ground measurements in Missoula show how multi-day wildfire smoke changed chemically, how ozone varied during the event, and where GEOS-Chem underestimated pollutants and screening-level risk estimates."
publication_date: "2026-08-07"
last_modified_at: "2026-09-11"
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
key_figure_alt: "Conceptual summary showing multi-day wildfire smoke reaching people, particle- and gas-related screening risks, and the GEOS-Chem model comparison."
key_figure_caption: "Multi-day-old smoke brought both particles and hazardous gases to Missoula, and the model underestimated many of them. This overview connects the ground observations, screening-level risk estimates, and GEOS-Chem comparison. Jin et al. (2026), CC BY 4.0."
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

Wildfire smoke drifted into Missoula, Montana, three times in September 2020. Much of it had traveled for days, though nearby fires may also have contributed. What was still in the smoke by the time people breathed it?

Large field campaigns have given us detailed measurements near fires and from research aircraft. We have fewer measurements of that kind at ground level days later. In Missoula, we compared hourly averages for 75 organic gases with local measurements of fine particles and other pollutants.

During the three smoke events, fine particle concentrations (PM₂.₅) averaged 43&nbsp;ug/m3, about seven times the local background. The highest hourly average was 120&nbsp;ug/m3.

{% include publication-figure.html %}

## What reached people on the ground?

<ul class="publication-highlights">
  <li><strong>Ground measurements showed how the smoke had changed along the way.</strong> We compared how much each gas rose above its background level. As the smoke aged, we measured less benzene and toluene for the same increase in carbon monoxide (CO). The pattern was less clear for several oxygenated gases. Toluene reacts with hydroxyl radicals (OH), so its decline helped us estimate how much OH the smoke encountered. GEOS-Chem’s estimate of OH exposure was about twice as high.</li>
  <li><strong>More smoke particles did not always mean more ozone.</strong> On days with light smoke, higher particle levels generally went with higher ozone levels. On days with heavy smoke, ozone leveled off or fell. GEOS-Chem and AIRPACT both predicted that ozone would keep rising.</li>
  <li><strong>Getting the smoke timing right was not enough.</strong> GEOS-Chem reproduced the timing of the first two smoke events but underestimated many ground-level pollutants and the resulting screening-level risk estimates.</li>
</ul>

## Which pollutants contributed most to long-term health risks?

To estimate an upper bound on lifetime cancer risk, we assumed a smoke season like 2020’s every year for 70 years. Fine particles (PM₂.₅) accounted for about **90% of the estimated excess cancer risk**.

For chronic noncancer hazards, we used average exposure over a year. Hazardous gases, especially acrolein and formaldehyde, accounted for **nearly 90% of the hazard index**. These estimates don’t tell us how many people got sick.
