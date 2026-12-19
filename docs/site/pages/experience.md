<Hero :lang="$params.lang" />

---

# {{ $params.localization.pages.experience.heading }} {#professional-experience}

---

<nav aria-labelledby="company-index">
  <strong id="company-index">{{ $params.localization.pages.experience.companyIndex }}</strong>
  <ul>
    <li v-for="job in $params.localization.experience" :key="job.id">
      <a :href="'#' + job.id">{{ job.sidebarLabel ?? job.company }}</a>
    </li>
  </ul>
</nav>

<!-- @include: ./experiences/nstech.md -->

<!-- @include: ./experiences/maker.md -->

<!-- @include: ./experiences/linx.md -->

<!-- @include: ./experiences/a3q.md -->

<!-- @include: ./experiences/ecocentauros.md -->

<!-- @include: ./experiences/rondomotos.md -->
