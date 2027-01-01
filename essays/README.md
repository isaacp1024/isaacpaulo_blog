# Writing an essay

Copy `template.html` here from the project root and name it after the essay, for example `building-pelagus.html`. Use lowercase letters, numbers and hyphens. Optional subfolders such as `essays/2027/` work too. Filenames must be unique across years. Moving an essay between subfolders preserves its link.

1. Fill in the JSON between the two lines of three dashes. Keep the double quotes around the date. Use true or false without quotes for pinned.
2. Add photos under `public/images/`. Use `images/filename.jpg` for both cover and inline image paths, even in a year subfolder. Supply alt text for meaningful images.
3. Write the article below the second delimiter. The site supplies the headline, date, cover, navigation and reading time. Use normal HTML elements, inline SVG, CSS and JavaScript. See `samples/ship.html` for a complete interactive diagram. Scope styles with an ID and respect reduced motion.
4. Run `node build.mjs` or commit to the configured publishing branch. The first essay replaces the samples automatically. A date controls ordering only. Every file ending in .html in essays is published immediately, so keep drafts elsewhere.

Pinned essays stay above the rest. The newest pin gets the feature, or the newest essay if nothing is pinned. Ties use filename order. Newest, oldest and alphabetical sorting operate within each group.
