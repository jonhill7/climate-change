/* Notes for every inferred (not directly measured) figure on the page.
   Each note says how the value is inferred, why it is believed to be accurate,
   and the strongest specific reasons to be skeptical of it.
   Markup: any element with data-inf="<key>" opens the note on hover, click or tap. */
window.INFERRED = {
  /* ---------- Generic notes (legend and data table) ---------- */
  "g-rec": {
    kind: "rec", title: "Reconstructed values",
    how: "Natural archives record the climate indirectly. Ice traps air bubbles, tree rings grow wider or denser in warm summers, shells and corals take up chemicals in proportions that depend on water temperature, and pollen shows which plants grew. Scientists calibrate each archive against the period where it overlaps with instruments, date its layers, and translate it into a climate value.",
    trust: [
      "Different archives (ice, trees, corals, sediments, boreholes, glacier lengths) rest on different physics and chemistry, yet tell broadly the same story.",
      "Where reconstructions overlap with instruments, they can be checked, and the calibration can be tested on data held back from the fit.",
      "Large, slow changes such as ice ages are far bigger than the errors, so their size and timing are not in doubt.",
    ],
    doubt: [
      "Calibration assumes the archive responded to climate in the past the same way it does today, which cannot be tested directly.",
      "Most archives blend decades to millennia into each value, so short spikes and dips can be flattened or lost entirely.",
      "Many proxies record one season or one region, so treating them as annual global averages adds error that is hard to size.",
      "Dating errors from decades to thousands of years blur comparisons between records and can make real events look smaller when records are averaged.",
    ],
  },
  "g-est": {
    kind: "est", title: "Estimated values",
    how: "These numbers are calculated rather than read from an instrument. They combine measured inputs (gas concentrations, temperatures, satellite data) with physics and climate models, then are checked against observations.",
    trust: [
      "The underlying physics (how gases absorb infrared, how energy is conserved) is tested in laboratories and measured from space.",
      "Several independent groups and methods produce overlapping answers.",
      "Published ranges are meant to include the known uncertainties, and they are revised as new data arrive.",
    ],
    doubt: [
      "Models share assumptions and code heritage, so agreement between them is not fully independent evidence.",
      "Some inputs, especially aerosol and cloud effects, are uncertain, and the outputs inherit that uncertainty.",
      "Estimates are usually tuned or checked against the same observed record they are later used to explain, which risks circular reasoning.",
    ],
  },
  "g-proj": {
    kind: "proj", title: "Projected values",
    how: "Projections run assumed future emissions through climate models and simpler emulators that are constrained by past observations. They answer \"if emissions follow this path, how much warming is likely?\" and say nothing about which path people will choose.",
    trust: [
      "Projections made since the 1970s have mostly matched the warming that followed, once the emissions that actually happened are fed in.",
      "The core relationship (warming roughly in proportion to total CO₂ emitted) appears in simple physics, complex models and the observed record.",
    ],
    doubt: [
      "Future emissions depend on economics, technology and politics, which no physical model can predict.",
      "Models share known biases, such as failing to reproduce some observed regional patterns, which could affect future warming.",
      "Processes left out of most models (permafrost carbon, ice-sheet collapse) mean ranges could be too narrow, in either direction for some processes.",
    ],
  },

  /* ---------- Carbon dioxide ---------- */
  "co2-ice": {
    kind: "rec", title: "CO₂ before 1958 (about 278–280 ppm in 1750)",
    how: "As snow piles up on ice sheets it compacts into ice and seals off small bubbles of air. Scientists drill cores, date the layers, crush or melt samples in a vacuum and measure the CO₂ in the released air. The CO₂ itself is measured directly: it is real old air. What is inferred is the age of the air and how faithfully the bubbles kept the original value. Most of the 1750–1958 curve comes from Law Dome in Antarctica, where snow falls fast, so bubbles seal within about a decade.",
    trust: [
      "Law Dome's youngest ice and the air in its overlying snow (firn) overlap with direct air measurements from Mauna Loa, the South Pole and Cape Grim, and match them to within about 1 ppm.",
      "Cores from different Antarctic sites, drilled by different teams (Law Dome, WAIS Divide, Dronning Maud Land, South Pole), agree within a few ppm for the last 1,000 years.",
      "Law Dome is detailed enough to show a small CO₂ dip of about 7 ppm around 1600, so a decades-long rise or fall of more than a few ppm would show up.",
      "Carbon isotopes in the same bubbles shift in the way fossil and land carbon would shift them, which fits independent emissions records.",
    ],
    doubt: [
      "Fossil leaves grow fewer breathing pores (stomata) when CO₂ is high. Some stomata studies (for example Wagner and colleagues, 1999 and 2002) found CO₂ swings of 10–30 ppm over centuries, larger than the ice shows. That would mean ice cores smooth more than claimed. Critics answer that stomata also respond to light, water and local CO₂ near the forest floor, and the calibration spread is wide.",
      "Over 90,000 chemical measurements of air from 1812–1961, compiled by Ernst-Georg Beck (2007), show values of 300–400+ ppm, including a peak in the early 1940s. The usual answer is that these were taken near the ground in cities, fields and labs, where CO₂ varies wildly, with methods far less precise than modern ones. No ocean or isotope record shows a 1940s spike, and a rise and fall of that size within a decade has no known carbon source or sink.",
      "Greenland ice gives CO₂ values that are too high and erratic, because carbonate dust and organic matter react in the ice. This shows ice can alter its trapped air under some conditions. Antarctica has far less dust, which is why its cores are used, but it shows the assumption has to be checked site by site.",
      "Zbigniew Jaworowski argued in the 1990s that cracking and chemical exchange during drilling deplete CO₂ in cores. Later studies found no such bias in cores drilled and stored by different methods, but his critique is the main historic objection.",
    ],
    net: "For the last few centuries this is one of the tightest reconstructions in climate science. The real 1750 value might be 275 or 285 ppm, but nothing suggests it was near today's levels.",
  },
  "co2-800k": {
    kind: "rec", title: "CO₂ between about 180 and 300 ppm over 800,000 years",
    how: "The same bubble method as the recent record, but using deep cores from very dry parts of Antarctica, chiefly EPICA Dome C (back to 800,000 years) and Vostok (420,000). Snow falls so slowly there that bubbles take thousands of years to seal off, so each sample is an average over several centuries, and the gas is thousands of years younger than the ice around it.",
    trust: [
      "Cores from Dome C, Vostok, Dome Fuji, Dronning Maud Land and Taylor Dome agree within a few ppm where their ages overlap, despite different sites, snowfall rates and labs.",
      "The CO₂ swings line up with independent evidence of ice ages from ocean sediments, which have nothing to do with ice-core air.",
      "Ocean-chemistry proxies (boron isotopes in plankton shells) give similar glacial and interglacial values, with larger error bars.",
      "Even a brief spike is not completely hidden. A 100 ppm spike lasting 50 years, spread across a 1,000-year average, would still lift that stretch by about 5 ppm, and no such bumps appear.",
    ],
    doubt: [
      "At Dome C the averaging window is centuries long. A spike that lasted only a few decades could be reduced to a bump within measurement noise, so the record cannot rule out short excursions above 300 ppm.",
      "Over hundreds of thousands of years, CO₂ may slowly diffuse within deep ice, smoothing the oldest parts of the record further.",
      "The gap between the age of the gas and the age of the ice (several thousand years in glacial periods) is modelled, not measured, so timing comparisons with temperature carry errors of centuries.",
    ],
    net: "Solid for the long-term range. Less certain for whether brief natural spikes ever happened, though a spike that big would need a huge carbon source that switched on and off within decades, and nothing natural is known to do that.",
  },
  "co2-deep": {
    kind: "rec", title: "CO₂ highest in at least 2 million years; Pliocene comparison",
    how: "Before 800,000 years ago there is almost no continuous ice. Scientists use ocean-sediment proxies: boron isotopes in the shells of tiny plankton (which record seawater acidity, and so CO₂), carbon isotopes in algal fats (alkenones), plus fossil leaf stomata and soil carbonates. Patches of very old \"blue ice\" in Antarctica's Allan Hills give snapshots back to about 2.7 million years, all below about 300 ppm.",
    trust: [
      "Several unrelated proxy types give similar values for the last few million years.",
      "Boron-isotope CO₂ matches ice-core CO₂ where they overlap in the last 800,000 years.",
      "The old blue-ice samples, although not a continuous record, are direct air and fall within the same range.",
    ],
    doubt: [
      "Each proxy point has uncertainty of roughly ±30 to ±100 ppm, and points are often tens of thousands of years apart. A 2-million-year maximum is a statement about a sparse, noisy record.",
      "Boron estimates depend on assumptions about seawater chemistry long ago; alkenone estimates depend on algal growth rates and cell sizes. Different assumptions move results by tens of ppm.",
      "The Pliocene comparison (CO₂ about 360–420 ppm, 2.5–4 °C warmer) mixes a world that had millions of years to reach equilibrium with today's world, and the geography (ocean gateways, ice sheets, mountains) was different, so the warmth was not caused by CO₂ alone.",
    ],
    net: "Highly likely that today's CO₂ is unusual on a multi-million-year scale, but the exact numbers for the deep past have wide error bars.",
  },

  /* ---------- Past temperatures ---------- */
  "paleo-temp": {
    kind: "rec", title: "Temperatures of past climates",
    how: "Each row combines many proxies. Ocean temperatures come from the chemistry of plankton shells (magnesium/calcium, oxygen isotopes), algal fats (alkenones, TEX86) and the species mix of plankton. Land temperatures come from pollen, lake sediments, cave formations and noble gases in groundwater. The records are dated, averaged into a global value, and often combined with climate models (data assimilation). The IPCC then assesses the spread of published estimates.",
    trust: [
      "Different proxy types with different chemistry give overlapping answers for the big events: the last ice age was several degrees colder, and the mid-Pliocene was warmer.",
      "Physically consistent evidence supports the size of these changes: ice-age sea level was about 120 m lower, which needs a large cooling to grow that much ice.",
      "The IPCC ranges are deliberately wide to cover disagreements between methods.",
    ],
    doubt: [
      "Estimates of the last ice age disagree more than one range suggests. Tierney and colleagues (2020) found about −6.1 °C; Annan and colleagues (2022) found about −4.5 °C; older estimates were near −3 to −4 °C. The method matters a lot.",
      "There is a known \"Holocene temperature conundrum\". Proxies such as Marcott (2013) and Kaufman (2020) show a warm period about 6,500 years ago followed by cooling, but models show steady warming. Some later work (Bova 2021, Osman 2021) argues the proxies mostly record summer warmth, and that the annual average was cooler then than in 1850–1900. If so, the Holocene \"warm peak\" in this chart may not have existed.",
      "Last-interglacial estimates (125,000 years ago) suffer from dating uncertainty, so records that peaked at different times may be averaged as if simultaneous, which can understate or overstate the peak.",
      "Every row is an average over centuries to millennia. A short warm spike would be smoothed away, so these are not like-for-like with a 10-year modern average.",
    ],
    net: "The direction and rough size of the big changes are well supported. Precise values, especially for the warm Holocene and the ice-age cooling, are genuinely contested.",
  },
  "paleo-rate": {
    kind: "rec", title: "Rates of past change and \"warmest in 100,000 years\"",
    how: "The rate comparisons divide a reconstructed change by the time it took. Leaving the last ice age, global reconstructions (such as Shakun and colleagues, 2012) show about 6 °C over about 10,000 years. The \"fastest in 2,000 years\" finding uses tree rings, corals and ice layers that can be dated to the year. \"Warmest in 100,000 years\" compares today's warmth with reconstructions of the warm period about 6,500 years ago and the last interglacial about 125,000 years ago.",
    trust: [
      "For the last 2,000 years, records with annual layers allow rates over 50 years to be compared fairly.",
      "The deglacial warming is recorded in many independent archives and its total size and duration are well established.",
      "Today's warming is driven by CO₂ that stays in the air for centuries, so it is unlikely to be a short spike that would be smoothed away in a future proxy record.",
    ],
    doubt: [
      "Rapid natural jumps did happen regionally. During the last ice age, Greenland warmed 8–16 °C within a few decades many times (Dansgaard–Oeschger events). Whether any global rapid changes are hidden in smoothed records cannot be fully ruled out.",
      "The deglacial rate is an average over a smoothed reconstruction; individual centuries could have been faster than 0.1 °C per century.",
      "\"Warmest in 100,000 years\" compares a recent decade with multi-century averages from the past, and depends on the contested Holocene peak (see the past-climates chart). If that peak was higher than thought, the claim weakens; if lower, it strengthens.",
    ],
  },
  "pages2k": {
    kind: "rec", title: "Medieval warmth was regional; today's warming is 98% global",
    how: "The PAGES 2k Consortium gathered about 700 records (tree rings, corals, ice cores, lake and marine sediments) from all continents and oceans. Neukom and colleagues (2019) used several statistical methods to map when each region was warmest over the last 2,000 years. They found the warmest 51-year period occurred in the late 20th century across more than 98% of the globe, while earlier warm and cold periods peaked at different times in different places.",
    trust: [
      "Seven different statistical methods gave the same pattern.",
      "Independent evidence, including borehole temperatures and glacier advances and retreats, supports regionally scattered medieval warmth and a globally coherent modern warming.",
      "The data and code are public, so the result has been reproduced and tested.",
    ],
    doubt: [
      "Tree-ring reconstructions show a \"divergence problem\": since about 1960, some high-latitude tree-ring series stopped tracking measured warming. If trees under-record warmth now, they may have under-recorded medieval warmth too.",
      "Regression methods tend to shrink past variability toward the calibration-period mean (shown statistically by von Storch and colleagues, 2004, and McShane and Wyner, 2011). Reconstructed past swings may be too small, making the present look more exceptional than it is.",
      "Choosing records that correlate well with modern temperatures can bias reconstructions toward a flat past and a sharp recent rise. PAGES 2k tested this, but screening choices remain a common criticism.",
      "Records are sparse in the Southern Hemisphere, the tropics and the open ocean, so \"98% of the globe\" relies on interpolation in many grid cells. Compilations such as Lüning and colleagues (2019) argue many local records show medieval warmth.",
    ],
  },

  /* ---------- Human factors ---------- */
  "emissions": {
    kind: "est", title: "Greenhouse gas emissions by gas",
    how: "Emissions are not measured at the smokestack. Fossil CO₂ is calculated from national energy statistics (how much coal, oil and gas was sold) times the carbon in each fuel. Land-use CO₂ comes from bookkeeping models of deforestation and regrowth. Methane, nitrous oxide and fluorinated gases come from inventories of farms, landfills, pipelines and industry. Everything is converted into CO₂-equivalent using each gas's 100-year warming potential.",
    trust: [
      "Fossil fuel sales are taxed and tracked closely, so fossil CO₂ is known to about ±5%.",
      "The atmosphere gives a check: the measured yearly rise in CO₂, plus what oceans and land absorb, adds up to roughly the calculated emissions.",
      "Satellites and air sampling (\"top-down\" estimates) give independent checks of methane and other gases.",
    ],
    doubt: [
      "National statistics are revised. In 2015 China revised its coal consumption upward by over 10% for earlier years, a reminder that official numbers can be wrong.",
      "Land-use CO₂ is uncertain by about ±50%.",
      "Methane inventories disagree with satellite and air measurements. The International Energy Agency estimates oil and gas methane emissions are about 70% higher than governments report.",
      "Converting to CO₂-equivalent with a 100-year factor is a choice. Over 20 years methane warms about three times more per tonne than the 100-year factor implies, so the size of each slice depends on the time frame chosen.",
    ],
  },
  "erf": {
    kind: "est", title: "Radiative forcing (how hard each factor pushes)",
    how: "For greenhouse gases, forcing is calculated by running measured concentrations through detailed radiative transfer codes that track how each wavelength of infrared is absorbed, then adding quick atmospheric adjustments estimated with climate models. Aerosol, ozone, land-use, solar and volcanic forcings rely more heavily on models and reconstructed histories. The IGCC updates the IPCC method each year.",
    trust: [
      "Radiative transfer codes are tested against laboratory spectra and against what satellites and surface instruments see. Surface instruments have measured the CO₂ effect growing directly (Feldman and colleagues, 2015).",
      "Satellites have detected the decline in outgoing infrared at greenhouse-gas wavelengths and an increasing total forcing (Harries 2001; Kramer and colleagues, 2021).",
      "CO₂ forcing is known to about ±12%, which is small compared with its size.",
    ],
    doubt: [
      "The \"effective\" adjustments added on top of the basic physics come from climate models, and models differ.",
      "Aerosol forcing is very uncertain (see the aerosols note), and because it offsets greenhouse forcing, the net human total inherits that uncertainty.",
      "The 1750 baseline depends on ice-core concentrations and reconstructed solar and volcanic histories.",
      "The forcing chart looks precise because it shows central values; the 5–95% ranges in the bar chart are the honest picture.",
    ],
  },
  "aerosol": {
    kind: "est", title: "Aerosol cooling",
    how: "Aerosol forcing combines emission inventories of sulfur dioxide, soot and other particles; satellite measurements of how hazy the air is and how bright clouds are; and climate models that calculate how particles reflect sunlight and change clouds. The cloud part (aerosols make clouds brighter and possibly longer-lived) is the hardest and contributes most of the uncertainty.",
    trust: [
      "The cooling effect is clear in natural experiments: ship tracks brighten clouds, volcanic eruptions cool the planet, and cleaner shipping fuel after 2020 was followed by measurably dimmer clouds over shipping lanes.",
      "Satellite and model estimates broadly overlap, and a large review (Bellouin and colleagues, 2020) combined several independent lines of evidence.",
    ],
    doubt: [
      "The range is wide: from about −0.4 to −2.0 W/m² in recent assessments. That is a factor of five.",
      "Bjorn Stevens (2015) argued from early 20th-century warming that aerosol forcing cannot be stronger than about −1.0 W/m², which is at the weak end of the IPCC range.",
      "Aerosol strength and climate sensitivity trade off: a strong aerosol cooling plus high sensitivity, or weak aerosol cooling plus low sensitivity, can both reproduce the historical temperature record. That makes aerosols the main reason sensitivity is hard to pin down from history alone.",
      "The \"hidden 0.3–0.5 °C\" figure is a central estimate; the IPCC's likely range for cooling from non-greenhouse human factors runs from 0.0 to 0.8 °C.",
    ],
  },

  /* ---------- Natural factors ---------- */
  "tsi-recon": {
    kind: "rec", title: "Solar output before satellites (and how satellites are stitched)",
    how: "Satellites have measured total solar irradiance since 1978, but no single instrument has lasted the whole period, so the record is a composite of overlapping instruments. Before 1978, irradiance is reconstructed from sunspot counts and bright solar areas (faculae), extended further back with radioactive isotopes (carbon-14 and beryllium-10) that cosmic rays make in the atmosphere, which vary with solar activity.",
    trust: [
      "Physical models that build irradiance from observed sunspots and faculae reproduce the satellite-era measurements closely.",
      "Sunspots and cosmogenic isotopes are independent records that agree on the timing of solar highs and lows.",
      "Observations of Sun-like stars suggest the Sun's long-term changes are small.",
    ],
    doubt: [
      "The satellite composites disagree. The ACRIM composite shows irradiance rising from 1986 to 1996; the PMOD composite shows no rise. The difference comes from how the 1989–1991 gap between instruments is bridged. The IPCC-recommended data are closer to PMOD.",
      "Reconstructions of how much dimmer the Sun was in the Maunder Minimum (1645–1715) range from about 0.1 W/m² to about 6 W/m² (Shapiro and colleagues, 2011). Most recent work favours the small end, but this is a judgement about which models to trust.",
      "The sunspot record itself was recalibrated in 2015, which removed an apparent 20th-century \"grand maximum\". That was a correction, but it shows the long-term record depends on choices about old observers.",
      "Connolly, Soon and colleagues (2021) listed 16 solar reconstructions and found that some, combined with rural-only temperature records, could explain much of Northern Hemisphere warming. Mainstream researchers reply that the high-variability reconstructions are outdated and that the cooling stratosphere rules out a solar cause.",
    ],
  },
  "volc-recon": {
    kind: "rec", title: "Volcanic haze before satellites",
    how: "Before 1979, stratospheric haze is reconstructed mainly from sulfate layers in Greenland and Antarctic ice cores. Sulfate deposited on both ice sheets points to a tropical eruption whose haze spread globally. The amount deposited is converted into haze thickness using relationships calibrated on well-observed eruptions such as Pinatubo, cross-checked with ground measurements of sunlight, brightness during lunar eclipses and historical accounts.",
    trust: [
      "Large eruptions such as Krakatoa (1883) are documented by direct sunlight measurements and many observers, and match the ice-core signals.",
      "Ice-core timing has been tightened to within a year or two by matching to tree-ring cooling events (Sigl and colleagues, 2015).",
      "Volcanic forcing averages out over decades, so errors in it matter little for the long-term trend.",
    ],
    doubt: [
      "Converting sulfate on ice into global haze has uncertainty of roughly a factor of two for individual eruptions, because the height, latitude and season of each eruption change how much reaches the poles.",
      "Small eruptions can be missed entirely, and two eruptions close together can be merged.",
      "The quiet volcanic period of about 1920–1960 matters for explaining early 20th-century warming, so errors here affect how much of that warming is put down to natural causes.",
    ],
  },
  "ohc": {
    kind: "rec", title: "Ocean heat gained since 1971 (about 500 zettajoules)",
    how: "Ocean heat content is calculated from millions of temperature profiles. Since about 2005, roughly 4,000 Argo floats have measured the top 2,000 m worldwide. Before that, the data came from ships: bottles, electronic probes and expendable bathythermographs (XBTs), concentrated on shipping routes and in the Northern Hemisphere. Statistical mapping fills the gaps, and the deep ocean below 2,000 m is estimated from repeated research-ship sections about once a decade.",
    trust: [
      "Several groups (in China, the US, Japan and Europe) using different gap-filling methods find similar long-term increases.",
      "Sea-level rise from water expanding as it warms, measured by satellites and gravity missions, matches the heat gain.",
      "Year-to-year changes in Earth's energy imbalance seen by the CERES satellites match changes in ocean heat.",
    ],
    doubt: [
      "XBT probes needed large corrections for how fast they fall. Before these corrections (around 2008), ocean records showed an apparent warm bump in the 1970s–80s that turned out to be an instrument artefact. Corrections that large show how sensitive the early record is.",
      "Before Argo, much of the Southern Ocean was barely sampled, so a large share of the early estimate is statistical infilling.",
      "The deep ocean below 2,000 m (about half the ocean's volume) is sampled rarely, so its contribution is uncertain.",
      "The CERES satellites cannot measure the absolute energy imbalance precisely, so their level is anchored to ocean heat data. Only the changes over time are an independent check.",
      "A widely publicised 2018 estimate of ocean warming based on atmospheric oxygen had an error and was retracted, a reminder that big numbers here are hard to get right.",
    ],
  },
  "sea-recon": {
    kind: "rec", title: "Global sea level before 1993",
    how: "Before satellite altimetry began in 1993, global sea level is reconstructed from a few hundred tide gauges, mostly in Europe, North America and Japan. Each gauge is corrected for the land moving up or down (from the rebound of land after the ice age, using models and, since the 1990s, GPS), and the gaps between gauges are filled using spatial patterns learned from the satellite era.",
    trust: [
      "Several long gauges, such as Amsterdam, Brest and Stockholm, show the rise on their own, without any global averaging.",
      "Since 2005 the sea-level budget closes: thermal expansion (Argo floats) plus melting ice (gravity satellites) plus land water add up to the rise satellites see.",
      "Independent reconstructions all show a 20th-century rise and a faster rate today.",
    ],
    doubt: [
      "Reconstructions of the 20th-century rate disagree: about 1.1–1.2 mm per year (Hay 2015; Dangendorf 2017) versus about 1.7 mm per year (Church and White 2011). How much the rate has \"tripled\" depends on which one you use.",
      "Corrections for land moving vertically are model-based and can be as large as the signal at some gauges.",
      "Sea level has multidecadal swings (some studies suggest a cycle of about 60 years), and with few gauges, these can make acceleration look larger or smaller depending on the start and end dates.",
      "The early satellite record (TOPEX-A, 1993–1998) was later corrected for instrument drift, which increased the calculated acceleration. The correction is well supported by comparisons with tide gauges, but critics point out that adjustments went in the direction of more acceleration.",
    ],
  },

  /* ---------- Attribution ---------- */
  "attribution": {
    kind: "est", title: "How much warming is human-caused",
    how: "Three methods are used. The Global Warming Index fits the observed temperature record with the warming expected from human and natural forcing, letting the data set how much each contributes. Optimal-fingerprint regression scales the spatial and time patterns of warming simulated by climate models for each cause until they best match observations. Constrained kriging starts with model results and updates them statistically with observations. The human-induced warming rate (about 0.27 °C per decade recently) is the slope of the human part, not of the raw temperature record.",
    trust: [
      "The three methods differ in assumptions, yet agree within about 0.1 °C.",
      "The natural forcings (Sun and volcanoes) are small and themselves largely measured since the 1970s, so there is little room for a large natural contribution to the trend.",
      "Physical fingerprints independent of the statistics (stratospheric cooling, more warming at night, extra infrared measured at CO₂ wavelengths) point the same way.",
      "Total human-induced warming matches observed warming without needing an unknown extra factor.",
    ],
    doubt: [
      "All three methods use climate models to estimate how much the climate varies on its own. If models underestimate slow natural variability, the human signal will look more certain than it is. Laepple and Huybers (2014) found models underestimate ocean temperature variability at multi-decade to century scales, compared with proxies.",
      "Ross McKitrick (2021) argued the regression method at the core of optimal fingerprinting was used in a way that does not guarantee unbiased results. Later work, using corrected methods, found the main conclusions held, but the debate shows the statistics are not trivial.",
      "The methods depend on the forcing history, including the uncertain aerosol forcing and the solar reconstructions (see those notes). A different solar record would change the split.",
      "The methods are fitted to the same observed record they explain, so agreement with observations is partly built in.",
    ],
    net: "The human share being roughly all of the warming is robust to the choice of method. The precise split, and especially the recent rate, are more sensitive to assumptions.",
  },
  "species": {
    kind: "est", title: "Warming by emitted substance",
    how: "This takes each emitted substance and calculates all the warming or cooling it leads to, including indirect effects. For example, methane emissions also make ozone and stratospheric water vapour, and nitrogen oxides shorten methane's lifetime. A simple climate model (emulator), calibrated to complex models and observations, turns these into temperature.",
    trust: [
      "It is consistent with the concentration-based forcing estimates and with the total observed warming.",
      "The chemistry links (methane to ozone, sulfur to sulfate) are well established in laboratory and field studies.",
    ],
    doubt: [
      "Assigning indirect effects to a single emitted substance involves choices, especially for ozone and methane, where several substances interact.",
      "The cooling from sulfur dioxide and the effects of carbon monoxide and VOCs inherit the large aerosol and chemistry uncertainties.",
      "The result is only as good as the emulator, which is itself tuned to models.",
    ],
  },
  "internal-var": {
    kind: "est", title: "Natural ups and downs within the climate (±0.2 °C)",
    how: "Internal variability is the climate's own fluctuations, such as El Niño and slow ocean cycles, without any outside push. Its likely contribution to warming since 1850–1900 is estimated from long climate-model simulations with no forcing changes, and from the leftover variability in observations after the forced trend is removed.",
    trust: [
      "Models reproduce El Niño and other observed cycles reasonably well.",
      "Ocean heat content is rising, which rules out the surface warming simply by taking heat from the ocean.",
    ],
    doubt: [
      "Instrumental records cover only two or three cycles of a 60–70 year ocean rhythm, too short to pin down its true size.",
      "Some proxy comparisons suggest models underestimate natural variability over multiple decades and centuries (Laepple and Huybers, 2014). If true, ±0.2 °C may be too narrow.",
      "The debate runs both ways: other researchers (for example Mann and colleagues, 2020) argue the Atlantic \"cycle\" is mostly a response to volcanic and pollution forcing, not an internal oscillation at all.",
    ],
  },
  "hunga": {
    kind: "est", title: "Hunga Tonga eruption forcing",
    how: "The water vapour itself is measured by satellite (NASA's Microwave Limb Sounder), and the sulfate haze by satellite instruments that measure how much light it scatters. What is estimated is the resulting forcing, calculated with radiative transfer codes and climate models, and the effect on temperature.",
    trust: [
      "The amount of water injected is well measured, about 146 million tonnes, by several instruments.",
      "Several independent model studies agree that the sulfate cooling roughly offset or outweighed the water's warming in the first two years.",
    ],
    doubt: [
      "Studies disagree on the sign. Jenkins and colleagues (2023) suggested net warming; several later studies found net cooling. That is a real disagreement, not just a different size.",
      "The water vapour also cooled the stratosphere and changed ozone, which changes the forcing in ways models handle differently.",
      "Regional and seasonal effects may be larger than the global average suggests, so a near-zero global number can hide real local effects.",
    ],
  },
  "ecs": {
    kind: "est", title: "Climate sensitivity (warming per doubling of CO₂)",
    how: "Climate sensitivity cannot be measured directly. The IPCC combines three lines of evidence: process understanding (how water vapour, clouds and ice respond to warming), the historical record (observed warming divided by forcing, adjusted for heat still going into the ocean), and past climates (how cold the ice age was given its lower CO₂). The combined best estimate is 3 °C, likely 2.5–4 °C.",
    trust: [
      "Three largely independent lines of evidence point to similar values (Sherwood and colleagues, 2020).",
      "The basic water vapour feedback is well understood and observed by satellites.",
      "The IPCC did not simply average climate models, and set aside the hottest-running models.",
    ],
    doubt: [
      "Nic Lewis (2022) re-analysed the Sherwood assessment with different statistical priors and updated inputs and got a median of about 2.2 °C (likely 1.75–2.7 °C), below the IPCC range. The answer depends noticeably on analysis choices.",
      "Energy-budget estimates from observed warming give lower values, about 1.5–2.2 °C. The IPCC raises them by arguing that today's warming pattern (a cool eastern Pacific) is temporary. That \"pattern effect\" correction comes from models, which themselves fail to reproduce the cool eastern Pacific trend (Seager and colleagues, 2019).",
      "The past-climate estimate depends on how cold the ice age was, which is contested (about −4.5 °C versus −6 °C; see the past-climates note).",
      "From the other side, Hansen and colleagues (2023) argue for about 4.8 °C, so the uncertainty runs both ways.",
    ],
  },

  /* ---------- Future ---------- */
  "scenarios": {
    kind: "proj", title: "Projected warming by scenario",
    how: "Each scenario specifies future emissions. The IPCC ran them through climate models (CMIP6), then constrained the results with the observed warming to date and its assessed climate sensitivity, using emulators. The ranges reflect uncertainty in how the climate responds, not in what people will do.",
    trust: [
      "Past projections have held up: Hausfather and colleagues (2020) found 14 of 17 model projections published between 1970 and 2007 matched later warming once actual emissions were accounted for.",
      "Using observations to constrain the models removes much of the spread from the hottest and coolest models.",
    ],
    doubt: [
      "Models share some biases. Most fail to reproduce observed cooling in the eastern Pacific and Southern Ocean; if those patterns persist, warming could be slower (or, once they reverse, faster) than projected.",
      "The constrained ranges inherit the climate sensitivity assessment, which is debated (see that note).",
      "Most models leave out permafrost carbon release and ice-sheet dynamics, so the upper ends may be too low.",
      "Scenarios are assumptions, not forecasts. SSP5-8.5 in particular assumes a coal expansion that now looks unlikely.",
    ],
  },
  "policy": {
    kind: "proj", title: "Where current policies point (about 2.8 °C)",
    how: "Analysts translate each country's current policies, and separately its pledges, into future emissions using energy-economic models, then run those emissions through a simple climate model. The 2.8 °C is a central value; the UNEP report gives a range around it.",
    trust: [
      "Several independent groups (UNEP, Climate Action Tracker, IEA and academic teams) produce similar numbers.",
      "These estimates have come down over the past decade as renewables grew faster than expected, which suggests they respond to real-world data.",
    ],
    doubt: [
      "\"Current policy\" assumes policies continue as written. Policies can be weakened or reversed (the United States rolled back several climate measures in 2025), or overachieved.",
      "Energy models have repeatedly underestimated how fast solar and batteries would grow, which could make projections too pessimistic.",
      "The climate response adds its own uncertainty, typically ±0.7 °C or more around the central value for the same emissions.",
      "Long-term economic and population assumptions for 2100 are inherently speculative.",
    ],
  },
  "extremes": {
    kind: "proj", title: "Extremes at each level of warming",
    how: "These come from climate model simulations (CMIP6) analysed by how often a once-a-decade event in the 1850–1900 climate happens at each level of global warming. The +1 °C row overlaps with today's observed climate and can be checked against weather records.",
    trust: [
      "The observed increase in heat extremes since the 1950s matches what models predict, and is among the clearest signals in climate data.",
      "Warmer air holds about 7% more water vapour per °C, a basic physical law that underpins the heavy-rain numbers.",
    ],
    doubt: [
      "Models underestimate some observed trends. Western European heat extremes have risen faster than models simulate (Vautard and colleagues, 2023), so some numbers may be too low.",
      "Global models are too coarse to resolve thunderstorms, so short-duration heavy rain is less certain.",
      "Drought depends on the definition used (soil moisture, rainfall, river flow) and on regional circulation changes that models disagree about.",
      "Records of extremes are short and patchy in many regions, which limits how well the models can be tested.",
    ],
  },
  "glacial": {
    kind: "proj", title: "Next ice age at least 50,000 years away",
    how: "Ganopolski and colleagues (2016) used a model of intermediate complexity and the relationship between summer sunshine and CO₂ at the start of past ice ages to find a threshold for when a new ice age starts. Earth's orbit is currently nearly circular, so summer sunshine changes little for tens of thousands of years.",
    trust: [
      "The orbital calculations are precise astronomy.",
      "The threshold reproduces the timing of past ice-age onsets, and today's orbit is similar to that of a long interglacial about 400,000 years ago.",
    ],
    doubt: [
      "The threshold is fitted to only a handful of past ice-age onsets.",
      "William Ruddiman's \"early anthropogenic\" hypothesis argues that early farming raised CO₂ and methane enough to prevent a glaciation that would have begun a few thousand years ago. This is debated, but if right, the natural timing would be quite different.",
    ],
  },
};

/* ---------- Popover behaviour ---------- */
(function () {
  "use strict";
  const N = window.INFERRED;
  const KIND_LABEL = { rec: "Inferred · reconstructed", est: "Inferred · estimated", proj: "Projected" };
  const pop = document.createElement("div");
  pop.className = "inf-pop";
  pop.id = "inf-pop";
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-modal", "false");
  pop.hidden = true;
  document.body.appendChild(pop);

  let anchor = null, pinned = false, closeTimer = 0;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const sheet = () => window.innerWidth < 640;

  function render(key) {
    const n = N[key];
    if (!n) return false;
    const li = (a) => a.map((t) => `<li>${t}</li>`).join("");
    pop.innerHTML = `
      <div class="inf-pop-head">
        <span class="kind ${n.kind}">${KIND_LABEL[n.kind]}</span>
        <button type="button" class="inf-close" aria-label="Close">×</button>
      </div>
      <h4 id="inf-pop-title">${n.title}</h4>
      <div class="inf-pop-body">
        <section><h5>How it's inferred</h5><p>${n.how}</p></section>
        <section><h5>Why it's believed to be accurate</h5><ul>${li(n.trust)}</ul></section>
        <section class="inf-doubt"><h5>Strongest reasons for skepticism</h5><ul>${li(n.doubt)}</ul></section>
        ${n.net ? `<section><h5>Bottom line</h5><p>${n.net}</p></section>` : ""}
      </div>`;
    pop.setAttribute("aria-labelledby", "inf-pop-title");
    pop.querySelector(".inf-close").addEventListener("click", () => close(true));
    return true;
  }

  function place() {
    if (!anchor || pop.hidden) return;
    if (sheet()) { pop.classList.add("sheet"); pop.style.left = pop.style.top = ""; return; }
    pop.classList.remove("sheet");
    const r = anchor.getBoundingClientRect();
    const w = pop.offsetWidth, h = pop.offsetHeight, vw = window.innerWidth, vh = window.innerHeight, m = 10;
    let left = Math.min(Math.max(m, r.left), vw - w - m);
    let top = r.bottom + 8;
    if (top + h > vh - m && r.top - 8 - h > 60) top = r.top - 8 - h;
    top = Math.max(60, Math.min(top, vh - h - m));
    pop.style.left = left + "px";
    pop.style.top = top + "px";
  }

  function open(el, pin) {
    clearTimeout(closeTimer);
    const key = el.dataset.inf;
    if (anchor === el && !pop.hidden) { if (pin) pinned = true; return; }
    if (!render(key)) return;
    if (anchor) anchor.setAttribute("aria-expanded", "false");
    anchor = el; pinned = !!pin;
    el.setAttribute("aria-expanded", "true");
    pop.hidden = false;
    pop.scrollTop = 0;
    const body = pop.querySelector(".inf-pop-body"); if (body) body.scrollTop = 0;
    place();
    if (pin && (sheet() || !finePointer.matches)) pop.querySelector(".inf-close").focus({ preventScroll: true });
  }

  function close(returnFocus) {
    clearTimeout(closeTimer);
    if (pop.hidden) return;
    pop.hidden = true;
    pinned = false;
    if (anchor) {
      anchor.setAttribute("aria-expanded", "false");
      if (returnFocus) anchor.focus({ preventScroll: true });
    }
    anchor = null;
  }
  const closeSoon = () => { if (pinned) return; clearTimeout(closeTimer); closeTimer = setTimeout(() => close(false), 220); };

  function init(el) {
    if (el.dataset.infReady) return;
    el.dataset.infReady = "1";
    if (el.tagName !== "BUTTON") { el.setAttribute("role", "button"); el.tabIndex = 0; }
    el.setAttribute("aria-haspopup", "dialog");
    el.setAttribute("aria-expanded", "false");
    el.setAttribute("aria-controls", "inf-pop");
    el.removeAttribute("title");
    const n = N[el.dataset.inf];
    if (n && !el.getAttribute("aria-label")) el.setAttribute("aria-label", `${el.textContent.trim()}: ${n.title}. Show how it is inferred and the case for and against it`);
  }
  const scan = (root) => root.querySelectorAll("[data-inf]").forEach(init);
  scan(document);
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) { if (n.matches("[data-inf]")) init(n); scan(n); } }))).observe(document.body, { childList: true, subtree: true });

  // Click or tap pins the note open; a second click on the same marker closes it.
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-inf]");
    if (el) {
      e.preventDefault(); e.stopPropagation();
      if (anchor === el && !pop.hidden && pinned) close(false); else open(el, true);
      return;
    }
    if (!pop.hidden && !pop.contains(e.target)) close(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !pop.hidden) { close(true); return; }
    const el = e.target.closest && e.target.closest("[data-inf]");
    if (el && el.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(el, true); }
  });
  // Hover previews on devices with a mouse.
  document.addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse" || !finePointer.matches) return;
    const el = e.target.closest("[data-inf]");
    if (el) { if (!pinned || anchor === el) open(el, false); }
    else if (pop.contains(e.target)) clearTimeout(closeTimer);
  });
  document.addEventListener("pointerout", (e) => {
    if (e.pointerType !== "mouse") return;
    const from = e.target.closest("[data-inf]") || (pop.contains(e.target) ? pop : null);
    if (!from) return;
    const to = e.relatedTarget;
    if (to && (pop.contains(to) || (anchor && anchor.contains(to)))) return;
    closeSoon();
  });
  window.addEventListener("resize", place);
  window.addEventListener("scroll", () => { if (!pop.hidden && !sheet()) { if (pinned) place(); else close(false); } }, { passive: true });
})();
