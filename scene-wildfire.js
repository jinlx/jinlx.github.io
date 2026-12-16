---
layout: null
sitemap: false
---
(() => {
"use strict";
{% include notebook.js %}
{% include wildfire/charts.js %}
{% include field-tools.js %}
{% include wildfire/motion.js %}
startNotebook({{ site.data.wildfire | jsonify }}, fieldArt, mountTools, mountScene);
})();
