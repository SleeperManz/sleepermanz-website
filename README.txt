SLEEPER MANZ — UPDATE #131
SERVICES HERO BACKGROUND COMPATIBILITY FIX

Replace only:
- services.html (website root)
- js/services.js

Do not replace:
- data/services-data.js
- css/services.css
- css/portfolio.css
- css/global.css
- images/assets

Hero background configuration now accepts BOTH field names inside
window.SleeperManzServicesConfig.hero:

hero: {
  backgroundImage: "assets/images/services/services-hero-background.png",
  backgroundPosition: "center 39%"
}

OR

hero: {
  background: "assets/images/services/services-hero-background.png",
  backgroundPosition: "center 39%"
}

Use the path that matches the actual image location from the website root.
The script preloads the image before applying it. If it fails, the browser
console reports the exact resolved path and the original gradient remains.

The services data script and renderer URL versions are bumped to v=131 to
avoid stale cached scripts. After installation, perform Ctrl+F5.
