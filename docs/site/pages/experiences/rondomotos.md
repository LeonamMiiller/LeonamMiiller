<ExperienceHeading
  :lang="$params.lang"
  company-id="rondomotos"
  :heading="$params.localization.pages.experience.companies.rondomotos.heading"
  :abbreviated="$params.page === 'experience'"
/>

{{ $params.localization.pages.experience.companies.rondomotos.intro }}

<section v-for="section in $params.localization.pages.experience.companies.rondomotos.sections" :key="section.heading">
  <h3>{{ section.heading }}</h3>
  <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
</section>
