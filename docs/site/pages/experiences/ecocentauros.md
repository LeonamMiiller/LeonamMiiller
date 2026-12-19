<ExperienceHeading
  :lang="$params.lang"
  company-id="ecocentauros"
  :heading="$params.localization.pages.experience.companies.ecocentauros.heading"
  :abbreviated="$params.page === 'experience'"
/>

{{ $params.localization.pages.experience.companies.ecocentauros.intro }}

<section v-for="section in $params.localization.pages.experience.companies.ecocentauros.sections" :key="section.heading">
  <h3>{{ section.heading }}</h3>
  <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
</section>
